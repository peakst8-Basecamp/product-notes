# Technical spec: training module migration with Apple Health and Health Connect

> **This spec sets direction, not the final design.** The engineer runs a proof of concept (POC) and replaces the assumptions here with measured facts before the build starts. Every platform fact is marked **Seen** (tested by us on 3 Dec 2026), **Documented** (from the platform's or Strava's own pages) or **To verify** (expected, not tested).

For engineering. It covers the limits of Apple Health (HealthKit) and Health Connect as the source of runs, how the leaderboard and athlete analytics change to fit those limits, and how to build it in the peakst8 backend and the mobile app.

Back to the [README](README.md) (the requirement). This spec takes over the training part of the [Cubbon Classic tech spec](../athlete-os-cubbon-classic/TECH-SPEC.md), sections 1, 6 and 7. Where the two differ, this one is current.

## 1. Summary

- **Why we are leaving Strava: it doesn't scale.** Strava's rate limit is per app, shared by every athlete. Yoska's app has 300 requests per 15 minutes and 3,000 per day, which carries a few hundred athletes and not a programme of thousands (6.7).
- HealthKit and Health Connect are stores on the phone. They hold only what each recording app chooses to write, and our backend can reach them only through our app.
- A run that Strava writes to HealthKit carries a summary: type, start, end, total distance, calories and an untimed route outline. **Seen.**
- Today's training module reads much more from Strava's API: moving time, kilometre splits, laps, best efforts, a heart-rate stream and heart-rate zones.
- So the scoring is re-based on four fields every source has (type, start, duration, distance). Everything richer is optional and switched on per run by a **coverage** check.
- The mobile app uploads raw records. The backend normalises, de-duplicates, scores and stores. No scoring logic lives in the app.
- **Strava stays as a legacy fallback until PUMA Project 3 ends** (decided 7 Dec 2026), with every request going through one BullMQ queue that keeps inside the limit. The Strava data already stored remains. Onboarding offers Strava next to Apple Health and Health Connect for now. The three sources feed one activity store, so removing Strava later changes no scoring code.
- The details only Strava provides are **null** for athletes who never connect it. Every reader of an activity must handle null.
- A prototype adapter already turns a HealthKit workout into the shapes today's scoring code reads. See [code/](code/).

## 2. What moves

The training module lives in Yoska's backend (Express, Sequelize, MySQL). These parts move to the peakst8 backend:

| Part | In Yoska's backend today | Reads from Strava |
| --- | --- | --- |
| Activity sync | `server.js` (`getActivitiesA`), `stravaWebhook.js`, `stravaSyncRunner.js` | `GET /athlete/activities`, webhook events |
| Pairing a run to a planned workout | `closestActivityMatch.js`, `workout_actual_mapping` | Type, start, distance |
| Run effort score | `project3/effortScore.js`, `effortPoints.js`, `scoring.js` | `distance`, `moving_time`, `elapsed_time`, `start_date_local`, `type` |
| Leaderboard | `project3/standings.js`, `leaderboard.js` | Stored run scores only |
| Run analysis for weekly challenges | `project3/runAnalysis.js`, `runAnalysisJob.js`, `stravaDetail.js` | `GET /activities/{id}` (`splits_metric`, `laps`), streams (`time`, `heartrate`, `moving`) |
| Heart-rate zones | `project3/stravaZones.js` | `GET /athlete/zones` |
| Best times and pace zones | `paceBaseline.js`, `paceZones.js` | `best_efforts` from the activity detail |
| Recovery bonus | `project3/athleteOverview.js`, Ultrahuman sync | Nothing (Ultrahuman) |
| Athlete analytics | `project3/athleteAnalysis.js`, `activityAnalytics.js`, `trainingLoad.js`, `weeklyReport.js`, `wearableWeeklyProgress.js`, `wearableDailyProgress.js`, `athleteProfileAnalytics.js` | Stored activities: mostly `distance`, `moving_time`, local start, `type` |
| Community challenge leaderboards | `communityChallengeLive.js`, `utils/challengeActivities.js` | `distance`, `moving_time`, `total_elevation_gain`, `manual`, `private` |

What Yoska stores from Strava today: one row per activity with the whole summary JSON (`strava_activities`), one row per analysed run with splits, laps and seconds per zone (`project3_run_analysis`), and one row of zones per athlete (`project3_athlete_zones`). The raw heart-rate stream is not kept.

## 3. What the two stores give us

### The 3 Dec 2026 test

A 58-second, 77 m run recorded in the Strava iPhone app with "Send to Health" on, read from a full Apple Health export. For comparison, the Strava API was read for an older run from the same kind of source (Strava app on a phone, no sensor).

| Data | HealthKit copy written by Strava (**Seen**) | Strava API, phone-recorded run (**Seen**) |
| --- | --- | --- |
| Workout type, start, end | Yes | Yes |
| Total distance, calories | One sample each for the whole run | Yes |
| Strava activity id | Yes, in workout metadata (`HKExternalUUID`, `HKMetadataKeySyncIdentifier`) | Yes |
| Indoor or outdoor | Yes (`HKIndoorWorkout`) | Yes (`trainer`) |
| Route | 32 points; every point stamped with the save time, altitude 0, speed unset | 1,922 points over 1,934 s, each with its own time |
| Distance over time | No | Yes |
| Altitude, elevation gain | No | Yes |
| Pause, resume and lap events | None | `moving` stream; moving 674 s of 1,934 s elapsed |
| Splits, laps, best efforts | No | 2 splits, 1 lap, 3 best efforts |
| Heart rate | None (no sensor used) | None (no sensor used) |
| Zones | No such type | 5 default zones |
| Name, description, private, flagged | No | Yes |
| Time to appear | 15 seconds after the run ended | — |

Two more things the test showed:

- **The phone's own samples arrive late.** The iPhone's step and walking-distance samples for the run's window were not in the store over an hour later.
- **Strava writes no step count**, but it does write distance and active energy for the run. The phone records its own distance and energy for the same minutes, so summing raw samples double counts.

