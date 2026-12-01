# peakst8 Onboarding Clubs

**A peakst8 product feature.** An athlete books a HYROX race on peakst8 and, in the same moment, gets a training plan and a club near them to train with. Clubs (HYROX Training Clubs, run clubs, strength gyms) list their weekly sessions and memberships on peakst8; athletes book them, follow the plan, and arrive at the start line ready. peakst8 owns the 8 to 16 weeks between booking the race and racing it.

[Product note](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/) · [Prototype: Training tab](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7) · [Tech spec (Shoumik)](https://claude.ai/artifact/NyYUbp9fRHPM9yWNBe7uzt) · [Memo (Arvind)](https://claude.ai/artifact/X94okaXab5KP2pjErztato) · Status: In design · Owner: Shoumik · updated 1 Dec 2026

## In one minute

- **The gap.** HYROX sells race day. The 8 to 16 weeks of training before it have no home in India: 153 HYROX gyms in about 40 cities, and none of them can be booked on peakst8 ([HYROX India club finder](https://hyrox.co.in/find-a-hyrox-training-club/), read 16 Oct 2026).
- **Our edge.** peakst8 runs HYROX India races, so we meet every racer at the moment they commit. Nobody else is there at that moment.
- **The product.** Booking a race starts a journey: pick a plan, pick a club, train, check progress, travel, race, see the result, pick the next race. Every step is one screen on peakst8.
- **The benchmark.** HYROX 365 already gives clubs a listing, programming and a brand ([section 3](#3-benchmark-hyrox-365-training-club-affiliation)). It doesn't sell sessions, doesn't link the race entry to training, and doesn't bring results back to the club. That's the part we build.
- **The deadline.** Founding gyms live in December 2026; the full journey live before HYROX Bengaluru in May 2027 (memo roadmap).

## 1. What's wrong with the current note and prototype

Read this before anything else, so we don't repeat it.

| What we have | What's missing |
| --- | --- |
| Note of 18 Nov: recurring sessions + memberships, 60–65 hours | No athlete journey. It treats a club session as an isolated booking, not a step towards a race. The dates (19 Nov–2 Dec) have passed with nothing shipped. |
| Prototype: Training tab, desktop, phone and empty state | Only the discovery tab, with placeholder names. Nothing after "View experience": no programme page, no booking, no membership, no club page, no admin. It shows things we're not building yet (gym map, coach plans) and frequencies we ruled out (daily, monthly). |
| Tech spec: Event Series | Sound for recurring sessions. Silent on training plans, the race and what happens after booking. |
| Training programmes live in the app ([Multi-Organisation Onboarding](../multi-organisation-onboarding/)) | Not connected to clubs or races. Nobody has mapped what it can already do (step 0 below). |

## 2. The full picture: from booking the race to the finish line

Every stage, who does what, and whether it exists today. This is the spine; every screen we build hangs off one of these rows.

| # | Stage | When | The athlete | The club | peakst8 | Today |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Books the race** | Race day − 16 to − 8 weeks | Registers for HYROX on peakst8 and picks a division | – | Sends the ticket, then shows **"Train for this race"** | Race checkout live. The next step isn't built. |
| 2 | **Picks a plan** | Same session | Chooses a plan by level and weeks left (for example "HYROX Open, 12 weeks, 4 days a week") | – | Builds the calendar back from race day | Plan engine live (Yoska), only by invite. Not linked to the race. |
| 3 | **Picks a club** | Same session or week 1 | Sees HYROX Training Clubs near them, books a trial or joins a plan | Lists weekly sessions and memberships | Shows programmes by city and day | Not built (recurring sessions, programme page, memberships) |
| 4 | **Trains** | Weeks 1 to N | Follows the plan; club sessions sit in the same calendar; runs sync from Strava | Runs sessions, checks people in | One calendar: plan workouts + booked club sessions | Workouts, calendar, Strava live in the programme app. Club sessions aren't in the calendar. |
| 5 | **Checks progress** | Every 3–4 weeks | Does a **HYROX sim** at the club; logs station times and run splits | Hosts sim days, records results | Compares each sim with the last, adjusts the plan | Weekly progress and challenges live. Sims and station times aren't. |
| 6 | **Race week** | Race − 7 days | Tapers; gets race-week info; books travel and stay if needed | Last session, send-off | Race-week checklist; links to [Passport](../passport/) for travel | Passport live, not linked |
| 7 | **Races** | Race day | Races | Cheers its members | Pulls the result into the athlete's profile and the club's leaderboard | `Race` and `RaceResult` exist in the backend; not shown to clubs |
| 8 | **After the race** | Race + 1 to 14 days | Recovery week, result card to share, **next race suggested** | Keeps the member | Moves the athlete to a maintenance plan, offers the next race | Not built |

**The loop:** stage 8 leads back to stage 1. A club member who races twice a year is worth far more than a one-off drop-in.

## 3. Benchmark: HYROX 365 Training Club affiliation

What HYROX gives a club that affiliates, and what peakst8 should give on top. Sources: [HYROX365 affiliation](https://www.hyrox365.com/affiliation/hyrox-training-club), [Performance Hub](https://www.hyrox365.com/affiliation/hyrox-performance-hub), [Performance Hub 2.0 launch](https://endurance.biz/2026/industry-news/expanded-hyrox-partner-ecosystem-with-performance-hub-2-0-launch/), [Sweatpals × HYROX](https://www.prnewswire.com/news-releases/sweatpals-and-hyrox-join-forces-to-connect-athletes-to-hyrox-training-clubs-from-race-day-to-every-day-302906188.html).

| What a club needs | HYROX 365 gives | peakst8 gives | Note |
| --- | --- | --- | --- |
| **Be found** | Listing on the official Training Club Finder | Programme cards by city on the Training tab, shown right after race booking | We reach athletes at the moment they commit |
| **Programming** | Performance Hub: year-round programming, a workout builder with 600+ workouts, unlimited coach seats | Race-dated plans in the app, built back from race day, with club sessions in the same calendar | We don't compete on the workout library; we schedule it around the race |
| **Brand** | The TRAINING CLUB title and HYROX imagery | A "HYROX Training Club" badge on verified clubs | We verify against the finder; we don't grant the title |
| **Coach education** | HYROX365 Academy | Nothing | Not ours |
| **Sell sessions and memberships** | Integrations with gym software (Wodify, PushPress); in the US, Sweatpals as the booking platform | Bookings, memberships with UPI AutoPay, tickets, check-in, weekly payouts in INR | **Our wedge in India.** Sweatpals plays this role in the US. |
| **Sims and results** | Sim formats in the programming | Sim days as bookable sessions, results logged, race results back to the club | Nobody closes this loop today |
| **Cost to the club** | A yearly or monthly affiliation fee (one third-party guide says €90 a month in the EU; **unverified**, pricing varies by region) | **Decision needed**: free listing plus a booking fee, or a monthly fee | See decisions |

**Benchmark rule for every screen:** a club owner who already pays HYROX should see peakst8 as the thing that fills their sessions and keeps their members, not as another listing.

## 4. Step 0: reverse engineer what we already have (`/reverse-engineer-anything`)

Before writing new code, map the training stack we already run. A lot of the journey above is already half there.

What we know so far (read from `peakst8-backend`, `main`, 1 Dec 2026):

- A `TrainingProgramme` is tied to **one event category** (`categoryId` is unique) and has start and end dates. The hook from stage 1 to 2 ("book this race, get this plan") may already be in the model.
- An athlete can have **only one active programme** (`UserTrainingProgramme`, unique on `userId` while active). Can someone be on a race plan *and* in a club? This needs an answer.
- Athletes join today **only by invite code** (`InviteCode`).
- Plans, workouts, coaches, chat, challenges and weekly progress come from **Yoska** (`training.service.ts`). peakst8 doesn't author plans itself.
- Routes in `src/routes/training.routes.ts`: workouts, sync, missing activity, weekly progress, challenges, leaderboard, coach, Strava, Ultrahuman, program, broadcast.
- `Race` and `RaceResult` models exist.

Checklist (Shoumik):

- [ ] Run `/reverse-engineer-anything` on the training stack: `peakst8-backend` (`training.routes.ts`, `training.service.ts`, `activeTrainingProgramme.service.ts`, `trainingChallenge.service.ts`, `trainingCrew.service.ts`, the training and race models in `prisma/schema.prisma`) and the training tab in the app (`peakst8-mobile`)
- [ ] Write `onboarding-clubs/code/TRAINING-MAP.md`: how an athlete enters a programme, where every screen's data comes from, what is Yoska, what is peakst8, what is PUMA-only or hard-coded
- [ ] Answer in the map:
  - Can booking a race category enrol the athlete in its programme without an invite code?
  - Can an athlete hold a race plan and a club membership at once?
  - Can a booked club session appear in the plan calendar?
  - Can we create a HYROX plan without Yoska, or do we ask Yoska for a template?
  - Where would sim results and station times live?
- [ ] Run `/reverse-engineer-anything` on the public flows of HYROX365 (club finder, club page) and Sweatpals (club page, session booking, membership). Note what a club and an athlete see, step by step.
- [ ] Post the map and the benchmark notes in the Mattermost thread, with your build plan and estimate

## 5. What we build

Written from the athlete's and the club's side. **V1** is what founding clubs need in December; **V2** joins up the race journey.

### V1: clubs live and bookable

**Training tab (discovery).** It exists in the prototype; fix it:

- [ ] "Train between races" header; city chips only for cities with live programmes
- [ ] One card per programme, never per date. Each card shows:
  - club and programme name
  - sport
  - days and time ("Mon · Wed · Fri, 6:30 AM")
  - next date
  - from-price
  - "Members save" tag
  - seats-left hint
- [ ] The button says **View programme**
- [ ] "Clubs near you" row, linking to club pages
- [ ] Remove the gym map, HYROX plans and coach plans for now. Weekly frequency only.
- [ ] States: loading, empty (already designed), no programmes in this city

**Programme page (new, the main missing screen):**

- [ ] Hero: name, club, venue with a map link, sport, level, schedule in words
- [ ] Date picker for the next 8 or 12 weeks, showing seats left; sold-out and cancelled dates dimmed
- [ ] Price per session; member price shown beside it
- [ ] Membership box: "Join [Club] and pay ₹X a session"
- [ ] What to expect, what to bring, coach, photos, FAQs, cancellation policy, waiver
- [ ] Sticky bar: dates picked, total, Book. Each date goes through today's checkout as its own booking.
- [ ] States: sold out, registration closed, date cancelled, already booked, signed out

**Club page (new):**

- [ ] About, venues, all programmes, plans, coaches, verified HYROX Training Club badge, share link

**Memberships** (code in [`memberships/code`](../memberships/code/), not merged):

- [ ] Plans page with Gold, Silver and Bronze
- [ ] Join with UPI AutoPay; say when the first charge happens and that a reminder comes before each renewal
- [ ] My plans: next charge, sessions used, cancel, fix a failed payment
- [ ] The plan applies at checkout; if it doesn't, the athlete sees why

**Club admin (new):**

- [ ] Create a programme with "Repeats weekly" (weekdays and an end date), with a preview of the dates before saving. Saving twice creates no duplicates.
- [ ] Manage dates:
  - bookings per date
  - edit all upcoming dates (existing bookings keep their price)
  - cancel one date, which notifies booked athletes and refunds them
- [ ] Set up plans and see plan holders
- [ ] Weekly view: bookings, members, payout

**My sessions:**

- [ ] Upcoming dates by programme, ticket and QR, cancel, add to calendar, reminders

### V2: the race journey

- [ ] **Race → plan.** After a HYROX registration, the confirmation and the ticket offer "Train for this race". Picking a plan enrols the athlete without an invite code (stage 2).
- [ ] **Race → club.** The same screen shows clubs near the athlete, with a first-session offer (stage 3).
- [ ] **One calendar.** Plan workouts and booked club sessions in one list, with weeks counted down to race day (stage 4).
- [ ] **Sim days.** A club lists a sim as a session; the athlete logs run splits and station times; the app compares sims (stage 5).
- [ ] **Race week.** Taper week, race-week checklist, Passport link for travel and stay (stage 6).
- [ ] **Results.** Race result on the athlete's profile and the club's leaderboard (stage 7).
- [ ] **After the race.** Result card to share, recovery week, next race suggested, membership carries on (stage 8).

**Later:** gym map, coach-written plans, monthly schedules, series coupons, programme reports.

## 6. Decisions needed

| # | Question | Owner | Proposed |
| --- | --- | --- | --- |
| 1 | Weekly only for now, with several weekdays? | Arvind, Shoumik | Yes |
| 2 | Book how far ahead: 8 or 12 weeks? | Arvind, Shoumik | 8 |
| 3 | Registration closes at session start or a fixed time before? | Shoumik with clubs | 2 hours before |
| 4 | ERP: one project per date or per programme? | Finance | Per programme |
| 5 | Which two clubs pilot memberships, at what prices? | Shoumik | Open |
| 6 | When a club cancels a date: full refund, automatically? | Arvind, Shoumik | Yes |
| 7 | Can an athlete be on a race plan and in a club at the same time? | Shoumik, from step 0 | Must be yes |
| 8 | Who writes the HYROX plans: Yoska templates, a partner coach, or the club? | Arvind | Open |
| 9 | What clubs pay: free listing plus a booking fee, or a monthly fee? | Arvind | Free listing plus a booking fee for founding clubs |

## 7. Plan (reset 1 Dec 2026, to be confirmed by Shoumik)

| When | What ships | Gate |
| --- | --- | --- |
| By 5 Dec | Step 0 done: training map, benchmark notes, decisions 1–9 answered, estimate | Map posted in the thread |
| 8–12 Dec | Recurring sessions, programme page, fixed Training tab, admin repeat setup | First three clubs live with real programmes |
| 15–19 Dec | Club page, memberships pilot with two clubs, My sessions | First paid bookings and first members |
| January | V2: race → plan → club, one calendar, sim days | 50 race registrants start a plan |
| Before May 2027 | Race week, results, after the race | Full journey live for HYROX Bengaluru |

Shoumik keeps onboarding clubs in parallel: 10 founding HYROX gyms and two run clubs, one weekly check-in each.

## 8. How we'll know it worked

| Metric | Target | Source |
| --- | --- | --- |
| Clubs live with a weekly programme | 10 by 31 Dec 2026 | Admin |
| Paid session bookings a week | **Assumption:** 100 by end of January; check after the first month | Registrations |
| Members on a monthly plan | **Assumption:** 50 by end of January | Memberships |
| HYROX registrants who start a plan | **Assumption:** 30% | Race registrations vs programme enrolments |
| Athletes who book 4+ club sessions before their race | **Assumption:** 25% of those on a plan | Registrations |
| **Guardrail:** race checkout completion | No drop after adding "Train for this race" | PostHog |

## Sources

- Arvind's memo, [HYROX 365 × peakst8 OS](https://claude.ai/artifact/X94okaXab5KP2pjErztato), and the [HYROX India app prototype](https://claude.ai/artifact/JsuvSreB1iYxb4kXRXM2y6), posted 20 Oct 2026
- Shoumik's [tech spec, Event Series](https://claude.ai/artifact/NyYUbp9fRHPM9yWNBe7uzt), and [Training tab prototype](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7), 30 Nov 2026
- The previous version of this note, 18 Nov 2026 (in git history)
- `peakst8-backend` `main`, 1 Dec 2026: training routes and services, `TrainingProgramme`, `UserTrainingProgramme`, `InviteCode`, `Race`, `RaceResult`
- HYROX365 [Training Club affiliation](https://www.hyrox365.com/affiliation/hyrox-training-club) and [Performance Hub](https://www.hyrox365.com/affiliation/hyrox-performance-hub); [Performance Hub 2.0](https://endurance.biz/2026/industry-news/expanded-hyrox-partner-ecosystem-with-performance-hub-2-0-launch/); [Sweatpals × HYROX](https://www.prnewswire.com/news-releases/sweatpals-and-hyrox-join-forces-to-connect-athletes-to-hyrox-training-clubs-from-race-day-to-every-day-302906188.html), 13 Oct 2026
