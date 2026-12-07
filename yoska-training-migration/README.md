# peakst8 Training Module Migration

**A peakst8 product feature.** Training plans, the workout calendar, run scoring, the leaderboard and athlete analytics move from Yoska's backend into the peakst8 backend. Runs come in through Apple Health and Health Connect, read by the peakst8 app with the athlete's permission, so an athlete no longer needs a Strava account to take part. Strava stays as a fallback until PUMA Project 3 ends, then it is removed.

[Product note](https://peakst8-basecamp.github.io/product-notes/yoska-training-migration/) · [Technical spec](TECH-SPEC.md) · [Prototype code](code/) · Status: Scoping · Owner: to be named · updated 7 Dec 2026

## Where this comes from

This started as a sub-requirement of [Cubbon Classic 10K](../athlete-os-cubbon-classic/): section 7 of its tech spec, "Yoska migration plan". It is now a project of its own, because it decides how the leaderboard works for every programme, not only Cubbon's.

It covers the training module only: plans, the calendar, run scoring, the leaderboard and athlete analytics. Chat, broadcasts, missions and quizzes stay in the Cubbon spec's migration plan.

An earlier internal plan (30 Nov 2026, "v2") lays out the whole move in 14 phases, from coaches and the workout library to the PUMA partner app and chat. It was written before the test below and assumes Strava stays the source of runs. That plan remains the backbone for the parts this note doesn't cover; this note changes where runs come from and how they are scored. The technical spec, section 10, shows how the two fit.

One finding shapes everything below. On 3 Dec 2026 we tested what Apple Health holds for a run recorded in Strava. It holds the basics (what, when, how far, how long) and little else. Strava's own service holds far more for the same kind of run. So the leaderboard and analytics rules have to change to work on the basics. The detail is in the [technical spec](TECH-SPEC.md).

## 1. The problem

| Who | Today | What it costs them |
| --- | --- | --- |
| **An athlete** | Must have a Strava account and connect it before any run counts. | Runners who use only a phone, a watch app or another tracker can't take part, or drop off at the Strava step. |
| **A club or organiser** | Their programme's leaderboard depends on Strava for every athlete. | A slow or failed Strava sync means missing runs, wrong ranks and support messages on race-prep weekends. |
| **peakst8** | Every run comes through Strava, and Strava caps how many requests our app may make: 300 every 15 minutes and 3,000 a day, shared by all athletes. Training also runs on Yoska's backend, a separate codebase with its own database. | **It doesn't scale.** The allowance carries a few hundred athletes; a programme of thousands would wait hours or days for runs to appear. Two systems to keep in step. Strava's terms also limit how its data can be stored and shown to others. |

## 2. Who it's for

| | Who | What they're trying to get done | What they need from this |
| --- | --- | --- | --- |
| **Primary** | Athletes in a training programme (PUMA Project 3, Cubbon Classic, Run Crew × Reebok) | Follow the plan, see runs tick off, see where they stand | Runs count without Strava, on whatever phone or watch they have |
| **Primary** | Coaches and programme admins | See who trained, how the week went, who is overdoing it | The same dashboards, built on data every athlete has |
| **Secondary** | peakst8 engineering | Run one backend | Training on the peakst8 backend, with no calls to Yoska |
| **Not for (yet)** | Athletes who use only the web app | | Apple Health and Health Connect exist only on phones. They see their data on the web but can't sync from it. |

## 3. Why now

- **Strava's request limit is the main reason.** The limit belongs to our app, not to each athlete, so every athlete we add shares the same 300 requests per 15 minutes and 3,000 per day. Each run costs about three requests. That is fine for PUMA Project 3's 94 athletes and breaks somewhere around 900 (technical spec, 6.7).
- **Cubbon Classic's programme starts on 25 Jan 2027** with up to 3,500 registered runners, well past that point.
- **Multi-organisation onboarding is live** (19 Nov 2026). More programmes are coming, and each one adds athletes to a system we plan to leave.
- **The 3 Dec test changed the plan.** The earlier plan assumed Apple Health and Health Connect could replace Strava like for like. They can't. The scoring rules need to change before the build starts, not after.

If we wait, every new programme is built on Yoska and Strava, and the move gets larger.

## 4. What we're building

1. In the peakst8 app, the athlete allows it to read Apple Health (iPhone) or Health Connect (Android). The app asks for each kind of data separately and says why.
2. Any run saved to Apple Health or Health Connect, by a watch, a tracker app or Strava, shows up in the peakst8 app. No Strava account is needed.
3. The run ticks off the planned workout and is scored on what every device can provide: the kind of activity, when it started, how far and how long.
4. The leaderboard and "Your analysis" work for every athlete on that basic data.
5. Where a watch saves more (heart rate, a kilometre-by-kilometre record), the athlete also gets splits, time in heart-rate zones and the challenges that need them.
6. The app shows where each run came from and what it could read, so a score is never a mystery.
7. Strava stays for now. Athletes who have it keep it connected, and onboarding offers it as an optional step next to Health. When the same run comes from both, the fuller record is used and the run counts once.
8. Plans, the calendar, coaches and challenges move to the peakst8 backend. Apart from connecting Health, athletes shouldn't notice the move.

### What an athlete gets, by what their device saves

| | Basic data: a phone, or Strava saving to Health | Detailed data: a watch that saves heart rate and a per-kilometre record |
| --- | --- | --- |
| Run ticks off the planned workout | Yes | Yes |
| Distance points | Yes | Yes |
| Pace points on easy and long runs | Yes, when the time spent moving is known. Otherwise a provisional score. | Yes |
| Tempo and interval completion points | Yes | Yes |
| Weekly volume, streaks, training load | Yes | Yes |
| Kilometre splits | No | Yes |
| Time in heart-rate zones | No | Yes, with the athlete's zones set in peakst8 |
| Weekly challenges | Distance, frequency and consistency challenges | Those, plus split and zone challenges |
| Recovery bonus | Only with a ring or watch that reports sleep or recovery | Yes |
| Elevation | No | Only where the watch saves it |

"Detailed" is what we expect from an Apple Watch and some other watches. It has not been tested yet; see phase 0 in section 8.

**With Strava connected (legacy).** An athlete who connects Strava keeps what they have today: time spent moving, splits, time in zones and the challenges built on them come from Strava. An athlete without Strava gets the basic column unless their watch saves more. For them the detailed fields are simply empty, and every screen and rule has to treat empty as normal, not as an error.

### Requirements

| # | Requirement |
| --- | --- |
| R1 | **Permission in the app.** The app asks to read Apple Health or Health Connect, one kind of data at a time, with a plain reason for each. Athletes can change it later. The app still works when only some are allowed. |
| R2 | **Works on basic data.** Every scoring rule and every analytics screen must give a sensible result from activity type, start time, distance and duration alone. |
| R3 | **Same ceiling for everyone.** An athlete on basic data can earn the same maximum points in a week as an athlete with a watch. Detailed data adds insight, not extra points. |
| R4 | **The leaderboard rules change.** Run points, the recovery bonus and the weekly challenge bonus are re-defined around the data available. The rules are in the technical spec, section 5. |
| R5 | **Athlete analytics change.** Screens built on totals stay. Screens that need a per-kilometre record or heart rate show for athletes who have that data and explain why for those who don't. |
| R6 | **Honest about the data.** Each run shows its source and what was read. A score based on incomplete data is marked provisional. |
| R7 | **Fair play.** Hand-typed entries don't earn points. The same run from two apps counts once. Impossible paces are held for review. |
| R8 | **Late runs still count.** Runs arrive when the phone syncs, not instantly. A week's results stay open for a short period so late syncs are counted. |
| R9 | **Zones live in peakst8.** Heart-rate and pace zones are set in peakst8, from the athlete's best time or a test. Apple Health and Health Connect hold no zones. |
| R10 | **Consent and deletion.** Separate consent for each source and for appearing on a leaderboard. Disconnecting stops syncing and removes that source's data. Health data is never used for advertising. |
| R11 | **No gap for current athletes.** PUMA Project 3 athletes keep their points, streaks and history through the move. |
| R12 | **Strava as a fallback until Project 3 ends.** The Strava connection keeps working, Strava data already stored stays, and onboarding offers Strava as an optional step alongside Apple Health and Health Connect. An athlete can use any one of the three, or Strava together with Health. |
| R12a | **Strava never goes over its limit.** Every Strava request waits its turn in a queue that keeps inside the allowance. When it's busy, Strava detail arrives later; it is never lost, and new runs go ahead of catching up on old ones. |
| R13 | **Empty is normal.** Details that only Strava provides are empty for athletes who never connect it. Screens show what exists and say plainly what isn't available; scoring never fails or scores zero because a detail is empty. |
| R14 | **Strava can be removed cleanly.** The Strava step in onboarding can be switched off per programme, and the whole connection removed after Project 3, without changing how Health-sourced runs are scored. |
| R15 | **The PUMA partner app keeps working.** It reads workouts and the leaderboard from us. What it receives stays the same, or changes in step with the partner's own release. |
| R16 | **Switch at a clean moment.** A programme moves at the start of a week, ideally between seasons, and only after the new system has matched the old one's results for a full week. For two weeks after, we can switch back. |

## 5. Goals and non-goals

**Goals**

1. An athlete can join a programme and appear on its leaderboard with no Strava account.
2. The leaderboard and analytics work on data every athlete has.
3. Training runs on the peakst8 backend, with no calls to Yoska for plans, scoring or the leaderboard.
4. Athletes and coaches can see why a run scored what it did.

**Non-goals**

- Removing Strava now. It stays as a fallback until PUMA Project 3 ends.
- Matching Strava's depth (segments, maps coloured by pace, social features).
- Recording runs inside the peakst8 app. Athletes keep the tracker they use today.
- Moving chat, broadcasts, missions and quizzes. Those stay in the Cubbon spec's plan.
- Syncing from the web app.
- Building our own direct connection to each watch maker. A universal connector (Open Wearables) is being explored in its place.

## 6. How we'll know it worked

| Metric | Baseline | Target | When | Source |
| --- | --- | --- | --- | --- |
| Programme athletes with a working data source within a week of joining | Not measured | 90% (**Assumption**) | First cohort | Backend: connections and last sync |
| Completed planned runs that are scored | Not measured | 95% (**Assumption**) | First cohort | Run scores against planned workouts |
| Time from finishing a run to seeing its score | Up to a day on Yoska's nightly pass (Cubbon spec) | Under 15 minutes once the app has synced | First cohort | Ingest timestamps |
| Support messages about a missing run, per 100 athletes a week | Not measured | Lower than the Strava-only baseline, to be measured in the dual run | Dual run | Support inbox |
| **Guardrail:** PUMA Project 3 points and ranks | Current Yoska results | No athlete's rank changes at the switch without an explained reason | Replay before the switch | Replay report |

## 7. Key journeys

1. **As a new athlete without Strava, I allow Health access, so that my runs count.** Done when: I join with an invite, allow Apple Health or Health Connect, and my next run ticks off the planned workout with a score.
2. **As an athlete with a phone only, I see a fair score.** Done when: my run gets distance points, my pace is scored or clearly marked provisional, and I can earn the week's challenge bonus.
3. **As an athlete with a watch, I see more.** Done when: my run shows kilometre splits and time in zones, and none of it puts me ahead of a phone-only athlete on points.
4. **As an athlete, I understand a missing run.** Done when: the app tells me the last sync time, what it's allowed to read, and what to do next.
5. **As a coach, I review the week.** Done when: who trained, weekly volume, training load and challenge standing all load from the peakst8 backend for every athlete.
6. **As a PUMA Project 3 athlete, nothing changes for me.** Done when: my Strava stays connected, my runs score as they do today, and my points, streak and history are the same the day after the move.
7. **As an athlete with both Strava and Health connected, my run counts once.** Done when: one run appears, scored from the fuller record, and its score doesn't flip when the second copy arrives.
8. **As a new athlete, I choose how to connect.** Done when: onboarding offers Apple Health or Health Connect and, for now, Strava, and I can finish with any one of them.

## 8. Scope and phases

| Phase | What ships | Gate to move on |
| --- | --- | --- |
| **0 · Check the data** | Tests on real devices: Apple Watch, Garmin on iPhone and Android, Strava with a heart-rate sensor, a phone-only Android. A written table of what each one saves. A short trial of Open Wearables as a universal connector. | The table is signed off, the scoring rules are confirmed against it, and the connector choice is made |
| **1 · Runs in** | Health permissions in the app, sync to the peakst8 backend, one activity store, duplicates merged | Runs from both phone platforms land and match the phone, for a test group |
| **2 · Scoring and leaderboard** | Run points, challenge bonus and recovery bonus on the new rules; "Your analysis"; coach dashboards | A replayed month of PUMA data gives explained results |
| **3 · Move programmes** | Plans and calendar on the peakst8 backend; programmes move one at a time, each with a period where both systems run | Each programme runs a full week with no gap |
| **4 · Switch off Yoska** | No calls to Yoska for training. Strava still runs, from the peakst8 backend. | 30 days with no traffic |
| **5 · Remove Strava** | After PUMA Project 3 ends: the Strava step leaves onboarding, syncing stops, connections are closed. Stored Strava data is kept or deleted as legal advises. | Project 3 has finished and its final results are published |
| Later / not planned | Recording runs in the app. Watch makers connected directly (Garmin and others), if the connector trial supports it. | |

These phases cover runs, scoring and the leaderboard. Coaches, the workout library, the partner app, the coach web app and chat follow the 30 Nov plan's phases (technical spec, section 10).

Dates follow the Cubbon Classic gates: data sources by 15 Jan 2027 and the programme on 25 Jan 2027. The engineer's proof of concept confirms or moves them.

## 9. Risks

| Risk | Likelihood | Impact | What we'll do |
| --- | --- | --- | --- |
| Watches save less than we expect, so "detailed" features reach few athletes | Medium | Medium | Phase 0 tests before we promise them. Scoring never depends on them. A universal connector that reads the watch maker's own service is the way to get detail back. |
| A switch in the middle of a week or season splits results across two systems | Medium | High | Switch on a Monday between seasons where possible (Season 2 of Project 3 runs from 23 Nov 2026 for 12 weeks); freeze manual re-scores during the switch |
| Project 3 athletes mostly train with heart rate (47 of 49 have zones; 89% of easy runs have heart rate), and it may not reach Apple Health | Medium | High | They stay on Strava until Project 3 ends; phase 0 tests whether heart rate reaches Health |
| Ranks change when the rules change | High | High | Replay a month of real data, show athletes and PUMA the differences, change rules only between programme cycles |
| Athletes refuse or half-allow Health access | Medium | High | Ask at the right moment with a plain reason; the app can't see a refusal on iPhone, so it prompts when no data arrives |
| Runs arrive late because the phone didn't sync | Medium | Medium | Sync when the app opens; keep the week open briefly; show the last sync time |
| Easier to fake a run than with a device-only source | Medium | Medium | Fair-play rules (R7) and organiser review |
| App Store or Play review delays the Health permissions | Medium | High | Submit early with the privacy policy updated; Strava stays available until approved |
| More athletes choose Strava in onboarding than its allowance can carry | Medium | Medium | The queue delays instead of failing; the Strava step can be switched off per programme before the limit is near; Health is the default choice |
| The same run arrives from Strava and from Health with different numbers | High | Medium | One run, one record: prefer the fuller one and keep that choice. Re-score once if the fuller copy arrives second, and show the athlete why. |
| Athletes with Strava get features others don't, and it reads as unfair | Medium | Medium | Same points ceiling for everyone (R3); the extra detail is insight only |
| Strava's terms on storing and showing its data | Medium | High | Legal reading before new programmes are offered the Strava step; other athletes see points and ranks only |

## 10. Open questions and decisions

| Question | Owner | Due | Decision |
| --- | --- | --- | --- |
| Does Strava stay as an optional connection after the move, and for how long? | Product | Before phase 2 | **Decided 7 Dec 2026:** Strava stays as a legacy fallback until PUMA Project 3 ends. It is offered in onboarding for now and removed later. Stored Strava data stays in the database. |
| On what date does PUMA Project 3 end, which sets when Strava is removed? | Product | Before phase 3 | |
| Do new programmes (Cubbon Classic) show the Strava step in onboarding, or only Project 3? | Product | Before phase 3 | Proposed: shown for all for now, behind a per-programme switch |
| Pace on a run where only total time is known: score it on total time, or give a provisional score? | Product + coaches | Before phase 2 | Proposed: provisional |
| Recovery bonus for athletes without a ring or watch: switch it off per programme, or find another input? | Product | Before phase 2 | Proposed: a per-programme switch |
| Do split and zone challenges earn the bonus, or only challenges everyone can do? | Product | Before phase 2 | Proposed: only challenges everyone can do, for new programmes. Project 3 keeps its current challenges until it ends. |
| Do we use a universal connector ([Open Wearables](https://github.com/the-momentum/open-wearables), open source, self-hosted) in place of building each connection ourselves? It could bring in Garmin and other watches with full detail, which Apple Health and Health Connect don't carry. It doesn't change what those two stores hold. | Engineering + product | End of phase 0 | Trial first; options in the technical spec, 6.10 |
| Who builds the mobile work: the Project 3 app team or a separate team? | Engineering | Phase 0 | |
| Decisions still open from the 30 Nov plan: who builds the coach web app, the switch-over date, the partner app's release timing, what happens to old app versions, heart rate in easy-run scoring | Product + engineering | Before phase 3 | Listed in the technical spec, 10.5 |
| Coach tools (plan builder, calendar): rebuild on peakst8 or keep on Yoska for now? | Product | 31 Jan 2027 (from the Cubbon spec) | |

## 11. Build

| What | Where |
| --- | --- |
| Limits, solutions and how to build it | [TECH-SPEC.md](TECH-SPEC.md) |
| Prototype: Apple Health workout to the shapes today's scoring reads | [code/](code/) |
| Platform plan this came from | [Cubbon Classic tech spec, sections 6 and 7](../athlete-os-cubbon-classic/TECH-SPEC.md) |
| Programme scope and invites | [Multi-Organisation Onboarding](../multi-organisation-onboarding/) |
| Designs | Not started |

## Appendix: what the 3 Dec test showed

One short run recorded in the Strava app on an iPhone, then read from Apple Health. A second, older run from the same kind of source was read from Strava's own service for comparison.

| | In Apple Health | In Strava's service |
| --- | --- | --- |
| Activity type, start, end, distance, calories | Yes | Yes |
| A position for each moment of the run | An outline only: positions with no times | Yes, about one a second |
| Time spent moving, and pauses | No | Yes |
| Kilometre splits, laps, best efforts | No | Yes |
| Height gained | No | Yes |
| Heart rate | No (none was recorded) | No (none was recorded) |
| Heart-rate zones | No such thing | Yes |

Not yet tested: an Apple Watch, a Garmin, a run with a heart-rate sensor, and anything on Android.
