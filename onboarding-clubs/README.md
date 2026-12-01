# peakst8 Onboarding Clubs

**A peakst8 product feature.** An athlete books a HYROX race on peakst8 and, in the same moment, gets a training plan and a club near them to train with. Clubs (HYROX Training Clubs, run clubs, strength gyms) list their weekly sessions and memberships on peakst8; athletes book them, follow the plan, and arrive at the start line ready. peakst8 owns the 8 to 16 weeks between booking the race and racing it.

[Product note](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/) · [**Every screen***](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/) · [Prototype: Training tab](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7) · [Tech spec (Shoumik)](https://claude.ai/artifact/NyYUbp9fRHPM9yWNBe7uzt) · [Memo (Arvind)](https://claude.ai/artifact/X94okaXab5KP2pjErztato) · Status: In design · Owner: Shoumik · updated 1 Dec 2026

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

Every item below has a wireframe with what it must show, its states, what it reuses and when it's done: **[every screen*](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/)** (screen IDs A1–A16, C1–C8, P1 are listed in [section 9](#9-screens)). Written from the athlete's and the club's side. **V1** is what founding clubs need in December; **V2** joins up the race journey.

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

## Detail for the build

Everything below is for Shoumik and Hansel: screens, plan structure, rules, the backend mapping, notifications, the club playbook, go-live gates, risks and analytics.

## 9. Screens

Wireframes for all of these, with must-show, states, reuse and done criteria: **[every screen*](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/)**. Low-fi on purpose: they fix content and order; Hansel rebuilds them in the peakst8 design system.

| ID | Screen | Stage | Who | Status |
| --- | --- | --- | --- | --- |
| A1 | Race ticket → Train for this race | 1–2 | Athlete | V2 |
| A2 | Pick a plan | 2 | Athlete | V2 |
| A3 | Clubs for your race | 3 | Athlete | V2 |
| A4 | Training tab | 3 | Athlete | Fix (exists in the prototype) |
| A5 | Programme page | 3 | Athlete | New, V1 |
| A6 | Booking: review and pay | 3 | Athlete | Reuse checkout |
| A7 | My sessions | 4 | Athlete | New, V1 |
| A8 | Club page | 3 | Athlete | New, V1 |
| A9 | Membership plans | 3 | Athlete | New, V1 |
| A10 | Join a plan (UPI AutoPay) | 3 | Athlete | New, V1 |
| A11 | My plans | 4 | Athlete | New, V1 |
| A12 | Training calendar: plan + club sessions | 4 | Athlete | V2 |
| A13 | Sim day: log a result | 5 | Athlete, coach | V2 |
| A14 | Progress: sim vs sim | 5 | Athlete | V2 |
| A15 | Race week | 6 | Athlete | V2 |
| A16 | Race result and what's next | 7–8 | Athlete | V2 |
| C1 | Club setup | 3 | Club | New, V1 |
| C2 | Create a programme | 3 | Club | New, V1 |
| C3 | Preview dates before saving | 3 | Club | New, V1 |
| C4 | Manage a programme | 4 | Club | New, V1 |
| C5 | Cancel a date | 4 | Club | New, V1 |
| C6 | Membership plans: set up and holders | 3 | Club | New, V1 |
| C7 | Check-in and sim results | 5 | Coach | New (check-in reused) |
| C8 | Weekly view | 4 | Club, Shoumik | New, V1 |
| P1 | Club pipeline and go-live | 3 | peakst8 (Shoumik) | New, V1 |

## 10. Who it's for

| | Who | What they're trying to do | What they need from us |
| --- | --- | --- | --- |
| **Primary** | **First-time HYROX racer** (Open division), books 12–16 weeks out | Finish without getting hurt or embarrassed | A plan that tells them what to do each day, and a club to learn the stations |
| **Primary** | **Returning racer chasing a time** (Open, Pro, Doubles) | Beat their last time | Sims to measure progress, station-by-station focus, a club with sleds and SkiErgs |
| **Primary** | **HYROX Training Club owner** | Fill classes and sim days, keep members between races | Bookings, memberships, payouts, members sent to them from our races |
| **Secondary** | **Run club** (run crews already on peakst8) | Weekly runs, free or paid, and race-day groups | Recurring sessions and a programme page |
| **Secondary** | **Coach** | Run the session, record sims | Check-in and quick sim entry on a phone |
| **Not for (yet)** | Coaches selling their own plans; gyms outside India; non-HYROX race plans | – | Later |

## 11. How a race plan is structured

**Proposed; the plan author (decision 8) confirms.** The calendar is built **back from race day**, so the athlete always sees weeks to go.

**HYROX format** (the same for every race): 8 × 1 km run, each followed by one station in this order: SkiErg 1,000 m · sled push 50 m · sled pull 50 m · burpee broad jumps 80 m · row 1,000 m · farmers carry 200 m · sandbag lunges 100 m · wall balls 100 reps. Divisions: Open, Pro, Doubles, Relay. Sims and logging use this order.

| Plan length | Base | Build | HYROX-specific | Taper | Race week | Sims in weeks |
| --- | --- | --- | --- | --- | --- | --- |
| 16 weeks | 1–4 | 5–9 | 10–13 | 14–15 | 16 | 4, 8, 12 |
| 12 weeks | 1–3 | 4–7 | 8–10 | 11 | 12 | 4, 8 (half sim), 10 |
| 8 weeks | – | 1–3 | 4–6 | 7 | 8 | 3, 6 (half sim) |

- **A week (4 days):** an easy run, an interval or compromised run (runs with stations in between), a strength and station session, and **one club session** (class or sim). On 3 days, drop the easy run; on 5, add one.
- **Sims** are bookable sessions at a club (a sim day), so the plan sends athletes to clubs every 3–4 weeks.
- **Starting late:** an athlete who starts with fewer weeks than the plan enters mid-block. Under 8 weeks: a shortened plan with a warning. Under 4: race-week guidance only.
- **After the race:** one recovery week, then a maintenance plan until the next race is booked.

## 12. Rules

| Area | Rule |
| --- | --- |
| **Dates** | All schedules in IST. A weekly rule creates every date up to the end date (bookable window: decision 2). Saving twice never creates duplicates. |
| **Seats** | Each date has its own seats. A seat is held while the athlete pays, then released. |
| **Booking several dates** | One booking and one payment per date, through today's checkout, until combined checkout exists. The UI says so. |
| **Registration close** | Decision 3. Until decided: closes at session start. |
| **Edits** | "Edit all upcoming dates" changes future dates only. Existing bookings keep their price; athletes are told about time or venue changes. |
| **Club cancels a date** | Full automatic refund to every paid booking; member sessions go back to the plan; email and push to each athlete (decision 6). |
| **Athlete cancels** | The club's cancellation policy, shown before paying. Default: free up to 12 hours before; no refund after. |
| **Memberships** | The plan applies at checkout when the session is covered and sessions are left. If not, the athlete sees why. Reminder 3 days before every charge. A failed renewal gets a 3-day grace period, then member price stops. |
| **Plans** | Enrolment from a race booking needs no invite code. An athlete keeps any existing programme (PUMA, Cubbon) unless step 0 shows that can't work. |
| **Verification** | The "HYROX Training Club" badge only after peakst8 checks the club on the official finder. |
| **Payouts and GST** | Same as events today: weekly payout per club; GST at the club's rate. ERP project per programme (decision 4). |

## 13. How it maps to the backend (proposed, confirm in step 0)

| Thing | Today | Proposed |
| --- | --- | --- |
| Session date | An `Event` of type `TRAINING` with ticket categories | Unchanged: each date stays an event |
| Programme | – | `EventSeries` (Shoumik's tech spec): the weekly rule, shared details, and the dates it created |
| Club | `Club`, hosts, payouts | Add: verified HYROX Training Club flag, venues |
| Membership | `memberships/code` (not merged) | Merge as written; the plan applies per session booking |
| Race plan | `TrainingProgramme` linked to one category, joined by invite code; content from Yoska | Link a programme to a race category so booking the race offers it; enrol without a code |
| Athlete in a plan | `UserTrainingProgramme`, one active per athlete | Decide in step 0: allow a race plan alongside another programme, or separate "race plan" from "club programme" |
| Club session in the plan calendar | – | Read the athlete's booked series dates into the calendar |
| Sim result | – | New: athlete, session, division, run splits, station times, total, entered by (coach or athlete) |
| Race result | `Race`, `RaceResult` (admin-reviewed) | Show on A16 and the club page |

## 14. Notifications along the journey

| When | Message | Channel |
| --- | --- | --- |
| Race booked | "You have N weeks. Start your plan" | Email + ticket |
| Plan started | Week 1 and the first club session to book | Push + email |
| Every Sunday | This week's plan and club sessions; book the club session if missing | Push |
| 24 hours before a club session | Time, venue, what to bring, QR | Push + email (WhatsApp once templates are approved) |
| Club cancels a date | Reason, refund, next date | Push + email |
| 3 days before a sim | Sim day, what to expect | Push |
| Sim logged | What improved, what to work on | Push |
| 3 days before a membership charge | Amount and date, how to cancel | Email (+ WhatsApp) |
| Renewal failed | Fix the payment | Push + email |
| 7 days before the race | Race-week checklist, Passport link | Push + email |
| Result published | Result card, recovery week, next race | Push + email |

## 15. Onboarding a club (playbook)

A club counts as **onboarded** when it has at least one weekly programme live and its first paid bookings on peakst8.

1. **Shortlist.** 10 founding HYROX gyms (Bengaluru, Mumbai, Delhi NCR first; they have most HYROX gyms) and two run clubs for the membership pilot.
2. **Call.** Shoumik walks the owner through the programme page, payouts and the race-to-club flow. Share this note's [screens](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/).
3. **Set up (C1–C3).** Profile, venues, payout and GST, HYROX finder link, first programme with its weekly rule. Until recurring sessions ship, each date is its own training event, named so it joins a programme later.
4. **First bookings.** The club shares its club page link with members; peakst8 lists it on the Training tab.
5. **Membership.** Pilot clubs set up plans once memberships are live.
6. **Weekly check-in (C8).** Shoumik reviews bookings, members and payout with each club and fixes what got in the way.

**Founding-club deal (decision 9, proposed):** free listing, booking fee only, featured after our HYROX races.

## 16. Go-live gates

V1 doesn't go live for a club until all of these pass on staging:

- [ ] A weekly rule creates the right dates in IST; saving twice creates no duplicates
- [ ] The Training tab shows one card per programme; each sport and city count matches the list
- [ ] An edit to all dates reaches every upcoming date and leaves existing bookings untouched
- [ ] Cancelling a date refunds every paid booking and notifies every athlete
- [ ] Booking two dates gives two tickets; on-screen totals equal Razorpay charges
- [ ] A test membership in Razorpay test mode: joins, renews, sends its reminder, applies at checkout, shows in the weekly payout
- [ ] Razorpay confirms subscriptions with a later start date and UPI AutoPay limits
- [ ] A club's weekly payout includes series bookings correctly

V2 adds:

- [ ] Booking a race offers the plan; enrolling needs no invite
- [ ] A booked club session appears on the right day of the plan calendar
- [ ] A coach-entered sim shows on the athlete's progress within a minute

## 17. Risks

| Risk | Likelihood | Impact | What we'll do |
| --- | --- | --- | --- |
| Clubs already sell through their own app or WhatsApp, and won't move | High | High | Start with what they don't have: athletes from our races, and sim days. Free listing for founding clubs. |
| HYROX sees it as competing with HYROX 365 | Medium | High | Position as the booking layer for affiliated clubs; verify via their finder; take it to HYROX with the memo |
| Plans depend on Yoska (content, limits, cost) | High | Medium | Step 0 answers whether we can author HYROX plans ourselves |
| Strava API limit (3,000 calls a day, shared through Yoska) | High | Medium | Already hit by PUMA P3. Don't make Strava required for V1; plan for our own Strava app |
| One active programme per athlete blocks race plan + other programme | Medium | Medium | Step 0; change the constraint if needed |
| Low fill on new programmes looks bad on the page | Medium | Medium | Hide seat counts above 5; feature programmes with bookings |
| Membership renewals fail (UPI mandate limits) | Medium | Medium | Razorpay confirmation before launch; grace period; fix-payment screen |
| The iOS app is still on TestFlight (100-user cap) | High | High for V2 | V1 is on the web. V2's calendar needs the app on the store. |

## 18. What we measure (analytics events)

Same PostHog naming as the event funnel, so the two can be read together.

| Event | When |
| --- | --- |
| `train_offer_viewed` / `train_offer_clicked` | A1 shown / Start my plan tapped |
| `plan_started` | A2 confirmed (race, level, days) |
| `training_tab_viewed`, `programme_card_clicked` | A4 |
| `programme_viewed`, `programme_dates_picked`, `programme_book_clicked` | A5 |
| `series_booking_completed` | Each date paid (with programme and club) |
| `membership_plans_viewed`, `membership_joined`, `membership_renewed`, `membership_failed`, `membership_cancelled` | A9–A11 |
| `club_session_in_plan_booked` | A booking that fills a plan's club day |
| `sim_logged` | A13 (by coach or athlete) |
| `race_week_viewed`, `result_viewed`, `next_race_clicked` | A15–A16 |

## Appendix: what `TRAINING-MAP.md` should contain (step 0 output)

1. **One diagram** of the training stack: app screens → peakst8 backend routes → Yoska calls → database tables.
2. **How an athlete enters a programme today**, step by step (invite code → `UserTrainingProgramme`), and what would change to enrol from a race booking.
3. **A table of every training screen in the app:** what it shows, which route feeds it, whether the data is Yoska or peakst8, and whether it's PUMA-only or hard-coded.
4. **Answers to the five questions** in section 4.
5. **HYROX365 and Sweatpals teardown:** club finder, club page, session booking, membership, each step with a screenshot and what we copy, skip or do better.
6. **Your build plan and estimate** for V1 and V2 against section 7.

## Sources

- Arvind's memo, [HYROX 365 × peakst8 OS](https://claude.ai/artifact/X94okaXab5KP2pjErztato), and the [HYROX India app prototype](https://claude.ai/artifact/JsuvSreB1iYxb4kXRXM2y6), posted 20 Oct 2026
- Shoumik's [tech spec, Event Series](https://claude.ai/artifact/NyYUbp9fRHPM9yWNBe7uzt), and [Training tab prototype](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7), 30 Nov 2026
- The previous version of this note, 18 Nov 2026 (in git history)
- `peakst8-backend` `main`, 1 Dec 2026: training routes and services, `TrainingProgramme`, `UserTrainingProgramme`, `InviteCode`, `Race`, `RaceResult`
- HYROX365 [Training Club affiliation](https://www.hyrox365.com/affiliation/hyrox-training-club) and [Performance Hub](https://www.hyrox365.com/affiliation/hyrox-performance-hub); [Performance Hub 2.0](https://endurance.biz/2026/industry-news/expanded-hyrox-partner-ecosystem-with-performance-hub-2-0-launch/); [Sweatpals × HYROX](https://www.prnewswire.com/news-releases/sweatpals-and-hyrox-join-forces-to-connect-athletes-to-hyrox-training-clubs-from-race-day-to-every-day-302906188.html), 13 Oct 2026
