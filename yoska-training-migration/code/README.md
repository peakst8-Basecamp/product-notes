# Prototype: Apple Health workout to today's scoring shapes

A proof that a HealthKit workout can feed the scoring code the training module already has. Written on 3 Dec 2026 against Yoska's backend. It is a prototype in plain JavaScript, not the production code; the [technical spec](../TECH-SPEC.md) describes the TypeScript port for the peakst8 backend.

| File | What it is |
| --- | --- |
| `healthkitAdapter.js` | Pure functions. Turns one HealthKit workout (with its heart-rate samples, distance samples, route and events) into the shapes the scoring reads today: a Strava-style activity summary, the detail with kilometre splits and laps, and the time, heart-rate and moving streams. Also `coverageOf`, which says what the source really had. |
| `fromHealthExport.js` | Reads an Apple Health export (`export.xml` and `workout-routes/`) into the adapter's input. For checking against a real phone; the app would build the same input from HealthKit queries. |
| `run.js` | Runs the adapter on an export, then compares a generated run given in Strava's shape and as HealthKit samples through the same analysis. |

## Run it

`run.js` needs two files from Yoska's backend copied into a `vendor/` folder next to it: `src/services/project3/runAnalysis.js` and `src/utils/challengeActivities.js`. Both are pure and have no dependencies.

```bash
node run.js /path/to/apple_health_export
```

To get an export: on the iPhone, Health → profile picture → Export All Health Data. Keep exports out of this repo; they hold personal health and location data.

## What it showed

- A workout Strava wrote to HealthKit gives the same activity row and leaderboard row as the Strava sync, and reports that it can't be split by kilometre or scored by zone.
- A generated run with a pause, a lap and a negative split gives the same splits, laps and seconds per zone from HealthKit-style samples as from Strava-style data: 21 of 21 values within tolerance.

The second result proves the conversion. It does not prove what any real watch writes; that is phase 0 in the [README](../README.md).
