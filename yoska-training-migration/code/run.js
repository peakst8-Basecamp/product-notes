// node run.js <apple_health_export dir>
// 1. The real export: what the backend would save for each workout if it came from HealthKit.
// 2. A made-up Apple Watch style run with a known answer: the same run given once as Strava would answer it and
//    once as HealthKit samples, through the same analyseActivity, to see that the two agree.

const { analyseActivity } = require("./vendor/runAnalysis");
const { toLeaderboardActivity, countsForLeaderboard } = require("./vendor/challengeActivities");
const hk = require("./healthkitAdapter");
const { readExport } = require("./fromHealthExport");

const ZONES = [
  { zone: 1, low: 0, high: 123 },
  { zone: 2, low: 123, high: 153 },
  { zone: 3, low: 153, high: 169 },
  { zone: 4, low: 169, high: 184 },
  { zone: 5, low: 184, high: null },
];

const show = (title, value) => console.log(`\n${title}\n${JSON.stringify(value, null, 1)}`);

const process1 = (payload) => {
  const summary = hk.toStravaSummary(payload);
  const detail = hk.toStravaDetail(payload);
  const streams = hk.toStravaStreams(payload);
  const row = hk.toStravaActivityRow({ userId: 1, summary });
  const leaderboard = toLeaderboardActivity(summary);
  return {
    coverage: hk.coverageOf(payload),
    row: { ...row, activity_json_utf_encoding: "<summary json>", response: "<summary json>" },
    leaderboard: { ...leaderboard, counts: countsForLeaderboard(summary) },
    analysis: analyseActivity({ detail, streams, zones: ZONES }),
  };
};

// ---------- 2. a run with a known answer ----------
const synthetic = () => {
  const start = Date.parse("2026-12-01T01:00:00Z");
  const iso = (sec) => new Date(start + sec * 1000).toISOString();
  // second by second truth: speed m/s, heart rate, moving
  const PAUSE_FROM = 900;
  const PAUSE_TO = 960;
  const total = 1860; // 31 minutes, one of them paused
  const truth = [];
  let dist = 0;
  for (let s = 0; s <= total; s += 1) {
    const moving = !(s >= PAUSE_FROM && s < PAUSE_TO);
    const speed = moving ? (s < 900 ? 2.9 : 3.15) : 0; // faster second half: a negative split
    if (s > 0) dist += speed;
    const hr = Math.round(
      moving ? Math.min(118 + s * 0.06, 150) + (s > 1300 ? Math.min((s - 1300) * 0.05, 22) : 0) : 120,
    );
    truth.push({ s, dist, hr, moving });
  }
  const totalM = dist;

  // as Strava would answer
  const kmEdges = [0];
  for (let km = 1; (km - 1) * 1000 < totalM; km += 1) {
    const upto = Math.min(km * 1000, totalM);
    kmEdges.push(truth.find((p) => p.dist >= upto - 1e-6).s);
  }
  const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
  const part = (from, to, extra) => {
    const inside = truth.filter((p) => p.s > from && p.s <= to);
    return {
      ...extra,
      distance: Math.round((truth[to].dist - truth[from].dist) * 10) / 10,
      elapsed_time: to - from,
      moving_time: inside.filter((p) => p.moving).length,
      average_heartrate: Math.round(mean(inside.map((p) => p.hr)) * 10) / 10,
    };
  };
  const LAP_AT = 1200;
  const strava = {
    detail: {
      manual: false,
      start_date: iso(0),
      average_heartrate: Math.round(mean(truth.map((p) => p.hr)) * 10) / 10,
      splits_metric: kmEdges.slice(1).map((to, i) => part(kmEdges[i], to, { split: i + 1 })),
      laps: [part(0, LAP_AT, { lap_index: 1 }), part(LAP_AT, total, { lap_index: 2 })],
    },
    streams: {
      time: { data: truth.map((p) => p.s) },
      heartrate: { data: truth.map((p) => p.hr) },
      moving: { data: truth.map((p) => p.moving) },
    },
  };

  // as an Apple Watch writes it: heart rate about every 5 s, distance about every 3 s, events for pause and lap
  const payload = {
    workout: {
      uuid: "SYNTHETIC-1",
      activityType: "HKWorkoutActivityTypeRunning",
      startDate: iso(0),
      endDate: iso(total),
      sourceName: "Apple Watch (made up)",
      utcOffsetSec: 19800,
      timezone: "(GMT+05:30) Asia/Kolkata",
      totalDistanceM: totalM,
      metadata: { HKIndoorWorkout: "0" },
      events: [
        { type: "HKWorkoutEventTypePause", date: iso(PAUSE_FROM) },
        { type: "HKWorkoutEventTypeResume", date: iso(PAUSE_TO) },
        { type: "HKWorkoutEventTypeLap", date: iso(LAP_AT) },
      ],
    },
    heartRate: truth.filter((p) => p.s % 5 === 0).map((p) => ({ t: iso(p.s), bpm: p.hr })),
    distance: [],
    route: [],
  };
  for (let s = 3; s <= total; s += 3) {
    const m = truth[s].dist - truth[s - 3].dist;
    if (m > 0) payload.distance.push({ start: iso(s - 3), end: iso(s), m });
  }
  return { strava, payload };
};

const compare = (a, b) => {
  const rows = [];
  const push = (what, x, y, tolerance) =>
    rows.push({ what, strava: x, healthkit: y, ok: Math.abs(Number(x) - Number(y)) <= tolerance });
  a.splitsKm.forEach((s, i) => {
    const o = b.splitsKm[i] || {};
    push(`km ${s.km} pace s/km`, s.paceSec, o.paceSec, 3);
    push(`km ${s.km} avg hr`, s.avgHr, o.avgHr, 1.5);
  });
  a.laps.forEach((l, i) => {
    const o = b.laps[i] || {};
    push(`lap ${i + 1} dist m`, l.distM, o.distM, 10);
    push(`lap ${i + 1} sec`, l.sec, o.sec, 2);
  });
  Object.keys(a.zoneSeconds).forEach((z) =>
    push(`zone ${z} sec`, a.zoneSeconds[z], b.zoneSeconds[z] || 0, Math.max(10, a.zoneSeconds[z] * 0.05)),
  );
  push("hr seconds", a.hrSeconds, b.hrSeconds, a.hrSeconds * 0.02);
  push("avg hr", a.avgHr, b.avgHr, 1.5);
  return rows;
};

(async () => {
  const dir = process.argv[2];
  if (dir) {
    const payloads = await readExport(dir);
    console.log(`=== 1. the real export: ${payloads.length} workout(s) ===`);
    payloads.forEach((p) => show(`${p.workout.sourceName}  ${p.workout.startDate}`, process1(p)));
  }

  console.log("\n=== 2. a made-up Apple Watch style run, Strava's answer against HealthKit samples ===");
  const { strava, payload } = synthetic();
  const fromStrava = analyseActivity({ ...strava, zones: ZONES });
  const fromHk = analyseActivity({
    detail: hk.toStravaDetail(payload),
    streams: hk.toStravaStreams(payload),
    zones: ZONES,
  });
  show("coverage", hk.coverageOf(payload));
  const rows = compare(fromStrava, fromHk);
  console.table(rows);
  console.log(`status: strava=${fromStrava.status} healthkit=${fromHk.status}`);
  console.log(`${rows.filter((r) => r.ok).length} of ${rows.length} within tolerance`);
  process.exitCode = rows.every((r) => r.ok) ? 0 : 1;
})();
