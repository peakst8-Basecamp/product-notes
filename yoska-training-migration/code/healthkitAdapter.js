// Turns one HealthKit workout (as the mobile app would upload it, raw) into the shapes the backend already
// builds from Strava, so the existing code runs unchanged:
//
//   toStravaSummary(payload)   like one item of GET /athlete/activities   -> strava_activities row, leaderboards
//   toStravaDetail(payload)    like GET /activities/{id}                  -> runAnalysis.analyseActivity({ detail })
//   toStravaStreams(payload)   like GET /activities/{id}/streams          -> runAnalysis.analyseActivity({ streams })
//   toStravaActivityRow(...)   the fields server.js upserts into strava_activities
//
// Pure: no database, no HTTP. Every output also carries `coverage`, which says what the source really had,
// so a run with no heart rate or no distance series is reported as such instead of silently scoring zero.
//
// Payload (dates are ISO strings, distances metres):
//   {
//     workout: { uuid, activityType, startDate, endDate, sourceName, utcOffsetSec, timezone,
//                totalDistanceM, totalEnergyKcal, metadata: {}, events: [{ type, date }] },
//     heartRate: [{ t, bpm }],
//     distance:  [{ start, end, m }],          // distanceWalkingRunning / distanceCycling samples
//     route:     [{ t, lat, lng, alt }],       // HKWorkoutRoute locations
//   }

const HOLD_HR_SEC = 10; // a reading stands for at most this long (the analysis caps gaps at 10 s too)

const ms = (iso) => Date.parse(iso);
const round1 = (n) => Math.round(n * 10) / 10;

const TYPE_MAP = {
  Running: "Run",
  Walking: "Walk",
  Hiking: "Hike",
  Cycling: "Ride",
  Swimming: "Swim",
  TraditionalStrengthTraining: "WeightTraining",
  FunctionalStrengthTraining: "WeightTraining",
  HighIntensityIntervalTraining: "Workout",
  Yoga: "Yoga",
};
const stravaType = (activityType = "") =>
  TYPE_MAP[String(activityType).replace("HKWorkoutActivityType", "")] || "Workout";

// ---------- moving time: the workout minus its pauses ----------
const PAUSE = new Set(["Pause", "MotionPaused"]);
const RESUME = new Set(["Resume", "MotionResumed"]);

/** [[fromMs, toMs], ...] while the workout was paused. */
const pausedIntervals = (workout) => {
  const events = [...(workout.events || [])]
    .map((e) => ({ type: String(e.type).replace("HKWorkoutEventType", ""), at: ms(e.date) }))
    .sort((a, b) => a.at - b.at);
  const out = [];
  let since = null;
  for (const e of events) {
    if (PAUSE.has(e.type) && since === null) since = e.at;
    else if (RESUME.has(e.type) && since !== null) {
      out.push([since, e.at]);
      since = null;
    }
  }
  if (since !== null) out.push([since, ms(workout.endDate)]);
  return out;
};

const pausedMsBetween = (pauses, from, to) =>
  pauses.reduce((sum, [a, b]) => sum + Math.max(0, Math.min(b, to) - Math.max(a, from)), 0);
const isPausedAt = (pauses, at) => pauses.some(([a, b]) => at >= a && at < b);
const movingSecBetween = (pauses, from, to) => (to - from - pausedMsBetween(pauses, from, to)) / 1000;

// ---------- distance against time ----------
const haversineM = (a, b) => {
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 6371000 * 2 * Math.asin(Math.sqrt(h));
};

/**
 * Cumulative distance as [{ at, m }] in time order, and where it came from:
 *   'samples'  several distance samples (Apple Watch writes one every few seconds)
 *   'route'    a route whose points have their own times
 *   'lump'     one number for the whole workout: a total, but no way to cut it into kilometres
 *   'none'
 */
