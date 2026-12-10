# Technical spec: Health Sync (Apple Health and Health Connect)

**Status:** Built, not merged or released  
**Repos:** `peakst8-mobile` (the app, "Athlete OS") and `peakst8-backend`  
**Last reviewed:** 10 December 2026  
**Product note:** [README.md](README.md)

## 1. Summary

The app reads workouts from HealthKit (iOS) or Health Connect (Android) and uploads them **raw**. The backend stores each raw workout, runs the **health normaliser** over it, and writes one normalised workout per real session into relational tables.

Three rules shape the design:

1. **The phone does no maths.** It reads, wraps and uploads. Units, types, duplicates and every derived number are the server's job, so iOS and Android cannot disagree.
2. **Raw is the source of truth.** Normalised workouts are always rebuilt from stored raw records. A rule change can be replayed without asking the phone again.
3. **Nothing is guessed.** A value the source did not save is `null`, and the reason is stored.

This is phase 1 ("Runs in") of the [Training Module Migration](../yoska-training-migration/TECH-SPEC.md). Section 9 lists where the build differs from that spec's proposal.

## 2. Shape

```text
Phone (peakst8-mobile)                        Backend (peakst8-backend)
──────────────────────                        ─────────────────────────
HealthKit / Health Connect
      │ read changes since the cursor
      ▼
health-sync feature ─ POST /workouts/sync ──► validate (rawBatchSchema)
(cursor, late-data re-read,                          │
 deletions, chunks, retry)                           ▼
                                              workout_raw_record   (one row per raw workout)
                                                     │ load raw records around the change
                                                     ▼
                                              normalise()          (pure, no IO)
                                                     │
                                                     ▼
                                              workout + 9 child tables
                                                     │
"View activities" ◄──── GET /workouts ──────────────┘
```

The sync call is synchronous: the response comes back after the workouts are written. There is no queue.

## 3. Mobile

### 3.1 Libraries and native setup

| Piece | Value |
| --- | --- |
| iOS reader | `@kingstinct/react-native-healthkit` 16.2.0 (needs `react-native-nitro-modules` 0.37.2) |
| Android reader | `react-native-health-connect` 5.2.0 |
| iOS entitlements | HealthKit, HealthKit background delivery |
| iOS usage string | `NSHealthShareUsageDescription`: says the data is read and sent to peakst8, and nothing is written |
| Android min SDK | 26 |
| Android permissions | `android.permission.health.READ_EXERCISE`, `READ_EXERCISE_ROUTES`, `READ_HEART_RATE`, `READ_DISTANCE`, `READ_STEPS`, `READ_ACTIVE_CALORIES_BURNED`, `READ_SPEED`, `READ_POWER`, `READ_ELEVATION_GAINED` |

Both are Expo config plugins in `app.json`. This is a native change: it needs a new build and cannot ship over the air.

### 3.2 What is read

**iOS.** Workouts (`HKWorkoutType`) with their metadata, events, activities and routes, plus these quantity samples inside each workout's time window, **from every source** (the watch, the phone, other apps):

`HeartRate`, `DistanceWalkingRunning`, `DistanceCycling`, `StepCount`, `ActiveEnergyBurned`, `RunningSpeed`, `RunningPower`, `RunningStrideLength`, `RunningVerticalOscillation`, `RunningGroundContactTime`.

**Android.** `ExerciseSession` records (type, segments, laps, route) and the sample records the permissions above cover.

Samples from other sources are sent on purpose. They are what let the server borrow heart rate for a summary-only workout and check a claimed run against another device.

### 3.3 Reading changes

| | iOS (HealthKit) | Android (Health Connect) |
| --- | --- | --- |
| Cursor | Anchor from an anchored workout query | Changes token |
| First read | Every workout starting in the last 90 days, 25 per page | Every session in the last 90 days (Health Connect allows about 30 days back without the history permission) |
| Later reads | Everything changed since the anchor, however old | Everything changed since the token |
| Deletions | Reported by the anchored query | Reported by the changes API. On a full read (first read or expired token) they are inferred: a workout synced before, inside the window read, and not returned is deleted. |
| Locked phone | The store is unreadable; the read throws and the sync is retried later | Not applicable |

