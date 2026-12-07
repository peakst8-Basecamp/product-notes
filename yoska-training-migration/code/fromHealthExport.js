// Reads an Apple Health export (export.xml + workout-routes/*.gpx) and returns one payload per workout, in the
// shape healthkitAdapter.js takes. Only for checking the adapter against a real phone: the app itself would
// build the same payload from HealthKit queries.

const fs = require("fs");
const path = require("path");
const readline = require("readline");

const attr = (line, name) => {
  const m = line.match(new RegExp(`\\b${name}="([^"]*)"`));
  return m ? m[1] : null;
};
// "2026-12-03 15:30:47 +0530" -> { iso, offsetSec }
const parseDate = (text) => {
  const m = String(text).match(/^(\d{4}-\d\d-\d\d) (\d\d:\d\d:\d\d) ([+-])(\d\d)(\d\d)$/);
  if (!m) return { iso: null, offsetSec: 0 };
  const offsetSec = (m[3] === "-" ? -1 : 1) * (Number(m[4]) * 3600 + Number(m[5]) * 60);
  return { iso: new Date(`${m[1]}T${m[2]}${m[3]}${m[4]}:${m[5]}`).toISOString(), offsetSec };
};
const toMetres = (value, unit) => Number(value) * ({ km: 1000, mi: 1609.344, m: 1 }[unit] ?? 1);

const readRoute = (file) => {
  if (!fs.existsSync(file)) return [];
  const xml = fs.readFileSync(file, "utf8");
  return [...xml.matchAll(/<trkpt lon="([^"]+)" lat="([^"]+)">(.*?)<\/trkpt>/gs)].map((m) => ({
    lng: Number(m[1]),
    lat: Number(m[2]),
    alt: Number((m[3].match(/<ele>([^<]+)/) || [])[1]),
    t: (m[3].match(/<time>([^<]+)/) || [])[1] || null,
  }));
};

const readExport = async (dir) => {
  const workouts = [];
  const heartRate = [];
  const distance = [];
  let current = null;
  const lines = readline.createInterface({ input: fs.createReadStream(path.join(dir, "export.xml")) });

  for await (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith("<Workout ")) {
      const start = parseDate(attr(line, "startDate"));
      current = {
        uuid: `${attr(line, "sourceName")}-${attr(line, "startDate")}`, // the export has no UUID
        activityType: attr(line, "workoutActivityType"),
        startDate: start.iso,
        endDate: parseDate(attr(line, "endDate")).iso,
        utcOffsetSec: start.offsetSec,
        sourceName: attr(line, "sourceName"),
        metadata: {},
        events: [],
        routeFile: null,
      };
    } else if (current && line.startsWith("<MetadataEntry ")) {
      current.metadata[attr(line, "key")] = attr(line, "value");
    } else if (current && line.startsWith("<WorkoutEvent ")) {
      current.events.push({ type: attr(line, "type"), date: parseDate(attr(line, "date")).iso });
    } else if (current && line.startsWith("<WorkoutStatistics ")) {
      const type = attr(line, "type") || "";
      if (/Distance/.test(type)) current.totalDistanceM = toMetres(attr(line, "sum"), attr(line, "unit"));
      if (/ActiveEnergy/.test(type)) current.totalEnergyKcal = Number(attr(line, "sum"));
    } else if (current && line.startsWith("<FileReference ")) {
      current.routeFile = attr(line, "path");
    } else if (line.startsWith("</Workout>")) {
      workouts.push(current);
      current = null;
    } else if (line.startsWith("<Record ")) {
      const type = attr(line, "type");
      if (type === "HKQuantityTypeIdentifierHeartRate") {
        heartRate.push({ t: parseDate(attr(line, "startDate")).iso, bpm: Number(attr(line, "value")) });
      } else if (/^HKQuantityTypeIdentifierDistance(WalkingRunning|Cycling)$/.test(type)) {
        distance.push({
          start: parseDate(attr(line, "startDate")).iso,
          end: parseDate(attr(line, "endDate")).iso,
          m: toMetres(attr(line, "value"), attr(line, "unit")),
          source: attr(line, "sourceName"),
        });
      }
    }
  }

  return workouts.map((workout) => {
    const from = Date.parse(workout.startDate);
    const to = Date.parse(workout.endDate);
    const inside = (iso) => Date.parse(iso) >= from && Date.parse(iso) <= to;
    return {
      workout,
      heartRate: heartRate.filter((s) => inside(s.t)),
      // only the samples the workout's own app wrote: the phone counts the same steps separately
      distance: distance.filter((s) => s.source === workout.sourceName && inside(s.end)),
      route: workout.routeFile ? readRoute(path.join(dir, workout.routeFile)) : [],
    };
  });
};

module.exports = { readExport };