const distanceTimeline = (payload) => {
  const start = ms(payload.workout.startDate);
  const end = ms(payload.workout.endDate);
  const samples = (payload.distance || [])
    .map((s) => ({ from: ms(s.start), to: ms(s.end), m: Number(s.m) }))
    .filter((s) => s.m > 0 && s.to > start && s.from < end)
    .sort((a, b) => a.to - b.to);

  if (samples.length >= 3) {
    let total = 0;
    const line = [{ at: Math.max(start, samples[0].from), m: 0 }];
    for (const s of samples) {
      total += s.m;
      line.push({ at: s.to, m: total });
    }
    return { source: "samples", line, totalM: total };
  }

  const route = (payload.route || []).filter((p) => Number.isFinite(ms(p.t)));
  const distinctTimes = new Set(route.map((p) => p.t)).size;
  if (route.length >= 3 && distinctTimes >= route.length * 0.8) {
    let total = 0;
    const line = [{ at: ms(route[0].t), m: 0 }];
    for (let i = 1; i < route.length; i += 1) {
      total += haversineM(route[i - 1], route[i]);
      line.push({ at: ms(route[i].t), m: total });
    }
    return { source: "route", line, totalM: total };
  }

  const lump = Number(payload.workout.totalDistanceM) || samples.reduce((n, s) => n + s.m, 0);
  if (lump > 0)
    return { source: "lump", line: [{ at: start, m: 0 }, { at: end, m: lump }], totalM: lump };
  return { source: "none", line: [], totalM: 0 };
};

/** The moment the timeline reaches `m` metres (straight line between two points). */
const timeAtDistance = (line, m) => {
  for (let i = 1; i < line.length; i += 1) {
    if (line[i].m >= m) {
      const span = line[i].m - line[i - 1].m;
      const share = span > 0 ? (m - line[i - 1].m) / span : 0;
      return line[i - 1].at + share * (line[i].at - line[i - 1].at);
    }
  }
  return line.length ? line[line.length - 1].at : null;
};
const distanceAtTime = (line, at) => {
  if (!line.length) return 0;
  if (at <= line[0].at) return 0;
  for (let i = 1; i < line.length; i += 1) {
    if (line[i].at >= at) {
      const span = line[i].at - line[i - 1].at;
      const share = span > 0 ? (at - line[i - 1].at) / span : 0;
      return line[i - 1].m + share * (line[i].m - line[i - 1].m);
    }
  }
  return line[line.length - 1].m;
};

// ---------- heart rate ----------
const hrSamples = (payload) =>
  (payload.heartRate || [])
    .map((s) => ({ at: ms(s.t), bpm: Number(s.bpm) }))
    .filter((s) => s.bpm > 0 && Number.isFinite(s.at))
    .sort((a, b) => a.at - b.at);

/** Time-weighted average between two moments (each reading holds until the next, HOLD_HR_SEC at most). */
const avgHrBetween = (hr, from, to) => {
  let weight = 0;
  let sum = 0;
  for (let i = 0; i < hr.length; i += 1) {
    const a = Math.max(hr[i].at, from);
    const until = Math.min(hr[i + 1]?.at ?? Infinity, hr[i].at + HOLD_HR_SEC * 1000);
    const b = Math.min(until, to);
    if (b > a) {
      weight += b - a;
      sum += hr[i].bpm * (b - a);
    }
  }
  return weight > 0 ? round1(sum / weight) : null;
};

// ---------- the Strava shapes ----------
const stravaIdOf = (workout) => {
  const external = String(workout.metadata?.HKExternalUUID || "");
  const match = external.match(/^strava:\/\/activities\/(\d+)$/);
  return match ? match[1] : null;
};