### What each source is expected to write

| Source | Summary | Moving time | Distance over time | Heart rate | Timed route |
| --- | --- | --- | --- | --- | --- |
| Strava app → HealthKit | Yes (**Seen**) | No (**Seen**, one run without a pause) | No (**Seen**) | **To verify** with a sensor | No (**Seen**) |
| Strava app → Health Connect | Time, distance, calories for GPS activities (**Documented**, Strava support) | **To verify** | **To verify** | Not listed (**Documented**) | Not listed (**Documented**) |
| Apple Watch Workout app → HealthKit | Yes | Yes, pause events | Yes | Yes | Yes (all **To verify**) |
| Garmin Connect → HealthKit | Yes | **To verify** | **To verify** | Patchy in user reports | Missing in user reports |
| Garmin Connect → Health Connect | Yes | **To verify** | Distance, speed (**Documented**, Garmin support) | Yes (**Documented**) | Not listed |
| iPhone or Android phone alone | No workouts. Steps and walking distance only (**Seen** on iPhone) | — | — | — | — |

Phase 0 of the README fills this table with facts.

## 4. Limits

| # | Limit | Status | What it breaks in today's logic |
| --- | --- | --- | --- |
| L1 | **On the phone only.** No server API, no webhook. Data reaches us only when our app reads and uploads it. | Documented | The Strava webhook and the nightly server-side sync have no equivalent |
| L2 | **Sync timing isn't guaranteed.** iOS wakes the app for new data when it chooses. Android needs background work and a background-read permission. If the athlete never opens the app, data can be hours or days late. | Documented | "Under 15 minutes from run to rank" can only be promised from the moment of sync |
| L3 | **Permission is per data type, and iOS hides refusals.** An app can't tell "read denied" from "no data". | Documented | We can't show "you refused heart rate"; only "we see no heart rate" |
| L4 | **We get only what the recording app writes.** Strava writes a summary. | Seen | Everything in L5 to L9 |
| L5 | **No moving time** unless the writer saves pause events or samples over time. | Seen for Strava | Pace = `moving_time / distance` in `effortScore.js`; the warm-up and cool-down rule; average pace on analytics screens |
| L6 | **No distance over time** unless the writer saves samples. | Seen for Strava | `splits_metric`, `laps`, `best_efforts`; negative-split style challenges; automatic best times |
| L7 | **The route may be an outline.** No per-point time, altitude or speed. On Android, reading a route another app wrote needs extra consent from the athlete. | Seen for Strava; Android documented | Elevation on community leaderboards; any pace or split derived from GPS |
| L8 | **Heart rate exists only if a sensor was worn and the writer passes it on.** | To verify | `zone_seconds`, `hr_seconds`, `avg_hr`; zone challenges |
| L9 | **No zones.** Neither store has a heart-rate or pace zone type. | Documented | `project3_athlete_zones` from `/athlete/zones` |
| L10 | **No name, description, private or flagged.** | Seen | `countsForLeaderboard` (drops private runs); activity names in dashboards |
| L11 | **Overlapping sources.** The same minutes can hold samples from the phone, a watch and Strava; the same run can exist as two workouts. Only statistics queries merge them. | Seen and documented | Double-counted distance and energy; the same run scored twice |
| L12 | **Anyone can write.** A user or any app can add a workout by hand. A manual-entry flag exists but is set by the writer. | Documented | Leaderboard trust |
| L13 | **History is limited.** Health Connect reads 30 days back unless a history permission is granted. HealthKit has what's on that phone. | Documented | First-connect backfill; best times from old runs |
| L14 | **No web.** | Documented | Web-only athletes have no source |
| L15 | **The phone's own samples arrive late.** | Seen | Any estimate built from phone step or distance samples can't run straight after the workout |
| L16 | **Recovery data needs a watch or ring.** Sleep stages, resting heart rate and HRV exist only for athletes who wear one. | Documented | The recovery bonus outside PUMA (Ultrahuman rings) |
| L17 | **Store review.** HealthKit needs purpose text and App Store review; Health Connect needs Play Console's health declaration and a privacy policy. Health data can't be used for advertising. | Documented | Release dates |

## 5. Solutions

### 5.1 Principles

1. **Four fields are the contract.** Type, start, duration and distance. Every rule must produce a result from these alone.
2. **Coverage decides the rest.** Each activity carries a coverage record saying what it really has. Richer logic runs only when coverage allows it, and says so when it doesn't.
3. **Never invent data.** No splits from a total, no moving time from a guess. A missing input gives "unavailable" or a provisional score, not a number.
4. **One source per run.** Samples are read from the workout's own source. Daily totals come from the platform's merged statistics.
5. **Raw in, logic on the server.** The app uploads raw records; a mapping fix must not need an app release.
6. **Same ceiling for every athlete** (README, R3).
7. **Strava is one more source, not a special case.** A Strava activity goes through its own adapter into the same store, with coverage that is usually complete. Nothing downstream asks "is this Strava?"; it asks what the coverage is. That is what lets Strava be removed later (README, R14).
8. **Null means "the source didn't have it".** Moving time, elevation, average heart rate and the whole analysis row are nullable. Null is never treated as zero.

### 5.2 Coverage

Computed by the backend when an activity is normalised.

| Flag | True when | Unlocks |
| --- | --- | --- |
| `hasDistance` | A total distance above zero | Distance points, volume, training load |
| `movingTime` | `events` (pause and resume events), `samples` (distance samples over time), or `none` | Reliable pace |
| `canSplitByKm` | Three or more distance samples from the workout's source, or a route where at least 80% of points have distinct times | Splits, laps with distance, best efforts |
| `canScoreZones` | Heart-rate samples inside the workout window, from the workout's source | Average heart rate, seconds per zone |
| `hasElevation` | Elevation in metadata, or a route with real altitude | Elevation on boards |
| `routeHasTimes` | As in `canSplitByKm` | Map with pace |

The prototype computes these today (`coverageOf` in [code/healthkitAdapter.js](code/healthkitAdapter.js)).