### 3.4 One sync run

Only one run happens at a time; a second caller gets the run in progress.

1. Skip if no reader exists on this device, nobody is signed in, the store is unavailable, or access has not been requested.
2. Read changes since the saved cursor.
3. On a full read, add inferred deletions (3.3).
4. **Late data.** Re-read every workout from the last 2 days. A watch delivers the route and last samples after the workout itself, and a late arrival is not reported as a change. Any workout whose sample count or route point count differs from what was uploaded is sent again.
5. Wrap each workout in its own batch. Deleted ids ride on the first batch.
6. Upload 5 batches per request.
7. Only after every request succeeds, save the new cursor and the per-workout record.

A failed run changes nothing on the phone, so the next run repeats it. Uploading the same workout twice is safe (4.3).

### 3.5 State kept on the phone

One JSON file in the app's document directory. It holds no health data.

| Field | Meaning |
| --- | --- |
| `owner` | The signed-in account. Another account on the same phone starts clean. |
| `cursor` | The anchor or changes token of the last uploaded read |
| `lastSyncedAt` | Shown as "Synced …" in the app |
| `records` | Per uploaded workout: its start time and a `samples:routePoints` count, for late-data and deletion checks. Entries older than 120 days are dropped. |

### 3.6 When a sync runs

| Trigger | iOS | Android |
| --- | --- | --- |
| App opens with a signed-in athlete | Yes | Yes |
| App returns to the foreground | Yes | Yes |
| Every 15 minutes while open | Yes | Yes |
| "Sync now", or pull to refresh on View activities | Yes | Yes |
| A workout is saved while the app is closed | Yes: HealthKit background delivery (hourly frequency) with a workout observer registered at launch | No |

The background wake is best effort. iOS decides the timing, the phone must be unlocked for the read to work, and the athlete must be signed in.

### 3.7 Access state

| State | How it is known | App shows |
| --- | --- | --- |
| Not available | No health store, or Health Connect missing or out of date | Red tag; "Open … settings" |
| Not asked | iOS: request status is "should request". Android: the exercise permission is not granted. | Red tag; "Allow … access" |
| Connected | Asked, and at least one workout can be read | Green tag; "Sync now", "Manage access" |
| Asked, nothing readable | iOS only. Apple never reports a refused read; it returns an empty store. | Red tag; "No workouts readable"; opens the Health app |

The last state also covers an athlete who allowed access and has never recorded a workout. The app cannot tell the two apart. The state is re-checked each time the app returns to the foreground.

### 3.8 Screens

| Screen | Route | Notes |
| --- | --- | --- |
| Connect Apple Health / Health Connect | `/connect-health` | After the profile photo. Allow, or skip. Replaces the Strava and Ultrahuman steps. |
| Watch guide | `/wearable-setup`, `/wearable-setup/[id]` | Apple Watch and Fitbit, steps per platform |
| Health tag | Home and Progress headers | Opens the Connections drawer |
| Connections drawer, Connected apps | Drawer; `/profile/connected-apps` | Status, last synced, primary action, View activities, Manage access |
| Activities | `/health-activities` | Paged list from `GET /workouts`; pull to refresh runs a sync first |

There is no link that opens the Health app's "Apps" page directly, so "Manage access" opens the Health app and a line of text says where to go. On Android it opens Health Connect's own settings.

## 4. API

Both endpoints need a signed-in `USER` or `HOST`, and always act on the caller's own data.

### 4.1 `POST /workouts/sync`

