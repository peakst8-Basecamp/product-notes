# peakst8 Health Sync

**A peakst8 product feature.** The peakst8 app reads an athlete's workouts from Apple Health (iPhone) or Health Connect (Android), with their permission, and sends them to peakst8. peakst8 cleans them up into one consistent record per session and stores it, so every workout looks the same whichever watch or app recorded it.

[Product note](https://peakst8-basecamp.github.io/product-notes/health-sync/) · [Technical spec](TECH-SPEC.md) · Status: In build · Owner: Jithin · updated 10 Dec 2026

## Where this comes from

This is the first build step of the [Training Module Migration](../yoska-training-migration/): its phase 1, "Runs in". That note sets the requirement (runs count without a Strava account). This note covers the part that is now built: getting workouts off the phone, turning them into consistent data, and storing them.

It does not cover scoring, the leaderboard or the training calendar. Those still read from Strava through Yoska's backend today, and move later in the migration.

The reading and clean-up rules were first built and tested in a separate internal app, the peakst8 Tracker. That work is now moved into the main app and the backend, and the Tracker app is being retired.

## 1. The problem

| Who | Today | What it costs them |
| --- | --- | --- |
| **An athlete** | Has to create a Strava account and connect it during onboarding before any workout reaches peakst8. | Athletes who record on a watch or another app and don't use Strava drop off at that step, or take part with no data. |
| **An athlete with a watch** | Their watch saves heart rate, kilometre splits and a route, but peakst8 only gets what Strava passes on. | Detail the athlete already owns never reaches their profile. |
| **peakst8** | Every workout comes through Strava, which caps how many requests our app may make (300 every 15 minutes and 3,000 a day, shared by all athletes; source: Training Module Migration note). | It does not scale past a few hundred athletes, and a slow sync means missing workouts. |
| **peakst8** | Each app writes workouts to the phone's health store in its own way, and two apps often save the same run. | Read as they are, the same run gives different numbers depending on who recorded it, and can be counted twice. |

## 2. Who it's for

| | Who | What they're trying to get done | What they need from this |
| --- | --- | --- | --- |
| **Primary** | Athletes in a training programme, on iPhone or Android | Have their workouts show up in peakst8 without extra accounts | One permission screen, then nothing more to do |
| **Secondary** | Coaches and programme admins | Trust the numbers they see | The same rules applied to every athlete's workouts, and a clear flag on anything typed in by hand |
| **Secondary** | peakst8 engineering | Build scoring, analytics and the calendar on our own data | One stored record per workout, in fixed units, with its detail |
| **Not for (yet)** | Athletes who only use the web app | | The phone's health store can only be read by the app on that phone. |

## 3. Why now

- **The migration needs its data first.** Scoring, the leaderboard and analytics can only move to the peakst8 backend once workouts are stored there.
- **Cubbon Classic's programme starts on 25 Jan 2027** with up to 3,500 registered runners (source: Training Module Migration note), past what Strava's request cap carries.
- **The rules already exist.** The Tracker app proved the reading and clean-up rules on real Apple Health data. Moving them is cheaper than rebuilding them.

If we wait, every new programme keeps depending on Strava, and the first week of a large programme is when a missing-workout problem costs the most.

## 4. What we're building

1. **One permission step in onboarding.** After the profile photo, the app asks to read Apple Health or Health Connect and says plainly that the data is sent to peakst8. The athlete can allow it or skip it.
2. **A short watch guide.** The next screen shows how to make an Apple Watch or a Fitbit save its workouts to the phone's health store, step by step.
3. **Workouts sync on their own.** The app sends new and changed workouts when it opens, when it comes back to the front, and every 15 minutes while open. On iPhone it can also sync shortly after a workout is saved, even when the app is closed.
4. **peakst8 cleans them up.** Each workout is stored with the same fields in the same units. A run saved by both a watch and Strava becomes one workout, keeping the fuller copy. A workout typed in by hand is flagged.
5. **The athlete can see what peakst8 holds.** A tag in the app header shows whether the health connection is working. A "View activities" screen lists every stored workout, and "Sync now" forces a sync.
6. **No Strava or Ultrahuman step.** The connect screens for both are removed from the app.

### What is kept for each workout

| | What |
| --- | --- |
| **Always** | Type (run, walk, ride, hike, swim, strength, other), start time and local time, total time, where it came from (app and device) |
| **When the source saves it** | Distance, time spent moving, average pace, calories, steps and cadence |
| **With a watch or a detailed app** | Kilometre splits, laps, heart rate second by second, average and highest heart rate, the route, height gained, best 1 km / 5 km / 10 km / half marathon, pauses, running power and stride |
| **Always, about the data itself** | Whether it was recorded or typed in, which details were missing and why, and which other apps saved the same session |

Nothing is guessed. A detail the source did not save is left empty, with the reason recorded.

## 5. Goals and non-goals

**Goals**

1. An athlete's workouts reach peakst8 with no Strava account and no other account.
2. One real session is one stored workout, with the same numbers whoever recorded it.
3. The athlete can see whether the connection works and what peakst8 holds.
4. The stored data is detailed enough to build scoring, analytics and an activity page on later.

**Non-goals**

- Scoring, the leaderboard and the training calendar. They still read from Strava through Yoska today.
- A detail page for one workout (splits, map, heart-rate chart). The data is stored; the screen is not built.
- Recording workouts inside the peakst8 app. Athletes keep the watch or app they use.
- Sleep, recovery and daily steps. Only workouts are read.
- Heart-rate zones. peakst8 holds no zones for an athlete yet, so time in each zone stays empty.
- Syncing in the background on Android. It syncs while the app is open.
- Writing anything to Apple Health or Health Connect. The app only reads.

## 6. How we'll know it worked

| Metric | Baseline | Target | When | Source |
| --- | --- | --- | --- | --- |
| New athletes who allow health access in onboarding | Not measured | 85% (**Assumption**, to check against the first cohort) | First cohort | Onboarding completion event |
| Athletes with access allowed who have at least one stored workout within a week | Not measured | 90% (**Assumption**) | First cohort | Stored workouts per athlete |
| Sessions saved by two apps that are stored once | Not measured | 100% for same-type sessions | Device tests | Test runs on a watch plus Strava |
| Time from opening the app to a new workout being stored | Not measured | Under 1 minute (**Assumption**) | Device tests | Sync and store timestamps |
| **Guardrail:** athletes who finish onboarding | Current completion rate, to be read before release | Does not drop | First cohort | Onboarding events |

## 7. Key journeys

1. **As a new athlete, I allow health access, so that my workouts appear without another account.** Done when: I tap Allow in onboarding, and my last 90 days of workouts are listed under View activities.
2. **As an athlete with a watch, I learn how to set it up.** Done when: the watch guide shows the steps for my watch on my phone, and I can continue without opening it.
3. **As an athlete, my next workout arrives on its own.** Done when: I record a workout, open the app, and it is listed without me doing anything.
4. **As an athlete who records in two apps, I see one workout.** Done when: a run saved by my watch and by Strava is listed once, with the watch's detail.
5. **As an athlete, I can tell when it is not working.** Done when: the header tag turns red when peakst8 cannot read my workouts, and the app tells me where to turn access back on.
6. **As an athlete who skipped the step, I can connect later.** Done when: I open Connected apps from my profile and allow access there.
7. **As an athlete who deletes a workout on my phone, it leaves peakst8 too.** Done when: after the next sync the workout is no longer listed.

## 8. Scope and phases

| Phase | What ships | Gate to move on |
| --- | --- | --- |
| **Prerequisite** | Health capability enabled for the iPhone app; Health Connect declaration in Play Console; privacy policy covers health data sent to peakst8; database change applied | App review accepts the health permissions |
| **V1 (built, not released)** | Permission step and watch guide in onboarding; automatic sync; clean-up and storage; health tag, Connected apps, View activities; Strava and Ultrahuman connect removed | Device tests pass on an Apple Watch, an iPhone alone, and an Android phone |
| **V2** | A detail page for one workout; training calendar and scoring read stored workouts; athlete heart-rate zones | Scoring on stored workouts matches expectations on a replayed month |
| **Later / not planned** | Background sync on Android; sleep and recovery; more watch guides (Garmin and others) | |

## 9. Risks

| Risk | Likelihood | Impact | What we'll do |
| --- | --- | --- | --- |
| The training calendar still reads Strava, so an athlete who never linked Strava sees an empty calendar | High | High | Do not release to a programme until the calendar and scoring read stored workouts, or keep Strava for that programme |
| App Store or Play review rejects or delays the health permissions | Medium | High | Submit early with the privacy policy updated; say plainly on the permission screen that data is sent to peakst8 |
| iPhone never tells an app that access was refused | High | Medium | The app treats "nothing readable" as not connected and tells the athlete where to turn access on. An athlete with no workouts at all also shows as not connected. |
| Not yet tested on Android, or on a new iPhone build from the store | High | High | Device tests are the gate for V1 |
| Workouts arrive late because the phone had not synced | Medium | Medium | Sync on every open; re-read the last two days each time for detail that arrives late |
| A long ride carries a lot of data and the upload fails on a weak connection | Medium | Low | Uploads are sent a few workouts at a time and retried on the next sync; nothing is lost |
| Unknown watches (Garmin, Fitbit) are trusted less than they deserve | Medium | Medium | Add rules for each once a real export shows what it saves |
| The clean-up rules have no automated tests in the backend | Medium | Medium | Bring the Tracker's test cases across before that app is deleted |

## 10. Open questions and decisions

| Question | Owner | Due | Decision |
| --- | --- | --- | --- |
| Does the app still offer Strava? The Training Module Migration note (R12) keeps Strava as a fallback in onboarding until PUMA Project 3 ends. | Product | Before release | **Built 10 Dec 2026:** the Strava and Ultrahuman connect steps are removed from the app. This differs from R12 and needs confirming, or R12 needs updating. Athletes already linked to Strava stay linked on the backend. |
| When do the calendar and scoring switch to stored workouts? | Product + engineering | Before release to a programme | |
| How far back does the first sync read? | Engineering | Done | 90 days |
| Where do the clean-up rules live now that the Tracker app is retired? | Engineering | Done | In the peakst8 backend, as the only copy |
| Do we add watch guides beyond Apple Watch and Fitbit? | Product | V2 | |
| Do athletes need a way to delete their stored health data from the app? | Product + legal | Before release | |

## 11. Build

| What | Where |
| --- | --- |
| Technical spec: how sync works, the clean-up rules, and every table and field stored | [TECH-SPEC.md](TECH-SPEC.md) |
| Requirement and later phases | [Training Module Migration](../yoska-training-migration/) |
| Designs | The connect and watch-guide screens reuse the existing onboarding layout. The health tile artwork is a placeholder. |
| Code | peakst8 backend and peakst8 mobile app; written, not yet merged |

## Appendix: how one run is stored

An athlete runs with an Apple Watch and also records the run in Strava. The phone's health store ends up with two workouts.

1. The app sends both to peakst8 as they are.
2. peakst8 sees two runs that overlap almost fully and treats them as one session.
3. It keeps the watch's copy, because it has heart rate, distance over time, pauses and a timed route. Strava's copy has totals only.
4. One workout is stored, with splits, heart rate, route and best efforts from the watch, marked as recorded. Strava is noted on it as a second source.

Had only Strava saved the run, that copy would be stored, using the watch's heart rate from the same time if the watch was worn.