What coverage looks like per source:

| Athlete's setup | Typical coverage | Result |
| --- | --- | --- |
| Strava connected (legacy), with or without Health | All flags that the recording allowed; moving time always | Scored and analysed as today |
| Health only, writer saves a summary (Strava's copy, many tracker apps) | `hasDistance` only | Summary-level scoring; analysis row `unavailable`; detail columns null |
| Health only, writer saves samples (expected from an Apple Watch) | Most flags (**To verify**) | Close to today's scoring |

### 5.3 Leaderboard

The total stays **run effort points + recovery bonus + challenge bonus**. Ties stay as they are (average effort, runs at 90 or above, challenges completed).

An activity whose chosen record came from Strava is scored exactly as today. The right-hand column is what applies when the chosen record came from Apple Health or Health Connect.

**PUMA Project 3 keeps its current rules until it ends**: its athletes are on Strava and Ultrahuman, so its split and zone challenges and its recovery bonus carry on unchanged. The new rules are the default for programmes that start on the peakst8 backend.

| Part | Today | With HealthKit and Health Connect |
| --- | --- | --- |
| **Distance, 50 points** (all runs) | Actual distance against the plan, in bands | Unchanged. Uses the workout's total distance. Devices differ by 1 to 3%, inside the 10% band. |
| **Pace, 50 points** (easy and long runs) | `moving_time / distance` against the athlete's pace range for the zone | Scored only when `movingTime` is `events` or `samples`. When it is `none`, the run gets the existing **provisional** score (distance points doubled, marked provisional). **Decision D1** |
| **Completion, 50 points** (tempo and intervals) | Share of the planned distance | Unchanged |
| **Under half the planned distance** | Total capped at 40 | Unchanged |
| **A run done in parts** | Runs within 4 hours of the paired run are added; runs that overlap in time are the same run recorded twice | Unchanged. Needs start, duration and type only. |
| **Warm-up and cool-down on tempo days** | A separate run slower than the main run is left out | Kept. Compare on total-time pace when no moving time is known; a run with long stops could be read as a warm-up. Accepted for V1; reviewed in the replay. |
| **Manual runs** | Scored from typed distance and pace | Hand-typed Health entries (`HKWasUserEntered`, Health Connect `recordingMethod` manual) pair to the workout but earn no points until a coach approves. **Decision D2** |
| **Private runs** | Dropped from community boards | The flag doesn't exist. Consent to appear on a board is taken at join (README, R10). |
| **Recovery bonus, 0 to 100 a week** | Mornings where Ultrahuman's recovery index is at or above the athlete's own 7-day baseline | Same rule, with an input ladder per athlete: Ultrahuman recovery index, else overnight HRV, else sleep duration, each against the athlete's own baseline. A programme switches the bonus on only if its athletes have a ring or watch. **Decision D3** |
| **Challenge bonus, +100 each** | The gamification service judges challenges from splits, laps and seconds per zone | Each challenge declares what it needs: `summary`, `splits` or `heartRate`. Only `summary` challenges earn the bonus by default, so every athlete can earn it. Split and zone challenges stay as optional, non-scoring goals for athletes whose runs have that coverage. **Decision D4** |
| **Elevation on community boards** | `total_elevation_gain` | Shown only when `hasElevation`; never ranked on |
| **Freshness** | Webhook, then score | Score when the upload arrives. A week's recovery and challenge bonuses are paid after a grace period (proposed 24 hours, **Assumption**) so late syncs count. A run arriving after that re-scores its week (Yoska's `rescoreWeek.js` is the starting point). |

Summary-level challenges that work for everyone: weekly distance target, number of runs, runs on N different days, a long run of at least X km, every planned run completed, a run before a set time of day.

### 5.4 Athlete analytics

| Screen or service | Needs | Change |
| --- | --- | --- |
| Your analysis (`athleteAnalysis.js`) | Stored scores | Works. Add the run's source and coverage, and a line when pace was provisional. |
| One run's analysis | Distance and pace against target | Works. Average pace is labelled "includes stops" when `movingTime` is `none`. |
| Activity analytics: who trained, how far, unplanned runs, time of day (`activityAnalytics.js`) | Type, local start, distance | Works. Local time comes from the record's zone offset (Health Connect) or the phone's time zone at upload (HealthKit, when the workout has no time-zone metadata). |
| Training load: weekly km, ramp, over plan, streaks (`trainingLoad.js`) | Distance per day, duplicates removed | Works |
| Weekly report, weekly and daily progress | Scores and volumes | Works |
| Profile: streaks, adherence | Completed workouts | Works |
| Run analysis: splits, laps, seconds per zone (`runAnalysis.js`) | `canSplitByKm`, `canScoreZones` | Runs only with coverage. Otherwise the row is `unavailable` with the reason ("this source saves no per-kilometre record"). |
| Best times and pace zones (`paceBaseline.js`) | `best_efforts` | The `best_effort` source goes away for summary-level runs. Remaining sources: a typed time, a staff-loaded time, a whole run of the distance (within 3%), and the Riegel estimate from a longer run. With `canSplitByKm`, best efforts are computed from the distance series. Automatic updates are off today (`PROJECT3_AUTO_BEST_TIMES`), so the impact is small. |
| Heart-rate zones | `/athlete/zones` | From peakst8's own `trainingzones` (the zone calculator), which `analysisRunner.js` already falls back to. No Strava zones. |
| Average-heart-rate zone score in the older scorer (`effortScoring.js`) | `average_heartrate` | Only with `canScoreZones` |
| Challenge analytics | Gamification service | Add each challenge's data need and each athlete's coverage |
| Map with pace, grade-adjusted pace, segments | Timed route, altitude | Not offered |

### 5.5 Duplicates and trust