const toStravaSummary = (payload) => {
  const { workout } = payload;
  const start = ms(workout.startDate);
  const end = ms(workout.endDate);
  const pauses = pausedIntervals(workout);
  const timeline = distanceTimeline(payload);
  const hr = hrSamples(payload).filter((s) => s.at >= start && s.at <= end);
  const type = stravaType(workout.activityType);
  const offsetSec = Number(workout.utcOffsetSec) || 0;
  const first = (payload.route || [])[0];
  const movingSec = Math.round(movingSecBetween(pauses, start, end));
  const distance = round1(timeline.totalM);
  const elevationCm = parseFloat(workout.metadata?.HKElevationAscended); // "1234 cm"

  return {
    // the Strava id when Strava wrote the workout, so it pairs with the row the Strava sync already saved
    id: stravaIdOf(workout) || `hk:${workout.uuid}`,
    external_id: workout.uuid || null,
    name: workout.metadata?.HKWorkoutBrandName || type, // HealthKit workouts have no title
    type,
    sport_type: type,
    distance,
    moving_time: movingSec,
    elapsed_time: Math.round((end - start) / 1000),
    total_elevation_gain: Number.isFinite(elevationCm) ? elevationCm / 100 : 0,
    start_date: new Date(start).toISOString().replace(".000Z", "Z"),
    start_date_local: new Date(start + offsetSec * 1000).toISOString().replace(".000Z", "Z"),
    timezone: workout.timezone || null,
    utc_offset: offsetSec,
    start_latlng: first ? [first.lat, first.lng] : [],
    average_speed: movingSec > 0 ? Math.round((distance / movingSec) * 1000) / 1000 : 0,
    has_heartrate: hr.length > 0,
    average_heartrate: hr.length ? avgHrBetween(hr, start, end) : undefined,
    max_heartrate: hr.length ? Math.max(...hr.map((s) => s.bpm)) : undefined,
    calories: Number(workout.totalEnergyKcal) || 0,
    trainer: workout.metadata?.HKIndoorWorkout === "1",
    manual: workout.metadata?.HKWasUserEntered === "1",
    private: false, // HealthKit has no such idea
    device_name: workout.sourceName || null,
    source: "healthkit",
  };
};

const segment = ({ from, to, distM, pauses, hr, extra }) => ({
  ...extra,
  distance: round1(distM),
  elapsed_time: Math.round((to - from) / 1000),
  moving_time: Math.round(movingSecBetween(pauses, from, to)),
  average_heartrate: avgHrBetween(hr, from, to) ?? undefined,
});

/** Kilometre splits, the last one shorter, as Strava's splits_metric. Empty when distance is one lump over 1 km. */
const splitsMetric = (payload, timeline, pauses, hr) => {
  const { line, totalM, source } = timeline;
  if (source === "none") return [];
  if (source === "lump" && totalM > 1000) return []; // a total cannot be cut into kilometres
  const splits = [];
  let from = line[0].at;
  for (let km = 1; (km - 1) * 1000 < totalM - 0.5; km += 1) {
    const upto = Math.min(km * 1000, totalM);
    const to = timeAtDistance(line, upto);
    splits.push(
      segment({ from, to, distM: upto - (km - 1) * 1000, pauses, hr, extra: { split: km } }),
    );
    from = to;
  }
  return splits;
};

/** Laps from the lap events; with none, the whole activity is one lap, as Strava returns it. */
const lapsOf = (payload, timeline, pauses, hr) => {
  if (timeline.source === "none") return [];
  const start = ms(payload.workout.startDate);
  const end = ms(payload.workout.endDate);
  const marks = (payload.workout.events || [])
    .filter((e) => String(e.type).replace("HKWorkoutEventType", "") === "Lap")
    .map((e) => ms(e.date))
    .filter((at) => at > start && at < end)
    .sort((a, b) => a - b);
  if (marks.length && timeline.source === "lump") marks.length = 0; // no distance per lap to give
  const edges = [start, ...marks, end];
  const laps = [];
  for (let i = 1; i < edges.length; i += 1) {
    const distM = distanceAtTime(timeline.line, edges[i]) - distanceAtTime(timeline.line, edges[i - 1]);
    laps.push(
      segment({ from: edges[i - 1], to: edges[i], distM, pauses, hr, extra: { lap_index: i } }),
    );
  }
  return laps;
};