Rate limit: 60 calls a minute per user. Body limit: 50 MB (the server's JSON limit).

```json
{
  "batches": [
    {
      "schemaVersion": 1,
      "platform": "ios",
      "appVersion": "0.7.9",
      "device": { "model": "iPhone14,5", "osVersion": "18.7" },
      "timeZone": "Asia/Kolkata",
      "syncedAt": "2026-12-10T10:02:00.000Z",
      "workouts": [
        {
          "kind": "healthkit",
          "uuid": "…",
          "activityType": 37,
          "start": "2026-12-10T01:00:00.000Z",
          "end": "2026-12-10T01:42:10.000Z",
          "duration": { "quantity": 2470, "unit": "s" },
          "totalDistance": { "quantity": 8.02, "unit": "km" },
          "totalEnergyBurned": { "quantity": 540, "unit": "kcal" },
          "statistics": {},
          "metadata": {},
          "events": [],
          "activities": [],
          "source": { "id": "com.apple.health.…", "name": "Apple Watch", "version": "11.2" },
          "device": { "name": "Apple Watch", "manufacturer": "Apple Inc.", "model": "Watch", "productType": "Watch6,1" },
          "routes": [{ "points": [] }],
          "samples": []
        }
      ],
      "deletedIds": []
    }
  ]
}
```

- 1 to 50 batches per call. The app sends one workout per batch.
- A Health Connect workout uses `"kind": "health-connect"` with `id`, `exerciseType`, `title`, zone offsets, `recordingMethod`, `segments`, `laps` and a `route` with a `status` of `present`, `none` or `denied`.
- Quantities keep the platform's own unit string. The server converts.
- Validation is the normaliser's own schema, plus a check that every workout has a real start and an end on or after it. A failing body is rejected with `400`.

Response:

```json
{
  "syncedCount": 1,
  "deletedCount": 0,
  "workouts": [
    { "id": "…", "externalId": "ios:com.apple.health.…:…", "type": "RUN", "title": "Morning Run", "startUtc": "2026-12-10T01:00:00.000Z" }
  ]
}
```

### 4.2 `GET /workouts?page=1&limit=20`

The caller's stored workouts, newest first. `limit` defaults to 20 and is capped at 100.

```json
{
  "workouts": [
    {
      "id": "…", "type": "RUN", "title": "Morning Run",
      "startUtc": "…", "startLocal": "2026-12-10T06:30:00", "isIndoor": false,
      "distanceM": 8020, "elapsedSec": 2530, "movingSec": 2470,
      "avgPaceSecPerKm": 308, "avgHr": 152, "energyKcal": 540, "elevationGainM": 61,
      "platform": "IOS", "sourceAppName": "Apple Watch", "sourceDevice": "Watch6,1"
    }
  ],
  "total": 42, "page": 1, "limit": 20
}
```

There is no endpoint for one workout's detail (splits, route, heart rate) yet.

### 4.3 What one sync does on the server

One athlete's syncs run one at a time, under a Postgres advisory lock keyed on the user.

1. Delete the raw records named in `deletedIds`, then upsert the raw records sent. Each raw workout is stored as its own single-workout batch, with `syncedAt` replaced by the server's clock.
2. Take the time range of every record written or deleted, pad each by one day, and merge the ranges.
3. For each range, load every stored raw record overlapping it, growing the range until it holds every record that overlaps those. A duplicate at the edge is always loaded with its twin, even if it arrived weeks earlier.
4. Run `normalise` over them. `previous` is the ids of the workouts already stored for those records, so the duplicate chosen last time stays chosen.
5. In one transaction, replace every stored workout built from those records with the new result. A workout written again keeps its `id` and `createdAt`. One no longer returned (deleted on the phone, or merged into a duplicate) is removed with its child rows.

Sending the same batches again produces the same rows, so the app can retry freely.

## 5. The normaliser

A pure function: raw batches in, activities out. No database, no network, no clock. It lives in the backend at `src/lib/healthNormaliser/` (version `1.6.0`).

| Step | Does |
| --- | --- |
| 1. Latest copy | When a record appears more than once, keep the newest; drop deleted records |
| 2. Adapt | Units to metres, seconds, kcal and bpm. Platform type to `run`, `walk`, `ride`, `hike`, `swim`, `strength` or `other`. Local time and offset. Typed-in flag. A multisport workout becomes one activity per leg. |
| 3. Profile | Decide what this writer can be trusted for (table below) |
| 4. Reconcile | Merge duplicates; let a summary-only workout borrow detail from another device |
| 5. Derive | Moving time, pace, splits, laps, best efforts, heart rate, route, elevation |
| 6. Manual check | Recorded, typed in, suspicious, or unverified |

### 5.1 Source profiles

| Profile | Matches | Trusts |
| --- | --- | --- |
| `apple-watch` | iOS, Apple Health, device is a Watch | Everything: heart rate, distance, pauses, timed route, km segments, running dynamics |
| `strava` | iOS, `com.strava*` | Totals only; its route is a shape with no times |
| `nike-run-club` | iOS, `com.nike*` | Distance samples and pauses |
| `health-connect` | Every Android writer | Heart rate, distance, timed route, dynamics; pauses only when a session has some |
| `default` | Anyone else (Garmin, Fitbit, …) | Own heart rate, distance and timed route, each only if dense enough |

### 5.2 Duplicates and borrowing

- **Same session:** same type, and the two overlap by more than 50% of the shorter one.
- **Which copy is kept**, compared in order: dense heart rate (at least one reading per 10 s), distance over time, pause events, a timed route, then the lower id.
- **Sticky:** the copy kept last time stays kept, so the workout's id does not flip.
- **The others** are not stored as workouts. They are listed under the kept workout as merged sources.
- **Borrowing:** a summary-only workout with no duplicate (typically Strava with no watch workout) takes heart rate, and for a run, walk or hike distance over time, from another device's samples in the same window. Watch samples are preferred. Each borrowed field is recorded.

### 5.3 Derived values

| Value | Rule |
| --- | --- |
| Moving time | First match: the workout's own duration; else elapsed minus pauses and minus stretches under 0.5 m/s; else elapsed minus pauses; else unknown. The method used is stored. |
| Pace | Moving seconds per kilometre |
| Splits | Per km, each 1,000 m crossing interpolated from cumulative distance; a final part-km is kept as partial |
| Laps | From lap events; with none, the whole activity is one lap |
| Best efforts | Fastest 1 km, 5 km, 10 km and half marathon, in moving time |
| Heart rate | Average over time, maximum, and a one-second series where each reading holds at most 10 s |
| Time in zones | Skips the first 5 minutes and pauses. Needs dense heart rate and the athlete's zones. No zones exist yet, so it is null. |
| Route | Stored with times and per-leg pace when at least 80% of points have their own timestamp; otherwise as a shape |
| Elevation | Gain from a timed route's altitude, smoothed; else the platform's total. Profile thinned to 200 points. |
| Steps | Each source summed alone, the largest used, so phone and watch are not added together |

### 5.4 Manual check

First rule that decides wins:

1. The platform says it was typed in → `MANUAL`
2. The writer's own data over time (dense heart rate, distance over time, pauses or a timed route) → `RECORDED`
3. Another device confirms it (steps fit 1,000 to 1,500 per km, dense heart rate, or distance within 15%) → `RECORDED`
4. A run faster than 2:30 per km, or calories outside 20 to 150 kcal per km → `SUSPICIOUS`
5. Round numbers only (starts on the minute, whole minutes, distance a multiple of 100 m) → `SUSPICIOUS`
6. No evidence either way → `UNVERIFIED`

The full rule set is documented in the backend at `ai-context/flows/health-normaliser.md`.

## 6. What is written to the database

Eleven new tables, all owned by a user and removed with the user. Every child table cascades from its workout. Units are metres, seconds, kcal and bpm. Every table also has `createdAt` and `updatedAt`.

```text
User
 ├─ workout_raw_record        raw workouts, one row each (source of truth)
 └─ workout                   one normalised session
      ├─ workout_coverage     1:1  what the data supports, and why fields are null
      ├─ workout_split        per km
      ├─ workout_lap
      ├─ workout_heart_rate_sample   one row per second with a reading
      ├─ workout_route_point  GPS route, in order
      ├─ workout_elevation_point
      ├─ workout_best_effort
      ├─ workout_pause
      └─ workout_merged_source      other apps' copies of the same session
```

### 6.1 `workout_raw_record`

One row per raw workout, exactly as the phone read it. Unique on (`userId`, `recordId`).

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | int | Key |
| `userId` | uuid | Owner |
| `recordId` | text | The platform's own id: HealthKit workout uuid or Health Connect `metadata.id` |
| `platform` | enum | `IOS` or `ANDROID` |
| `startUtc`, `endUtc` | timestamp | The workout's window, used to find overlapping records |
| `batch` | json | The raw batch holding this one workout: device, time zone, totals, events, route and every sample from every source |

`endUtc` exists here and not on `workout`: the normalised workout stores `startUtc` and `elapsedSec`.

### 6.2 `workout`

One row per real session. Unique on (`userId`, `externalId`); indexed on (`userId`, `startUtc`) and (`userId`, `recordId`).

| Column | Type | Meaning |
| --- | --- | --- |
| `id` | uuid | Key. Kept when the workout is rebuilt. |
| `userId` | uuid | Owner |
| `externalId` | text | The normaliser's id: `platform:appId:recordId`, plus `~leg-N` for a multisport leg |
| `recordId` | text | The raw record this workout was built from |
| `normaliserVersion` | text | Rules that produced the row, e.g. `1.6.0` |
| `normalisedAt` | timestamp | When it was last rebuilt |
| `type` | enum | `RUN`, `WALK`, `RIDE`, `HIKE`, `SWIM`, `STRENGTH`, `OTHER` |
| `originalType` | text | The platform's own type, e.g. `HKWorkoutActivityType:37` |
| `isIndoor` | bool | |
| `title` | text | Built from the type and local hour, e.g. "Evening Run" |
| `startUtc` | timestamp | |
| `utcOffsetMin` | int | Minutes between local time and UTC where it happened, e.g. 330 for India |
| `startLocal` | text | Local wall-clock start, `YYYY-MM-DDTHH:mm:ss`, no offset |
| `distanceM` | float, null | |
| `elapsedSec` | float | End minus start |
| `movingSec` | float, null | |
| `movingTimeMethod` | enum | `DURATION`, `EVENTS`, `SAMPLES`, `NONE` |
| `avgPaceSecPerKm` | float, null | |
| `energyKcal` | float, null | |
| `steps`, `cadenceSpm` | float, null | Runs, walks and hikes only |
| `platform` | enum | `IOS` or `ANDROID` |
| `sourceAppId` | text | Bundle id or package name of the app that wrote it |
| `sourceAppName`, `sourceDevice` | text, null | |
| `manualStatus` | enum | `MANUAL`, `RECORDED`, `SUSPICIOUS`, `UNVERIFIED` |
| `manualReasons` | text[] | Why, e.g. `own-dense-heart-rate`, `round-numbers` |
| `stravaActivityId` | text, null | When the writer was Strava and saved its own id |
| `avgHr`, `maxHr` | float, null | |
| `hrSeconds` | float, null | Seconds with a heart-rate reading |
| `zone1Sec` … `zone5Sec` | float, null | Null until athletes have zones |
| `elevationGainM` | float, null | |
| `routeDistanceM` | float, null | Length of the route line |
| `powerW`, `speedMps`, `strideLengthM`, `verticalOscillationCm`, `groundContactTimeMs` | float, null | Running dynamics, as averages |

### 6.3 `workout_coverage` (one per workout)

| Column | Meaning |
| --- | --- |
| `hasDistance`, `canSplitByKm`, `hasDenseHr`, `canScoreZones`, `hasTimedRoute`, `hasElevation`, `isSummaryOnly` | What the data could support |
| `movingTimeMethod`, `movingSecByDuration`, `movingSecByEvents`, `movingSecBySamples` | Every moving time that could be worked out, for comparison |
| `borrowed`, `borrowedFrom` | Sample kinds taken from another device (`heartRate`, `distanceSeries`) and its name |
| `segmentCheckCompared`, `segmentCheckMaxDiffSec` | Apple Watch only: the watch's own km marks compared with the computed ones |
| `profile`, `profileVersion`, `adapterVersion` | Which rules were applied |
| `nullReasons` | JSON, one entry per null field: `not-recorded`, `summary-only`, `no-distance`, `no-distance-samples`, `no-moving-time`, `sparse-heart-rate`, `no-zones`, `indoor`, `no-route`, `route-denied`, `route-without-times`, `no-altitude`, `not-a-run`, `not-trusted-for-source` |

### 6.4 Child lists

| Table | One row per | Columns |
| --- | --- | --- |
| `workout_split` | Kilometre | `km`, `distM`, `sec` (moving), `paceSec`, `avgHr`, `isFastest` (full km only) |
| `workout_lap` | Lap | `lap` (1-based), `distM`, `sec`, `paceSec`, `avgHr` |
| `workout_heart_rate_sample` | Second with a reading | `sec` (from the start), `bpm`. Seconds without a reading have no row. |
| `workout_route_point` | GPS point | `sequence`, `sec`, `lat`, `lng`, `alt`, `paceSec`. A route without times has `sec` and `paceSec` null. |
| `workout_elevation_point` | Profile point | `sequence`, `distM`, `altM` (at most 200 per workout) |
| `workout_best_effort` | Distance | `distM` (1000, 5000, 10000, 21097.5), `sec` |
| `workout_pause` | Pause | `startSec`, `endSec` |
| `workout_merged_source` | Duplicate copy | `externalId`, `appId`, `appName` |

A list the normaliser left null is stored as no rows. The two large lists (heart rate, route) are inserted 2,000 rows at a time.

### 6.5 Size

A one-hour run with a watch writes about 3,600 heart-rate rows and a few thousand route points, plus the raw JSON. **Assumption:** around 1 to 3 MB per detailed workout across raw and normalised storage; to be measured on real syncs before a large programme.

## 7. Privacy and store review

- The permission screen says the data is read **and sent to peakst8**. Both stores require this to be disclosed.
- The app only reads. Nothing is written to Apple Health or Health Connect.
- Health data is not used for advertising.
- Stored workouts are deleted with the user (cascade).
- Still needed: the privacy policy updated for health data, the HealthKit capability on the app id, the Play Console health declaration, and a decision on in-app deletion of health data.

## 8. Tested and not tested

| | State |
| --- | --- |
| Normaliser output | Matches all 8 golden cases from the Tracker app on the backend copy |
| Backend lint, typecheck, formatting | Pass |
| Mobile typecheck | Passes |
| iOS development build | Builds and installs on an iPhone 13 |
| Database change | Written as a migration, **not applied** by this work |
| End-to-end sync into the database | **Not verified** |
| Android | **Not tested** |
| iOS background delivery | **Not tested** |
| Automated tests in the backend | **None.** The golden cases and unit tests still live in the Tracker repository and must be copied before it is deleted. |

## 9. Differences from the Training Module Migration spec

| Topic | That spec proposed | Built |
| --- | --- | --- |
| Endpoint | `POST /health/ingest`, `202`, normalise on a queue | `POST /workouts/sync`, synchronous, returns the written workouts |
| Raw storage | One row per uploaded batch (`HealthIngestBatch`) | One row per raw workout (`workout_raw_record`), so a single workout can be replaced or deleted |
| Normalised storage | An activity store, sketched | `workout` plus 9 child tables, one column per field |
| Cursor | Sent to the server | Kept on the phone only |
| Samples sent | Restricted to the workout's own source | Every source in the workout's window, needed for borrowing and the manual check |
| Bad content | Reject nothing; skip bad records | A body that fails the schema is rejected whole |
| Daily and recovery data | V2 | Not built |
| Strava | Kept as a fallback in onboarding | Connect screens removed from the app (open decision in the product note) |
| Scoring, pairing to planned workouts | Part of the worker | Not built; the calendar and scoring still read Strava through Yoska |

## 10. Open technical questions

1. **Detail endpoint.** `GET /workouts/:id` with splits, laps, route and heart rate, for a workout page.
2. **Replay.** Nothing rebuilds stored workouts when the normaliser version changes. The raw records make it possible; a job is needed.
3. **Long syncs.** The lock transaction ends after 2 minutes. A slower sync answers with an error after its writes are saved. A retry is safe, but a first sync of 90 days on a slow connection should be watched.
4. **Zones.** Where athlete heart-rate zones come from, so time in zones can be filled.
5. **Android background sync.** Needs the background health permission and a scheduled worker.
6. **Feeding the calendar.** How stored workouts are paired to planned workouts and scored.