- **Identity.** An activity is unique on `(user, source, external id)`. The external id is the HealthKit sample UUID or the Health Connect record id. Uploads are upserts, so retries are safe.
- **Same run from two writers** (a watch app and Strava's copy, both in HealthKit): same type, and overlap of more than half the shorter one. Keep the one with the best coverage (`canScoreZones`, then `canSplitByKm`, then `movingTime`); mark the other `supersededBy`. The choice is sticky so a score doesn't flip.
- **Same run from Strava and from Health.** Match exactly on the Strava activity id in the HealthKit metadata; fall back to the overlap rule. While the athlete's Strava connection is live, the Strava record is the chosen one because its coverage is highest, and the Health copy is linked and marked `supersededBy`.
- **Order of arrival.** The Health copy can arrive first and be scored at summary level. When the Strava copy arrives it supersedes it and the run is re-scored once; a provisional pace score becomes final. If no Strava copy arrives, the Health record stands. The app shows which source a score came from.
- **Double-counted samples.** For a workout, read only samples whose source matches the workout's source. For daily totals, use statistics queries (`HKStatisticsCollectionQuery`, Health Connect `aggregate`), which merge sources by the user's priority.
- **Fair play.** Manual-entry flag; an allow-list of known recording apps by bundle id or package name, with others held for review; pace faster than 2:30/km held (from the Cubbon spec, A8); duplicates counted once.

### 5.6 Sync without a webhook

- Sync when the app opens and when it comes to the foreground.
- iOS: an observer query with background delivery for workouts wakes the app; it then runs an anchored query and uploads what changed, including deletions.
- Android: a periodic background job reads changes since the last changes token. Background reads need their own permission. Tokens expire after about 30 days, after which the app re-reads the window.
- Read samples for a workout twice: at first sight, and again about two hours later, because late samples exist (L15).
- The backend keeps `lastSyncAt` and `lastActivityAt` per connection. The app shows the last sync time. If a programme athlete has no upload for 3 days (**Assumption**), prompt them to open the app and check Health access.
- First connect: read back to the programme's start, or 30 days, whichever is shorter.

## 6. How to build it

### 6.1 Shape

```text
Phone                                   peakst8 backend
─────                                   ───────────────
HealthKit / Health Connect
        │  read (workouts, samples in the workout window, daily statistics)
        ▼
  sync module ── POST /health/ingest ──► raw batch stored (unchanged)
  (cursor per type,                              │ queue: health-normalise
   retry, batches)                               ▼
                                         adapter per platform ──► Activity + coverage
                                                 │
                                                 ├─ duplicates and superseding
                                                 ├─ run analysis (only with coverage)
                                                 ├─ pair to planned workout
                                                 └─ score ──► leaderboard rows
```

The app, the web app and dashboards read only activities, analyses and scores. They never see platform formats.

### 6.2 Mobile

The client does extraction and transport only: read, wrap, batch, upload, retry, remember the cursor. It does not map, convert units or de-duplicate.

**iOS (HealthKit)**

| Read | Type | Why |
| --- | --- | --- |
| Workouts | `HKWorkoutType` | The activity, its metadata and events |
| Routes | `HKSeriesType.workoutRoute()` | Timed route where the writer saves one |
| Heart rate | `heartRate` | Zones, average |
| Distance | `distanceWalkingRunning`, `distanceCycling` | Splits and moving time |
| Energy | `activeEnergyBurned` | Calories |
| Daily and recovery (V2) | `stepCount`, `restingHeartRate`, `heartRateVariabilitySDNN`, `sleepAnalysis` | Recovery bonus inputs |

- Purpose strings and the HealthKit entitlement, with background delivery enabled.
- Send for each workout: UUID, activity type, start, end, `duration`, statistics, all metadata, all workout events, source bundle id and version, device, the phone's time-zone id, plus the samples above restricted to the workout's source and window.
- Send quantities with their unit string; the server converts.

**Android (Health Connect)**

| Read | Record | Why |
| --- | --- | --- |
| Sessions | `ExerciseSessionRecord` (type, segments, laps, route) | The activity |
| Distance, speed | `DistanceRecord`, `SpeedRecord` | Total, splits, moving time |
| Heart rate | `HeartRateRecord` | Zones, average |
| Energy, elevation | `TotalCaloriesBurnedRecord`, `ElevationGainedRecord` | Calories, elevation |
| Daily and recovery (V2) | `StepsRecord`, `RestingHeartRateRecord`, `HeartRateVariabilityRmssdRecord`, `SleepSessionRecord` | Recovery bonus inputs |

- Send each record's id, `dataOrigin` package, `recordingMethod`, device and zone offsets.
- Distance and energy are separate records, joined to the session on the server by data origin and time window.
- Ask for the history permission only if the programme started more than 30 days ago.
- Play Console health declaration and privacy policy before submission.

If the app stays on Flutter, a single health plugin can cover the reads on both platforms. Background delivery, routes and raw metadata may need native code. **To verify** in the POC.

### 6.3 Ingest API

`POST /health/ingest`, authenticated as the athlete. The programme and organisation are resolved on the server, as in Multi-Organisation Onboarding.

```json
{
  "platform": "healthkit",
  "appVersion": "2.4.0",
  "device": "iPhone15,2",
  "timeZone": "Asia/Kolkata",
  "cursor": "opaque-anchor",
  "workouts": [
    {
      "uuid": "…",
      "activityType": "HKWorkoutActivityTypeRunning",
      "startDate": "2026-12-03T10:00:47Z",
      "endDate": "2026-12-03T10:01:45Z",
      "duration": { "value": 58, "unit": "s" },
      "source": { "bundleId": "…", "version": "…" },
      "metadata": { "HKIndoorWorkout": "0", "HKExternalUUID": "strava://activities/…" },
      "events": [],
      "statistics": { "distanceWalkingRunning": { "value": 0.077, "unit": "km" } },
      "heartRate": [],
      "distance": [{ "start": "…", "end": "…", "value": 0.077, "unit": "km" }],
      "route": [{ "t": "…", "lat": 0, "lng": 0, "alt": 0 }]
    }
  ],
  "deleted": ["uuid-of-a-removed-workout"],
  "daily": []
}
```

- Answer `202` with the batch id once the raw batch is stored; normalise on a queue.
- Reject nothing for content. An unknown record type is kept raw and skipped by the adapter.
- One bad record never fails a batch.
- Limit a batch to 50 workouts (**Assumption**); the client pages.

### 6.4 Backend

Proposed for the peakst8 backend, following the layout of the Memberships code package (routes, controllers, services, repositories, infrastructure). The peakst8 backend was not open while this was written, so names and placement are a proposal.

| Piece | Where | Does |
| --- | --- | --- |
| Route and controller | `health.routes.ts`, `health.controller.ts` | Auth, size limits, store the raw batch, enqueue |
| Worker | `healthNormalise.worker.ts` (BullMQ) | Run the adapter, coverage, duplicates, analysis, pairing, scoring |
| Adapters | `healthkit.adapter.ts`, `healthConnect.adapter.ts` | Raw record to canonical activity. Pure, versioned. |
| Coverage | `activityCoverage.ts` | The flags in 5.2 |
| Run analysis | `runAnalysis.service.ts` | Port of `runAnalysis.js`: splits, laps, seconds per zone |
| Scoring | `effortPoints.ts`, `effortScore.service.ts`, `standings.ts` | Ports of the Yoska rules with the changes in 5.3 |
| Connections | `healthConnection.service.ts` | Last sync, prompts, disconnect and delete |

Canonical units: metres, seconds, kcal, bpm, UTC with a stored offset.

Schema sketch (Prisma):

```prisma
model HealthIngestBatch {
  id             String   @id @default(cuid())
  userId         String
  platform       String   // healthkit | health_connect
  appVersion     String?
  receivedAt     DateTime @default(now())
  payload        Json     // raw, unchanged
  status         String   // stored | normalised | failed
  adapterVersion Int?
  error          String?
}

model Activity {
  id               String   @id @default(cuid())
  userId           String
  source           String   // healthkit | health_connect | strava | manual
  externalId       String
  sourceApp        String?  // bundle id or package name of the writer
  type             String   // our own enum: run, walk, ride, …
  originalType     String
  startUtc         DateTime
  utcOffsetMin     Int
  elapsedSec       Int
  movingSec        Int?
  movingTime       String   // events | samples | none
  distanceM        Float?
  energyKcal       Float?
  elevationGainM   Float?
  avgHr            Float?
  manual           Boolean  @default(false)
  indoor           Boolean?
  coverage         Json
  stravaActivityId String?
  supersededById   String?
  rawBatchId       String
  adapterVersion   Int
  @@unique([userId, source, externalId])
  @@index([userId, startUtc])
}

model ActivityAnalysis {
  activityId  String  @id
  status      String  // done | unavailable
  note        String?
  splitsKm    Json?
  laps        Json?
  zoneSeconds Json?
  hrSeconds   Int?
  bestEfforts Json?
}

model HealthConnection {
  userId         String
  platform       String
  lastSyncAt     DateTime?
  lastActivityAt DateTime?
  lastError      String?
  @@id([userId, platform])
}
```

`movingSec`, `elevationGainM`, `avgHr` and every `ActivityAnalysis` field are null when the source didn't have them. For a new athlete with no Strava and a summary-level writer, that is the usual case.

Raw samples (heart rate, distance, route) are not kept in tables. The analysis keeps the answers, as Yoska does today. The raw batch is kept for reprocessing and deleted after a set period (proposed 90 days, **Assumption**).

### 6.5 Adapter rules

Already prototyped for HealthKit in [code/healthkitAdapter.js](code/healthkitAdapter.js); Health Connect follows the same rules.

| Output | Rule |
| --- | --- |
| Type | Map to our enum; keep the platform's value |
| Moving time | Elapsed minus pause-to-resume intervals. With no events but with distance samples, seconds in which distance advanced. Otherwise unknown. |
| Distance over time | Cumulative distance from the workout's own samples; else from a timed route; else one total |
| Kilometre splits | Cut the cumulative distance at each 1,000 m by interpolation; time is moving time; the last split is partial. None when distance is one total above 1 km. |
| Laps | From lap events or Health Connect laps; with none, one lap for the whole run |
| Heart-rate series | Resample to one reading a second; a reading stands for at most 10 seconds, then the second has no heart rate |
| Seconds per zone | As `analyseZones` today: skip the first 5 minutes, skip paused seconds, cap gaps at 10 seconds |
| Best efforts | Fastest window for each standard distance over the cumulative distance series |
| Strava id | From `HKExternalUUID` when it has the form `strava://activities/<id>` |

Prototype results:

- **Real data.** The Strava-written workout from the 3 Dec export produced the same activity row and leaderboard row as the Strava sync would (same id, type, distance, duration), with coverage correctly reporting no splits and no zones.
- **Generated data.** A 5.4 km run with a pause, a lap and a negative split, given once in Strava's shape and once as HealthKit samples, went through the unchanged `analyseActivity`. All 21 compared values agreed: pace per km within 1 second, average heart rate within 0.2 bpm, lap distance and time exact, seconds per zone exact. This proves the conversion, not what a real watch writes.

### 6.6 Privacy and store review

- Separate consent per source and for appearing on a leaderboard (Cubbon spec, P2).
- Request only the types in 6.2. Don't request sleep, HRV or resting heart rate until the recovery bonus needs them.
- Disconnect stops sync and deletes that source's activities, analyses and raw batches (Cubbon spec, P4).
- Deleted workouts reported by the phone are deleted on the server and the week re-scored.
- Health data is not used for advertising, not sold, and not shared with other athletes beyond points, ranks and challenge ticks.
- Privacy policy updated before submission to either store.

### 6.7 Strava as a legacy fallback

Decided 7 Dec 2026: Strava stays until PUMA Project 3 ends, then it is removed.

**While it stays**

| Area | What happens |
| --- | --- |
| Existing data | Yoska's `strava_activities`, `project3_run_analysis` and `project3_athlete_zones` rows are imported as they are: activities into `Activity` with `source = strava`, analyses into `ActivityAnalysis`, zones into the zone store. Nothing is recomputed, so Project 3 scores don't move. |
| Sync | The Strava sync (webhook, activity fetch, detail and streams for scored runs, zones) moves to the peakst8 backend as a self-contained module that writes through the Strava adapter. Every request goes through the rate-limited queue below. |
| Onboarding | Three connection options: Apple Health (iPhone), Health Connect (Android) and Strava. Any one is enough to finish. The Strava step sits behind a per-programme switch, on for now. |
| Both connected | One run, one record, by the rules in 5.5. Strava's record is chosen while the connection is live. |
| New athletes without Strava | `movingSec`, `elevationGainM`, `avgHr` and the analysis are null unless their Health data has them. Scoring follows 5.3; screens follow 5.4. |
| Zones | Strava zones are used when present; otherwise peakst8's own `trainingzones`. New athletes always use peakst8's. |
| Web-only athletes | Strava is their only source while it exists. |

**Rate limits: one queue, one budget**

Rate limiting is the main reason we are moving off Strava: the limit belongs to the app, not to each athlete, so every new athlete shares the same allowance. Yoska's Strava app has **300 requests per 15 minutes and 3,000 per day**. The legacy sync must never exceed that, and must degrade to "later", never to "failed".

What it costs today: a webhook event leads to one activity-list request for that athlete, and each scored run needs two more (detail and streams). About **3 requests per run**.

| Connected athletes on Strava | Requests on an average day | Requests on a Sunday | Sunday peak, per 15 min | Fits 300 / 3,000 with 20% headroom? |
| --- | --- | --- | --- | --- |
| 94 (PUMA Project 3 today) | ~120 | ~240 | ~15 | Yes, easily |
| 500 | ~640 | ~1,290 | ~80 | Yes |
| 900 | ~1,160 | ~2,310 | ~145 | Just. The daily limit is the one that binds. |
| 1,750 (Cubbon's programme) | ~2,250 | ~4,500 | ~280 | No. Sunday's work would spill into Monday. |
| 3,500 | ~4,500 | ~9,000 | ~560 | No |

**Assumptions**, the same as the Cubbon spec: 3 runs a week per athlete; Sunday carries twice an average day, a quarter of it in one hour. Zones, token refreshes and backfills come on top.

So the fallback is sized for Project 3 and a few hundred more athletes, which is what "legacy" means here. It is not the route for a large programme.

How the queue works (BullMQ on the Redis the peakst8 backend already runs):

| Piece | Design |
| --- | --- |
| **One queue for every Strava request** | `strava-fetch`. Nothing else in the codebase calls Strava. Job kinds: `sync-athlete` (activity list), `activity-detail`, `activity-streams`, `athlete-zones`, `backfill`, `token-refresh`. |
| **Webhook receiver** | Answers Strava within 2 seconds and only enqueues. `sync-athlete` is added with a 60-second delay and a job id per athlete, so several events from one session become one request (today's debounce). |
| **Shared budget in Redis** | Two counters: one per 15-minute window and one per UTC day. A worker takes a token from both before each request. The working limits are 80% of Strava's (240 and 2,400), the same share today's `shouldPause` uses. |
| **Truth from Strava's headers** | After every response the worker reads `X-RateLimit-Limit` and `X-RateLimit-Usage` and corrects the counters, so the budget follows the real limit if Strava changes it and stays right if another process made a call. The 300 and 3,000 are config defaults, not constants. |
| **When the budget is spent** | The worker pauses the queue until the window resets (BullMQ's manual rate limit) and puts the job back without using up an attempt. Strava's 15-minute windows reset on the quarter hour and the daily one at midnight UTC. Nothing is dropped. |
| **A 429 anyway** | Treat as budget spent: set the counter to the limit, pause to the next window, re-queue. It should be rare; alert on it. |
| **Priorities** | 1 new runs (`sync-athlete` from a webhook). 2 detail and streams for runs waiting to be scored. 3 token refresh needed by a waiting job. 4 zones (weekly). 5 nightly safety-net sync. 6 backfill on first connect. |
| **Reserved share** | Backfill and the safety net may use at most half of each window, so a new connection or a nightly pass can't starve live runs. |
| **No duplicate work** | Job ids are deterministic (`detail:<activityId>`, `streams:<activityId>`, `zones:<userId>`). Adding the same job twice is a no-op. Results are upserts. |
| **Other failures** | 401: refresh the token once and retry. 404: mark the activity gone. Anything else: exponential backoff, up to 8 attempts, as today. |
| **Fewer calls** | Fetch detail and streams only for runs paired to a scored planned workout. Skip the streams call when the detail says there is no heart rate and the splits are already in the detail. Never call Strava to rebuild a leaderboard. |

What athletes see when the queue is busy: the run still appears, because the Apple Health or Health Connect copy arrives on its own path and is scored at summary level (5.5). Strava's detail follows when the budget allows and the run is re-scored once. For Strava-only athletes the run appears late, with "waiting for Strava" shown in the app.

Watch: queue depth, age of the oldest waiting job, budget used per window, and 429s. Alert when a window passes 70% or the oldest job is older than 30 minutes (**Assumption**).

This replaces Yoska's current approach (a database queue of pending analyses drained by a timed job, plus an in-memory webhook list that is lost on restart). It is the "fetch queue with a rate budget" from the Cubbon spec, section 6.

**Keeping it removable**

- All Strava code sits in one module with one entry into the shared pipeline (the adapter). No scoring, analytics or leaderboard code imports from it.
- Columns that only Strava fills are nullable from day one, so removing Strava needs no schema change.
- `stravaActivityId` on `Activity` is a link, not a key. Identity is `(user, source, external id)`.

**Removing it, after Project 3 ends**

1. Switch the onboarding step off for every programme.
2. Stop the webhook subscription and the sync jobs.
3. Close connections (deauthorise) and delete tokens.
4. Keep or delete stored Strava activities as legal advises; scores and leaderboard rows already paid are kept as results.
5. Delete the Strava module and its switch.

**Terms.** Strava's API Policy effective 1 June 2026, as we read it on 3 Dec, limits cached Strava data to seven days, bars combining it with other data, and allows showing an athlete's Strava data only to that athlete ([policy](https://www.strava.com/legal/api_policy)). Keeping Strava data in the database and scoring it next to Health data needs a legal reading. This is the main reason the fallback has an end date.

### 6.8 Tests

| Test | What it proves |
| --- | --- |
| Adapter unit tests on fixtures from real exports, one per source in section 3 | The mapping, per writer |
| The generated-run comparison in [code/run.js](code/run.js) | Conversion matches the current analysis |
| **Replay**: one month of PUMA Project 3 runs re-scored with coverage forced to summary level | How far points and ranks move when moving time, splits and zones are absent. This is the number product needs for decisions D1 to D4. |
| Dual run: Strava and Health side by side for a test group | Health-sourced scores against Strava-sourced scores, run by run |
| Sync soak: phones left closed for 24 and 72 hours | Real ingest lag on both platforms |
| Duplicates: one run recorded on a watch and synced to Strava, both writing to Health | One activity, the richer one kept |
| Strava queue under load: a burst of 1,000 webhook events against a stubbed Strava that enforces 300 per 15 minutes and 3,000 per day | No 429s, nothing dropped, new runs served before backfill, work resumes at the window reset |

### 6.9 Work items

| # | Work | Team | Depends on |
| --- | --- | --- | --- |
| T0 | Phase 0 device tests; fill the table in section 3 | Mobile + backend | Test devices |
| T0a | Open Wearables spike: the eight questions in 6.10, with a recommendation of A, B or C | Backend + mobile | Test devices, a Garmin developer account |
| T1 | Health permissions and raw read on iOS; debug screen that prints one workout's coverage | Mobile | — |
| T2 | The same on Android, including the Play health declaration | Mobile | — |
| T3 | `POST /health/ingest`, raw batch store, queue | Backend | — |
| T4 | HealthKit adapter and coverage, ported from the prototype to TypeScript, with fixtures | Backend | T0, T3 |
| T5 | Health Connect adapter | Backend | T0, T3 |
| T6 | Activity store, duplicates and superseding, Strava adapter into the same store | Backend | T4 |
| T6a | Import Yoska's stored Strava activities, run analyses and zones as they are | Backend | T6 |
| T6b | Move the Strava sync (webhook, fetch, detail and streams, zones) to the peakst8 backend as one module | Backend | T6 |
| T6d | `strava-fetch` BullMQ queue: shared 15-minute and daily budget in Redis, header reconciliation, pause and re-queue at the limit, priorities, deterministic job ids, dashboards and alerts | Backend | T6b |
| T6c | Onboarding: Apple Health or Health Connect, plus Strava behind a per-programme switch; any one completes the step | Mobile + backend | T1, T2 |
| T7 | Port effort scoring, standings and the leaderboard with the changes in 5.3 | Backend | T6, decisions D1 to D4 |
| T8 | Port run analysis, best times and zones; coverage-gated | Backend | T6 |
| T9 | Port athlete analytics services (5.4) | Backend | T6 |
| T10 | Challenge data needs in the gamification service; summary-level challenge set | Backend + product | D4 |
| T11 | Background sync, second read for late samples, last-sync display, prompts | Mobile | T1, T2 |
| T12 | Replay of a PUMA month; report of differences | Backend | T7 |
| T13 | Plans and calendar on the peakst8 backend | Backend | Coach tools decision |
| T14 | Dual run, then move programmes one at a time | All | T7 to T12 |
| T15 | Remove Strava after PUMA Project 3 ends (the five steps in 6.7) | Backend + mobile | Project 3 end date |

Store submissions follow the Cubbon spec's gates (A4 to A6): both stores approved and the app public by 15 Jan 2027, programme on 25 Jan 2027. The POC confirms or moves these.

### 6.10 Option to explore: Open Wearables as a universal connector

[Open Wearables](https://github.com/the-momentum/open-wearables) is an open-source (MIT), self-hosted service by Momentum that puts many wearable sources behind one API. Raised on 7 Dec 2026 as an alternative to building each connection ourselves. Facts below are from its repository and docs as read on 7 Dec 2026 (**Documented**); nothing has been tested by us.

**What it is**

| | |
| --- | --- |
| Sources, server to server | Garmin, Polar, Suunto, Whoop, Oura, Ultrahuman, Strava, Fitbit, Withings, Google Health |
| Sources, from the phone | Apple Health, Health Connect and Samsung Health, through its own mobile SDKs: Swift, Kotlin, Flutter and React Native |
| What it returns | One schema for workouts, sleep, daily summaries and time series (heart rate, HRV, steps and more); outgoing webhooks; source priorities for overlaps |
| How it runs | Self-hosted only, no hosted version. FastAPI (Python), PostgreSQL, Redis and Celery, started with Docker Compose. |
| Maturity | Describes itself as early-stage; APIs may change before 1.0. Version 0.11.0 (3 Nov 2026) had breaking changes. The Flutter SDK is at 0.0.x. |
| Cost | Free to self-host. Momentum sells deployment and integration services. |

**What it would and wouldn't change**

- **It does not lift the limits in section 4.** Its SDK reads the same Apple Health and Health Connect stores. A run Strava saved there is still a summary.
- **It could raise coverage another way.** A server-to-server Garmin connection delivers the watch's own file, which its docs say is parsed second by second. That is the detail Apple Health and Health Connect don't carry for Garmin users. The same applies to Polar, Suunto and Coros-type sources as they are added.
- **It already has an Ultrahuman connection**, which the recovery bonus uses today through Yoska.
- **It could save mobile work.** The Flutter SDK does permissions, anchored incremental reads and background sync, and can be pointed at any compatible backend.
- **Each maker still needs our own developer account and approval** (Garmin's developer programme, for example). Strava's limits and terms are unchanged.

**Three ways to use it**

| Option | What we'd do | For | Against |
| --- | --- | --- | --- |
| **A · Full connector** | Run Open Wearables next to the peakst8 backend. Its webhooks feed our `Activity` store through one more adapter. | Many sources for one integration; Garmin detail; Ultrahuman | A second service and database to run and secure; early-stage; a second copy of health data to govern |
| **B · Mobile SDK only** | Use its Flutter SDK in the app, pointed at our own ingest endpoint | Less mobile code to write; no second service | Our endpoint must match its sync contract; we depend on a 0.0.x plugin for a core flow |
| **C · Reference only** | Build as in 6.1 to 6.5; read its mappings and SDK code (MIT) for guidance | No new dependency | No saving beyond ideas |

Whichever is chosen, sections 5 and 6.4 stay: our own activity store, coverage, duplicates and scoring. The connector would be one more source in front of the adapter boundary, like Strava (5.1, principle 7).

**What the spike must answer** (part of phase 0, about three days, **Assumption**)

1. Does a synced workout keep what coverage needs: pause and lap events, distance samples over time, heart-rate samples, the route with times, the writing app's id, the manual-entry flag and metadata such as the Strava activity id? Its docs list heart rate, calories, duration and GPS for workouts and don't mention the rest.
2. Does it keep raw payloads we can reprocess, or only its normalised form?
3. What does a Garmin run look like through it, compared with the same run through Apple Health and Health Connect?
4. What does Garmin's developer programme require of us, and how long does approval take?
5. How do its source priorities interact with our duplicate rules (5.5)? Only one of the two should decide.
6. Does its Flutter SDK meet both stores' review rules as packaged (Android needs a visible sync notification and minSdk 29)?
7. Can its sync endpoint contract be implemented by our backend (option B), and is it stable across versions?
8. Where would it run, who operates it, and does keeping health data in a second database fit our privacy commitments (6.6)? Its daily anonymous usage ping should be switched off.

**How we'd decide**

- Choose **A** if the Garmin path gives detailed coverage that the phone stores don't, the workout payload keeps what coverage needs, and we accept running the service.
- Choose **B** if the payload is complete but the extra service isn't worth it yet.
- Choose **C** if the payload drops fields coverage needs, or the project moves too fast to depend on before 25 Jan 2027.

## 7. Decisions needed

| # | Decision | Proposed | Owner |
| --- | --- | --- | --- |
| D1 | Pace when moving time is unknown | Provisional score (distance points doubled), as the rules already allow for a run with no reliable pace | Product + coaches |
| D2 | Hand-typed Health entries | Pair, but no points until a coach approves | Product |
| D3 | Recovery bonus without Ultrahuman | Per-programme switch; input ladder: recovery index, HRV, sleep duration | Product |
| D4 | Which challenges earn the bonus | Only challenges that need summary data, for new programmes. Project 3 keeps its current challenges until it ends. | Product |
| D5 | Strava after the move | **Decided 7 Dec 2026:** legacy fallback until PUMA Project 3 ends; offered in onboarding for now; stored data stays; removed afterwards (6.7) | Product |
| D7 | Stored Strava data once Strava is removed | Keep results (scores, ranks); keep or delete raw activities as legal advises | Product + legal |
| D6 | Raw batch retention | 90 days | Engineering + legal |
| D8 | Open Wearables: full connector, mobile SDK only, or reference only (6.10) | Decide after the spike | Engineering + product |

## 8. Open technical questions

1. Does Strava write moving time or elapsed time as the HealthKit workout's duration when a run has a pause? One paused test run answers it.
2. Does heart rate from a strap or watch paired to Strava reach HealthKit or Health Connect?
3. What does an Apple Watch workout hold in practice: sample intervals, pause events, route density?
4. What do Garmin Connect and other makers' apps write on each platform?
5. Can a route written by another app be read on Android without a per-route prompt?
6. How long does background delivery take in practice on iOS, and how reliable is periodic work on the Android phones our athletes use?
7. Does the Flutter health plugin expose workout events, metadata and routes, or is native code needed?
8. Do the phone's own distance samples (when the phone was carried) give usable moving time for a Strava-written run, given they arrive late (L15)?
9. Which Strava app does the legacy sync use from the peakst8 backend? Project 3 athletes are connected through Yoska's Strava app. Running the sync with that app's credentials avoids asking them to reconnect; moving to peakst8's own app needs a reconnect (Cubbon spec, section 6). New athletes who pick Strava in onboarding need one answer too.
10. Does peakst8's Strava app have the athlete capacity for new athletes who choose Strava in onboarding? (Cubbon spec, A1)
11. Is 300 per 15 minutes and 3,000 per day the overall limit or the read limit of Yoska's Strava app? Strava reports both in separate headers; the budget should follow whichever is lower for the calls we make.
12. How many athletes may pick Strava in onboarding before the fallback's capacity (about 900 on the assumptions in 6.7) is reached? The per-programme switch should close the Strava step before that.

## 9. What changes in the Cubbon Classic tech spec

| There | Now |
| --- | --- |
| A4: HealthKit reads "distance, duration, start time, source device" | Correct for the summary. The source is the writing app, not always the device. Add the types in 6.2 so richer writers are captured. |
| A7: every source posts "moving time" and "device" | Moving time is optional and carries its origin (`events`, `samples`, `none`). |
| A7: preference order "watch app, then Strava" | Order by coverage, not by brand (5.5). |
| A9 and the scale table: under 15 minutes from run to rank | Under 15 minutes from sync. Add the grace period for weekly bonuses. |
| Section 6, "Source mix": Apple Health and Health Connect first | Still right for scale and reach. It is not like for like: summary-level scoring applies (5.3). |
| Section 7, phase 1 and phase 2 | Training parts are planned here. Chat, broadcasts, missions and quizzes stay there. |
| Section 6 "Source mix" and open question 7: Garmin's programme or an aggregator (Terra, Spike, Open Wearables) as build-or-buy | Open Wearables is being evaluated first, in a phase 0 spike (6.10). |