const toStravaDetail = (payload) => {
  const summary = toStravaSummary(payload);
  const pauses = pausedIntervals(payload.workout);
  const timeline = distanceTimeline(payload);
  const hr = hrSamples(payload);
  return {
    ...summary,
    splits_metric: splitsMetric(payload, timeline, pauses, hr),
    laps: lapsOf(payload, timeline, pauses, hr),
  };
};

/**
 * { time, heartrate, moving } keyed by type, one entry a second, as Strava's streams. A reading is carried forward
 * for HOLD_HR_SEC at most; after that the second has no heart rate (null), so a watch taken off is not counted.
 * Null when there is no heart rate at all (Strava answers 404 for that, which the fetcher turns into null).
 */
const toStravaStreams = (payload) => {
  const start = ms(payload.workout.startDate);
  const end = ms(payload.workout.endDate);
  const hr = hrSamples(payload).filter((s) => s.at >= start - HOLD_HR_SEC * 1000 && s.at <= end);
  if (!hr.length) return null;
  const pauses = pausedIntervals(payload.workout);
  const time = [];
  const heartrate = [];
  const moving = [];
  let i = 0;
  for (let sec = 0; start + sec * 1000 <= end; sec += 1) {
    const at = start + sec * 1000;
    while (i + 1 < hr.length && hr[i + 1].at <= at) i += 1;
    const fresh = hr[i].at <= at && at - hr[i].at <= HOLD_HR_SEC * 1000;
    time.push(sec);
    heartrate.push(fresh ? hr[i].bpm : null);
    moving.push(!isPausedAt(pauses, at));
  }
  const wrap = (data) => ({ data, series_type: "time", original_size: data.length, resolution: "high" });
  return { time: wrap(time), heartrate: wrap(heartrate), moving: wrap(moving) };
};

/** What the source really had: read this before trusting a score built from it. */
const coverageOf = (payload) => {
  const timeline = distanceTimeline(payload);
  const start = ms(payload.workout.startDate);
  const end = ms(payload.workout.endDate);
  const hr = hrSamples(payload).filter((s) => s.at >= start && s.at <= end);
  const route = payload.route || [];
  return {
    source: payload.workout.sourceName || null,
    distance: timeline.source, // samples | route | lump | none
    heartRateSamples: hr.length,
    routePoints: route.length,
    routeHasTimes: new Set(route.map((p) => p.t)).size >= Math.max(2, route.length * 0.8),
    pauses: pausedIntervals(payload.workout).length,
    lapEvents: (payload.workout.events || []).filter((e) => /Lap$/.test(e.type)).length,
    canSplitByKm: timeline.source === "samples" || timeline.source === "route",
    canScoreZones: hr.length > 0,
  };
};

/** The fields server.js (getActivitiesA) upserts into strava_activities, built from the summary. */
const toStravaActivityRow = ({ userId, summary, yofitActivityId = null, now = new Date() }) => ({
  user_id: userId,
  yofit_activity_id: yofitActivityId, // looked up from `activities.synonyms` by type, as today
  activity_id: summary.id,
  name: summary.name,
  start_time: new Date(summary.start_date),
  start_time_local: new Date(summary.start_date_local),
  timezone: summary.timezone,
  distance: summary.distance,
  synonyms: summary.type,
  last_synced_atM: now,
  activity_json_utf_encoding: JSON.stringify(summary),
  response: JSON.stringify(summary),
  actual_distance: summary.distance,
  actual_duration: summary.moving_time,
  start_date: new Date(summary.start_date),
  end_date: new Date(summary.start_date), // server.js stores the start here too
});

module.exports = {
  toStravaSummary,
  toStravaDetail,
  toStravaStreams,
  toStravaActivityRow,
  coverageOf,
  distanceTimeline,
  pausedIntervals,
  HOLD_HR_SEC,
};
