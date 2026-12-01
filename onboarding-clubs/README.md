# peakst8 Onboarding Clubs

**A peakst8 product feature.** Get ready for your start line. An athlete who has entered a HYROX or Ironman race (booked on the race's own site, not on peakst8) tells peakst8 which race and when. peakst8 then shows them everywhere to get ready for it: the **places and communities** to train with near them, the **sims and events** to test themselves before race day, and (in V2) a **training plan** built back from race day. Clubs (HYROX Training Clubs, tri, swim, cycling and run clubs) list their weekly sessions, sims, events and memberships on peakst8; athletes find them, join, book and pay.

[Product note](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/) · [**Every screen***](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/) · [Prototype: Training tab](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7) · [Tech spec (Shoumik)](https://claude.ai/artifact/NyYUbp9fRHPM9yWNBe7uzt) · [Memo (Arvind)](https://claude.ai/artifact/X94okaXab5KP2pjErztato) · Status: In design · Owner: Shoumik · updated 1 Dec 2026

## In one minute

- **What this is not.** peakst8 does not sell the race entry. Athletes book HYROX and Ironman on those races' own sites. Everything here happens **after the athlete has a race**, or while they're deciding on one.
- **The gap.** HYROX and Ironman sell race day. The 8 to 20+ weeks of getting ready have no home in India. There are 153 HYROX gyms in about 40 cities ([HYROX India club finder](https://hyrox.co.in/find-a-hyrox-training-club/), read 16 Oct 2026), plus tri, swim, cycling and run clubs, open-water spots and sim days. An athlete can't see them in one place, by city, for their race, and can't book them.
- **The product.** The athlete adds a **start line** (race, date, division). peakst8 shows three things for it:
  1. **Places and communities** near them: clubs, venues, communities to join.
  2. **Sims and events** before race day: HYROX sims, open-water swims, brick sessions, group rides and runs, race-prep workshops.
  3. **Training plans** built back from race day. Released in **V2**.
- **The benchmark.** HYROX 365 gives clubs a listing, programming and a brand ([section 3](#3-benchmark-hyrox-365-training-club-affiliation)). It doesn't sell sessions or sims, doesn't organise discovery around the athlete's race, and doesn't bring results back to the club. That's the part we build.
- **The deadline.** App ready to onboard every HTC by 24 Dec 2026; founding gyms live in December; the full journey before HYROX Bengaluru in May 2027 (memo roadmap).

## 1. What's wrong with the current note and prototype

Read this before anything else, so we don't repeat it.

| What we have | What's missing |
| --- | --- |
| Note of 18 Nov: recurring sessions + memberships, 60–65 hours | No athlete journey. A club session is treated as an isolated booking, not a step towards a start line. The dates (19 Nov–2 Dec) have passed with nothing shipped. |
| Prototype: Training tab, desktop, phone and empty state | Only one discovery list, with placeholder names. Nothing after "View experience": no programme page, no sims or events, no booking, no membership, no club page, no admin. It doesn't ask which race the athlete is getting ready for, so it can't show what matters for that race. |
| Tech spec: Event Series | Sound for recurring sessions. Silent on one-off sims and events, communities, start lines and training plans. |
| Training programmes live in the app ([Multi-Organisation Onboarding](../multi-organisation-onboarding/)) | Not connected to clubs or races. Nobody has mapped what it can already do (step 0 below). |

## 2. The full picture: from "I've entered a race" to the finish line

Every stage, who does what, and whether it exists today. This is the spine; every screen hangs off one of these rows.

| # | Stage | When | The athlete | The club | peakst8 | Today |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | **Enters a race** | Any time | Books HYROX or Ironman **on the race's own site** | – | Nothing. We don't sell the entry. | Off-platform |
| 1 | **Adds a start line** | Right after, or while deciding | Picks the race, date and division on peakst8, or "no race yet, just exploring" | – | Saves the start line; counts the weeks to race day | Not built. `Race` exists (types include HYROX and TRIATHLON). |
| 2 | **Discovers where to get ready** | Week 1 | Sees **places and communities**, **sims and events**, and **plans** (V2) for that race, in their city | Is listed, with programmes, sims and events | Filters everything by sport, city and dates before the race | Not built. Prototype has a programme list only. |
| 3 | **Joins a community or club** | Week 1–2 | Joins a community for free, books a first session, or buys a membership | Welcomes new members | Free join, booking, memberships | Booking live. Communities, programmes, memberships not built. |
| 4 | **Trains** | Weeks 1 to N | Books weekly sessions; in V2 follows a plan with club sessions in the same calendar | Runs sessions, checks people in | My sessions; in V2, one calendar | Workouts, calendar, Strava live in the programme app (invite only). Club sessions not in it. |
| 5 | **Tests themselves** | Every 3–4 weeks | Books a **sim** (HYROX) or a **race-prep event** (Ironman: open-water swim, brick, time trial); logs results | Hosts sims and events, records results | Compares each sim with the last | Events bookable today; sim results not stored. |
| 6 | **Race week** | Race − 7 days | Tapers; gets race-week info; books travel and stay | Send-off session | Race-week checklist; [Passport](../passport/) for travel | Passport live, not linked |
| 7 | **Races** | Race day | Races; adds the result | Cheers its members | Shows the verified result on the profile and the club page | `RaceResult` live: self-reported with a certificate, reviewed by an admin |
| 8 | **After the race** | Race + 1 to 14 days | Result card, recovery week, **next start line** | Keeps the member | Suggests the next race; membership carries on | Not built |

**The loop:** stage 8 goes back to stage 1. An athlete who races twice a year and stays in a community between races is the business.

## 3. Benchmark: HYROX 365 Training Club affiliation

What HYROX gives a club that affiliates, and what peakst8 should give on top. Sources: [HYROX365 affiliation](https://www.hyrox365.com/affiliation/hyrox-training-club), [Performance Hub](https://www.hyrox365.com/affiliation/hyrox-performance-hub), [Performance Hub 2.0 launch](https://endurance.biz/2026/industry-news/expanded-hyrox-partner-ecosystem-with-performance-hub-2-0-launch/), [Sweatpals × HYROX](https://www.prnewswire.com/news-releases/sweatpals-and-hyrox-join-forces-to-connect-athletes-to-hyrox-training-clubs-from-race-day-to-every-day-302906188.html).

| What a club needs | HYROX 365 gives | peakst8 gives | Note |
| --- | --- | --- | --- |
| **Be found** | Listing on the official Training Club Finder | Listed under **Places and communities** for every athlete getting ready for a HYROX race in that city | Discovery is organised around the athlete's start line, not the gym |
| **Fill sims and events** | Sim formats in the programming | **Sims and events** as bookable dates, shown to athletes with a race coming up | Nobody lists sims in India in one place |
| **Programming** | Performance Hub: year-round programming, a workout builder with 600+ workouts, unlimited coach seats | V2: race-dated plans that send athletes to club sessions and sims | We don't compete on the workout library; we schedule around the race |
| **Brand** | The TRAINING CLUB title and HYROX imagery | A "HYROX Training Club" badge on verified clubs | We verify against the finder; we don't grant the title |
| **Coach education** | HYROX365 Academy | Nothing | Not ours |
| **Sell sessions and memberships** | Integrations with gym software (Wodify, PushPress); in the US, Sweatpals as the booking platform | Bookings, memberships with UPI AutoPay, tickets, check-in, weekly payouts in INR | **Our wedge in India.** Sweatpals plays this role in the US. |
| **Keep members between races** | – | Free community join, results on the club page, next start line | The loop in section 2 |
| **Cost to the club** | A yearly or monthly affiliation fee (one third-party guide says €90 a month in the EU; **unverified**, pricing varies by region) | **Decision needed**: free listing plus a booking fee, or a monthly fee | See decisions |

**Benchmark rule for every screen:** a club owner who already pays HYROX should see peakst8 as the thing that fills their sessions and sims and keeps their members, not as another listing.

The same logic covers Ironman: Ironman sells the race; tri, swim and cycling clubs, open-water spots and brick sessions are scattered. We list them for athletes with an Ironman start line.

## 4. Step 0: reverse engineer what we already have (`/reverse-engineer-anything`)

Before writing new code, map the training stack we already run. Part of the journey is already half there.

What we know so far (read from `peakst8-backend`, `main`, 1 Dec 2026):

- `Race` exists with a type (`HYROX`, `TRIATHLON`, `MARATHON`, `HALF_MARATHON`, `TEN_K`, `FIVE_K`, `TRAIL`, `ULTRA`), date and city. **A start line can point at a `Race`.**
- `RaceResult` exists: self-reported finish with a certificate, `PENDING` until an admin verifies it. Stage 7 is mostly there.
- A `TrainingProgramme` is tied to **one event category** (`categoryId` is unique), not to a `Race`, and has start and end dates.
- An athlete can have **only one active programme** (`UserTrainingProgramme`, unique on `userId` while active).
- Athletes join today **only by invite code** (`InviteCode`).
- Plans, workouts, coaches, chat, challenges and weekly progress come from **Yoska** (`training.service.ts`). peakst8 doesn't author plans itself.
- Routes in `src/routes/training.routes.ts`: workouts, sync, missing activity, weekly progress, challenges, leaderboard, coach, Strava, Ultrahuman, program, broadcast.

Checklist (Shoumik):

- [ ] Run `/reverse-engineer-anything` on the training stack:
  - `peakst8-backend`: `training.routes.ts`, `training.service.ts`, `activeTrainingProgramme.service.ts`, `trainingChallenge.service.ts`, `trainingCrew.service.ts`
  - the training, race and race-result models in `prisma/schema.prisma`
  - the training tab in the app (`peakst8-mobile`)
- [ ] Write `onboarding-clubs/code/TRAINING-MAP.md`: how an athlete enters a programme, where every screen's data comes from, what is Yoska, what is peakst8, what is PUMA-only or hard-coded
- [ ] Answer in the map:
  - Can a start line be stored against `Race` today, or what's missing (division, goal time)?
  - For V2: can a training programme be offered from a start line (a `Race`) instead of a ticket category, with no invite code?
  - Can an athlete be in a club programme and, later, on a race plan at once?
  - Can a booked club session appear in the plan calendar?
  - Can we create a HYROX plan without Yoska?
  - Where would sim results and station times live?
- [ ] Run `/reverse-engineer-anything` on the public flows of HYROX365 (club finder, club page) and Sweatpals (club page, community, session booking, membership). Note what a club and an athlete see, step by step.
- [ ] Post the map and the benchmark notes in the Mattermost thread, with your build plan and estimate

## 5. What we build

Every item has a wireframe with what it must show, its states, what it reuses and when it's done: **[every screen*](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/)** (IDs in [section 9](#9-screens)). **V1** is what we need to onboard every HTC in December. **V2** adds training plans and the race-week loop.

### V1: get ready for your start line

**Start line (A1, new):**

- [ ] Pick a sport (HYROX, Ironman), then the race from the peakst8 race calendar (`Race`), then the division; or "No race yet, just exploring"
- [ ] Shows weeks to race day; can be changed or removed; an athlete can have more than one
- [ ] Never asks for or sells a race entry; links to the race's own site if they haven't entered

**Get ready hub (A2, fixes the Training tab):**

- [ ] Header: the start line with a countdown, or "Pick your start line" if none
- [ ] Three sections, in this order:
  1. **Places and communities** near you
  2. **Sims and events** before your race
  3. **Training plans**: "Coming soon", with a waitlist button (V2)
- [ ] City chips only for cities with something live; remember the last pick
- [ ] Remove the India map, coach plans and Daily/Monthly labels from the old prototype

**Sims and events (A3, new):**

- [ ] Every one-off date that helps someone get ready: HYROX sims and half sims, open-water swims, brick sessions, group rides, long runs, race-prep workshops
- [ ] Filtered to the athlete's sport and city, and to dates **before their race**; "Recommended for you" for sims 3–6 weeks out
- [ ] Each card: type, club, venue, date and time, price, seats left

**Places and communities (A4, new):**

- [ ] Clubs, gyms and venues by city, for the athlete's sport: HYROX Training Clubs; tri, swim, cycling and run clubs; open-water spots and tracks
- [ ] List and a simple map of pins in the city; filter by area and by what they offer (classes, sims, open gym, community runs)
- [ ] Each card: name, area, verified badge, what it runs, next session, member count, from-price, "Join community"

**Programme page (A5, new):** weekly sessions

- [ ] Hero: name, club, venue with a map link, sport, level, schedule in words
- [ ] Date picker for the next 8 or 12 weeks, showing seats left; full and cancelled dates dimmed
- [ ] Price per session; member price beside it; membership box
- [ ] What to expect, what to bring, coach, photos, FAQs, cancellation policy, waiver
- [ ] Sticky bar: dates picked, total, Book. Each date goes through today's checkout.

**Sim or event page (A6, reuses the event page):**

- [ ] For a sim: format (full or half), divisions, weights, wave times, what you get (results sheet, judges)
- [ ] For an Ironman event: distance, water or route, safety (lifeguards, support), level needed
- [ ] "N weeks before your race" when the athlete has a start line

**Booking (A7, reuses checkout)** and **My sessions (A8, new):**

- [ ] One booking and one payment per date; honest copy for several dates
- [ ] My sessions: upcoming dates grouped by week, QR, cancel, add to calendar

**Club and community page (A9, new):**

- [ ] About, venues, everything it runs (programmes, sims, events), verified badge, coaches, results
- [ ] **Join community** (free): the athlete follows the club and gets its new sessions and events; the club sees its members
- [ ] Membership plans if the club sells them

**Memberships (A10–A12)** (code in [`memberships/code`](../memberships/code/), not merged):

- [ ] Plans page; join with UPI AutoPay (first charge date and reminder promise); My plans (next charge, sessions used, cancel, fix a failed payment)
- [ ] The plan applies at checkout; if it doesn't, the athlete sees why

**Club admin (C1–C9) and peakst8 pipeline (P1):**

- [ ] Club setup: sports, venues, payout and GST, HYROX finder link
- [ ] Create a weekly programme with "Repeats weekly" and a preview of dates; saving twice creates no duplicates
- [ ] Create a sim or event (one date): type, format, divisions, capacity, price
- [ ] Manage dates: bookings, edit all upcoming dates, cancel one date (automatic refund and notice)
- [ ] Membership plans and holders; community members
- [ ] Check-in and sim results; weekly view
- [ ] Pipeline of all clubs from shortlisted to live

### V2: training plans and the race loop

- [ ] **Training plans (A13).** From the start line: pick level and days a week; the calendar is built back from race day. Enrolling needs no invite code.
- [ ] **One calendar (A14).** Plan workouts and booked club sessions and sims in one list, with weeks to race day.
- [ ] **Sim results (A15) and progress (A16).** Log run splits and station times; compare sims.
- [ ] **Race week (A17).** Taper, checklist, Passport link for travel and stay.
- [ ] **Result and next start line (A18).** Verified result, share card, recovery week, next race.

**Later:** coach-written plans, monthly schedules, series coupons, programme reports, marathon and trail start lines.

## 6. Decisions needed

| # | Question | Owner | Proposed |
| --- | --- | --- | --- |
| 1 | Weekly only for now, with several weekdays? | Arvind, Shoumik | Yes |
| 2 | Book how far ahead: 8 or 12 weeks? | Arvind, Shoumik | 8 |
| 3 | Registration closes at session start or a fixed time before? | Shoumik with clubs | 2 hours before |
| 4 | ERP: one project per date or per programme? | Finance | Per programme |
| 5 | Which two clubs pilot memberships, at what prices? | Shoumik | Open |
| 6 | When a club cancels a date: full refund, automatically? | Arvind, Shoumik | Yes |
| 7 | Can an athlete be in a club programme and on a race plan at once (V2)? | Shoumik, from step 0 | Must be yes |
| 8 | Who writes the plans: Yoska templates, a partner coach, or the club? | Arvind | Open |
| 9 | What clubs pay: free listing plus a booking fee, or a monthly fee? | Arvind | Free listing plus a booking fee for founding clubs |
| 10 | Start line races: only races in our calendar, or free text too? | Arvind, Shoumik | Our calendar; the athlete can ask us to add a race |
| 11 | Ironman in V1 discovery, or HYROX only? | Arvind | Both in discovery; the onboarding push in December is HTCs |
| 12 | Is "Join community" free and open, or approved by the club? | Arvind | Free and open; the club can remove someone |

## 7. Plan and checklist: Shoumik and Hansel

Reset 1 Dec 2026. **Shoumik** (full-stack) and **Hansel** (design) follow this week by week. Tick boxes here on GitHub as you go.

| When | What ships | Gate |
| --- | --- | --- |
| 1–5 Dec | Step 0: training map, teardown, decisions 1–12, components, estimate | Posted in the thread |
| 8–12 Dec | Club setup, programmes and sims; start line; Get ready hub; places and communities; sims and events; programme page | Staging demo, Fri 12 Dec |
| 15–19 Dec | Club and community page, memberships, booking flows, weekly view, club kit | All go-live gates pass on staging |
| 22–24 Dec | Production, three pilot clubs, HTC list imported | **Ready to onboard all HTCs**, 24 Dec |
| January | National rollout by city; V2 training plans and one calendar | 50 athletes with a start line start a plan |
| Before May 2027 | Sim results, race week, results, next start line | Full journey live for HYROX Bengaluru |

**Goal:** by **24 Dec 2026** the peakst8 web app is ready for us to onboard every HYROX Training Club (HTC) in India: about 153 gyms in about 40 cities. A club can set itself up, list weekly sessions, sims and events, sell memberships and get paid. Athletes can add a start line, discover places, communities, sims and events, join, book and pay.

**Ready to onboard all HTCs means:**

1. A club can go from signed up to live **without an engineer** (C1–C4).
2. Athletes can add a start line and discover places, communities, sims and events for it (A1–A4).
3. Athletes can join a community, book dates and pay (A5–A9).
4. Clubs can sell monthly plans (A10–A12, C7).
5. Every go-live gate in [section 16](#16-go-live-gates) passes.
6. Three pilot clubs have been live for a week with paid bookings.

Read first: this note and [every screen](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/). Screen IDs below refer to that page.

**V1 is web only.** The iOS app is still on TestFlight, so training plans and the race loop (A13–A18) come from January (V2).

### Who does what

| | Shoumik (full-stack) | Hansel (design) | Arvind |
| --- | --- | --- | --- |
| Owns | Backend, web, staging tests, go-live, club setup | Every V1 screen in the peakst8 design system, the club kit | Decisions, pilot clubs, sign-off |
| Hands over | Working staging links to Hansel for review | Figma frames to Shoumik, **before** he builds each screen's frontend | Answers within 24 hours |

**How we work:** post progress in the thread every day. Tick boxes here on GitHub as you go. Anything blocked for more than a day goes to Arvind with a "Shout:".

### Week 1 · 1–5 Dec · Understand and decide

#### Shoumik

- [ ] Read the note and every screen end to end
- [ ] Run `/reverse-engineer-anything` on the training stack and write `onboarding-clubs/code/TRAINING-MAP.md` (contents: [appendix](#appendix-what-training-mapmd-should-contain-step-0-output))
- [ ] Teardown of HYROX365 and Sweatpals public flows: screenshots plus "copy / skip / do better"
- [ ] Read the membership code in [`memberships/code`](../memberships/code/); list what's needed to merge it
- [ ] Re-check the Event Series tech spec against [section 12](#12-rules); add one-off sims and events
- [ ] Check the `Race` calendar: which HYROX and Ironman races in India and abroad are in it; list the ones missing
- [ ] Write the V1 build plan with an estimate per screen; flag anything that won't fit by 24 Dec
- [ ] Ask Razorpay to confirm subscriptions with a later start date and UPI AutoPay limits
- [ ] Submit WhatsApp templates: session reminder, date cancelled, membership charge reminder, renewal failed
- [ ] **Fri 5 Dec:** post the map, the teardown, the plan and the estimate in the thread

#### Hansel

- [ ] Read the note and every screen end to end
- [ ] Review Shoumik's Training tab prototype against A2 (Get ready hub); list what changes
- [ ] List which components exist in the peakst8 design system (event page, ticket, checkout, host panel) and which are new:
  - start line picker and countdown
  - place card
  - sim or event card
  - programme card
  - date picker
  - plan card
  - admin repeat setup
  - date preview grid
- [ ] Design the new components first, so both of you work from them
- [ ] **Fri 5 Dec:** post the component list and the first new components

#### Arvind

- [ ] Answer decisions 1–12 ([section 6](#6-decisions-needed)) by Wed 3 Dec
- [ ] Pick the three pilot clubs (two HTCs, one run or tri club) and the two membership-pilot clubs with prices
- [ ] Confirm the founding-club deal

### Week 2 · 8–12 Dec · Clubs list; athletes discover

#### Hansel: design first, in this order

- [ ] **Mon 8 Dec:** C1 Club setup, C2 Create a programme, C3 Preview dates, C4 Create a sim or event
- [ ] **Tue 9 Dec:** A1 Start line, A2 Get ready hub, A3 Sims and events, A4 Places and communities
- [ ] **Thu 11 Dec:** A5 Programme page, A6 Sim or event page, C5 Manage, C6 Cancel a date
- [ ] Each frame: mobile web first, then desktop; empty, loading and error states; copy written out (no lorem ipsum)
- [ ] Hand each frame to Shoumik as soon as it's done; don't batch them

#### Shoumik: backend first, then screens as designs land

- [ ] Start line: athlete, race, division, goal time; add, change, remove
- [ ] `EventSeries`: weekly rule, shared details, every date in IST up to the end date; no duplicates on a second save
- [ ] One-off sims and events: type (sim, half sim, open-water swim, brick, ride, run, workshop), sport, format and divisions
- [ ] Discovery queries:
  - places by city and sport
  - sims and events by sport, city and before the race date
  - one card per programme
- [ ] Club: sports, venues, verified HYROX Training Club flag
- [ ] Edit all upcoming dates; cancel one date with automatic refund and notice
- [ ] Build C1–C4, then A1–A4, then A5, A6, C5, C6, from Hansel's frames
- [ ] **Fri 12 Dec:** demo on staging:
  1. a club lists a programme and a sim
  2. an athlete adds HYROX Bengaluru as a start line, finds the club and the sim, and books two dates
  3. the club cancels one date and the refund goes out

### Week 3 · 15–19 Dec · Communities, memberships, polish

#### Hansel

- [ ] **Mon 15 Dec:** A9 Club and community page, A10 Membership plans, A11 Join a plan, A12 My plans, C7 Plans and holders
- [ ] **Wed 17 Dec:** A7 Booking, A8 My sessions, C9 Weekly view, P1 Club pipeline
- [ ] Design review of everything built in week 2 on staging; post fixes one per line, with screenshots
- [ ] **The club kit:**
  - a one-page "peakst8 for HYROX Training Clubs" pitch
  - a setup guide with screenshots of C1–C4
  - programme and sim cover templates
  - the verified club badge

#### Shoumik

- [ ] Join community (free): follow, leave, member list for the club, new sessions and events sent to members
- [ ] Merge the membership code; Razorpay test mode on staging: join, renew, reminder, failed renewal, grace period, cancel
- [ ] Build A7–A12, C7, C9, P1
- [ ] Weekly payout includes programme, sim, event and membership income correctly
- [ ] Analytics events from [section 18](#18-what-we-measure-analytics-events)
- [ ] Fix Hansel's design review list
- [ ] **Fri 19 Dec:** every go-live gate in [section 16](#16-go-live-gates) passes on staging; post the results

### Week 4 · 22–24 Dec · Pilot and ready

#### Shoumik

- [ ] Ship to production
- [ ] Onboard the three pilot clubs on a call each, using only C1–C4 (note where they got stuck)
- [ ] First paid bookings, first community members and first plan members for the pilot clubs
- [ ] Bulk-import the HTC list (153 gyms: name, city, contact, finder link) into P1 as "shortlisted"
- [ ] Fix whatever got in the pilot clubs' way

#### Hansel

- [ ] Sit in on one pilot onboarding call; fix confusing screens
- [ ] Finalise the club kit with real screenshots from production

#### Arvind

- [ ] **Wed 24 Dec: sign-off**, ready to onboard all HTCs

### Ready-to-onboard sign-off

- [ ] A new club goes live through C1–C4 alone, in under 30 minutes, with no engineer
- [ ] An athlete adds a HYROX start line and finds every live club, sim and event for it in their city
- [ ] Every go-live gate passes in production
- [ ] Three pilot clubs live, with paid bookings, community members, and one with plan members
- [ ] The club kit is ready: pitch, setup guide, cover templates, badge
- [ ] All 153 HTCs are in the pipeline (P1) with an owner and a next step
- [ ] Support path agreed: where clubs ask for help, and who answers within 24 hours

### Then: national rollout (January)

- Onboard HTCs by city: Delhi NCR (38), Mumbai (25), Bengaluru (18), then the rest
- Add tri, swim and cycling clubs and open-water spots for Ironman start lines
- Weekly target and review in the thread: clubs called, set up, live, bookings
- V2 build starts: training plans (A13), one calendar (A14), sim results (A15–A16), race week and result (A17–A18)

## 8. How we'll know it worked

| Metric | Target | Source |
| --- | --- | --- |
| Clubs live (programme, sim or event) | 10 by 31 Dec 2026 | Admin |
| Athletes with a start line | **Assumption:** 500 by end of January | Start lines |
| Start-line athletes who join a community or book within 14 days | **Assumption:** 40% | Start lines vs joins and bookings |
| Paid session, sim and event bookings a week | **Assumption:** 100 by end of January | Registrations |
| Sims booked per HYROX start line before race day | **Assumption:** 1.5 | Registrations |
| Members on a monthly plan | **Assumption:** 50 by end of January | Memberships |
| **Guardrail:** event checkout completion | No drop | PostHog |

## Detail for the build

Everything below is for Shoumik and Hansel: screens, sports, rules, the backend mapping, notifications, the club playbook, go-live gates, risks and analytics.

## 9. Screens

Wireframes for all of these, with must-show, states, reuse and done criteria: **[every screen*](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/)**. Low-fi on purpose: they fix content and order; Hansel rebuilds them in the peakst8 design system.

| ID | Screen | Stage | Who | Status |
| --- | --- | --- | --- | --- |
| A1 | Add your start line | 1 | Athlete | New, V1 |
| A2 | Get ready hub (Training tab) | 2 | Athlete | Fix, V1 |
| A3 | Sims and events | 2, 5 | Athlete | New, V1 |
| A4 | Places and communities | 2 | Athlete | New, V1 |
| A5 | Programme page (weekly sessions) | 3 | Athlete | New, V1 |
| A6 | Sim or event page | 3, 5 | Athlete | Reuse event page, V1 |
| A7 | Booking: review and pay | 3 | Athlete | Reuse checkout, V1 |
| A8 | My sessions | 4 | Athlete | New, V1 |
| A9 | Club and community page | 3 | Athlete | New, V1 |
| A10 | Membership plans | 3 | Athlete | New, V1 |
| A11 | Join a plan (UPI AutoPay) | 3 | Athlete | New, V1 |
| A12 | My plans | 4 | Athlete | New, V1 |
| A13 | Pick a training plan | 2 | Athlete | V2 |
| A14 | Training calendar | 4 | Athlete | V2 |
| A15 | Sim day: log a result | 5 | Athlete, coach | V2 |
| A16 | Progress: sim vs sim | 5 | Athlete | V2 |
| A17 | Race week | 6 | Athlete | V2 |
| A18 | Result and next start line | 7–8 | Athlete | V2 (result reuses `RaceResult`) |
| C1 | Club setup | 3 | Club | New, V1 |
| C2 | Create a programme | 3 | Club | New, V1 |
| C3 | Preview dates before saving | 3 | Club | New, V1 |
| C4 | Create a sim or event | 5 | Club | New, V1 |
| C5 | Manage a programme | 4 | Club | New, V1 |
| C6 | Cancel a date | 4 | Club | New, V1 |
| C7 | Membership plans and holders | 3 | Club | New, V1 |
| C8 | Check-in and sim results | 5 | Coach | Check-in reused; sim results V2 |
| C9 | Weekly view | 4 | Club, Shoumik | New, V1 |
| P1 | Club pipeline and go-live | 3 | peakst8 (Shoumik) | New, V1 |

## 10. Who it's for

| | Who | What they're trying to do | What they need from us |
| --- | --- | --- | --- |
| **Primary** | **First-time HYROX racer** who has just entered | Finish without getting hurt or embarrassed | A club to learn the stations, a sim before race day, people to train with |
| **Primary** | **Returning racer chasing a time** (Open, Pro, Doubles) | Beat their last time | Sims to measure progress, a club with sleds and SkiErgs |
| **Primary** | **Ironman or 70.3 athlete** | Get the swim, bike and run in; find open water and group rides | Tri, swim and cycling clubs, open-water swims, brick sessions near them |
| **Primary** | **HYROX Training Club owner** | Fill classes and sim days, keep members between races | Athletes with a race coming up, bookings, memberships, payouts |
| **Secondary** | **Tri, swim, cycling and run clubs** | Fill sessions and events | The same tools as HTCs |
| **Secondary** | **Coach** | Run the session, record sims | Check-in and quick sim entry on a phone |
| **Not for (yet)** | Selling race entries; coaches selling their own plans; gyms outside India | – | Not planned |

## 11. Sports and formats

**HYROX** (the same for every race): 8 × 1 km run, each followed by one station in this order: SkiErg 1,000 m · sled push 50 m · sled pull 50 m · burpee broad jumps 80 m · row 1,000 m · farmers carry 200 m · sandbag lunges 100 m · wall balls 100 reps. Divisions: Open, Pro, Doubles, Relay. Sims and result logging use this order.

**Ironman:** full distance 3.8 km swim · 180.2 km bike · 42.2 km run. Ironman 70.3: 1.9 km swim · 90 km bike · 21.1 km run. Race-prep events: open-water swims, brick sessions (bike then run), long group rides, long runs, transition workshops.

**What we show for each start line:**

| Start line | Places and communities | Sims and events |
| --- | --- | --- |
| HYROX | HYROX Training Clubs, strength gyms with sleds and SkiErgs, run clubs | Full and half sims, station clinics, compromised-running sessions |
| Ironman, 70.3 | Tri clubs, swim clubs and pools, cycling clubs, run clubs, open-water spots | Open-water swims, brick sessions, group rides, long runs, transition workshops |

**V2 training plans (proposed; the plan author confirms, decision 8).** Built **back from race day**, so the athlete always sees weeks to go.

| HYROX plan | Base | Build | HYROX-specific | Taper | Race week | Sims in weeks |
| --- | --- | --- | --- | --- | --- | --- |
| 16 weeks | 1–4 | 5–9 | 10–13 | 14–15 | 16 | 4, 8, 12 |
| 12 weeks | 1–3 | 4–7 | 8–10 | 11 | 12 | 4, 8 (half sim), 10 |
| 8 weeks | – | 1–3 | 4–6 | 7 | 8 | 3, 6 (half sim) |

- **A HYROX week (4 days):** an easy run, an interval or compromised run, a strength and station session, and **one club session** (class or sim).
- **Ironman plans** are longer (usually 16–24 weeks) and are scoped after HYROX.
- **Sims are bookable club dates**, so plans send athletes to clubs every 3–4 weeks.

## 12. Rules

| Area | Rule |
| --- | --- |
| **Race entry** | peakst8 never sells HYROX or Ironman entries. The start line links to the race's own site. |
| **Start line** | Picked from the peakst8 race calendar (`Race`) with a division; not verified; the athlete can change or remove it and have more than one. "No race yet" shows discovery for their city and sport, without a countdown. |
| **Discovery** | Places: by sport and city, verified HTCs first, then by distance. Sims and events: by sport and city, dated before the race, nearest date first. |
| **Dates** | All schedules in IST. A weekly rule creates every date up to the end date (bookable window: decision 2). Saving twice never creates duplicates. |
| **Seats** | Each date has its own seats. A seat is held while the athlete pays, then released. |
| **Booking several dates** | One booking and one payment per date, through today's checkout, until combined checkout exists. The UI says so. |
| **Registration close** | Decision 3. Until decided: closes at session start. |
| **Edits** | "Edit all upcoming dates" changes future dates only. Existing bookings keep their price; athletes are told about time or venue changes. |
| **Club cancels a date** | Full automatic refund to every paid booking; member sessions go back to the plan; email and push to each athlete (decision 6). |
| **Athlete cancels** | The club's cancellation policy, shown before paying. Default: free up to 12 hours before; no refund after. |
| **Community** | Joining is free and open (decision 12). Members get the club's new sessions and events. The club sees and can remove members. |
| **Memberships** | The plan applies at checkout when the session is covered and sessions are left. If not, the athlete sees why. Reminder 3 days before every charge. A failed renewal gets a 3-day grace period, then member price stops. |
| **Verification** | The "HYROX Training Club" badge only after peakst8 checks the club on the official finder. |
| **Results** | Self-reported with a certificate, shown to others only after an admin verifies it (as `RaceResult` works today). |
| **Payouts and GST** | Same as events today: weekly payout per club; GST at the club's rate. ERP project per programme (decision 4). |

## 13. How it maps to the backend (proposed, confirm in step 0)

| Thing | Today | Proposed |
| --- | --- | --- |
| Start line | `Race` (type, date, city) | New: athlete, race, division, goal time, created and removed dates |
| Session date | An `Event` of type `TRAINING` with ticket categories | Unchanged: each date stays an event |
| Programme | – | `EventSeries` (Shoumik's tech spec): weekly rule, shared details, the dates it created |
| Sim or event | An `Event` | Add: kind (sim, half sim, open-water swim, brick, ride, run, workshop), sport, format, divisions |
| Club | `Club`, hosts, payouts | Add: sports, venues, verified HYROX Training Club flag |
| Community | – | New: athlete follows a club (free), with joined date; separate from paid membership |
| Membership | `memberships/code` (not merged) | Merge as written; the plan applies per booking |
| Training plan (V2) | `TrainingProgramme` tied to one ticket category, joined by invite code; content from Yoska | Offer a programme from a start line (a `Race`), with no invite code |
| Athlete in a plan (V2) | `UserTrainingProgramme`, one active per athlete | Decide in step 0 |
| Sim result (V2) | – | New: athlete, sim date, division, run splits, station times, total, entered by |
| Race result | `RaceResult` (self-reported, admin-verified) | Show on A18 and the club page |

## 14. Notifications along the journey

| When | Message | Channel |
| --- | --- | --- |
| Start line added | "N weeks to go. Here's where to get ready in [city]" | Email + push |
| Joined a community | The club's next sessions and events | Email |
| Club adds a sim or event before your race | What, when, book | Push (community members and matching start lines) |
| 24 hours before a booked date | Time, venue, what to bring, QR | Push + email (WhatsApp once templates are approved) |
| Club cancels a date | Reason, refund, next date | Push + email |
| 6 and 3 weeks before the race, no sim booked | Sims near you | Push |
| 3 days before a membership charge | Amount and date, how to cancel | Email (+ WhatsApp) |
| Renewal failed | Fix the payment | Push + email |
| 7 days before the race (V2) | Race-week checklist, Passport link | Push + email |
| Race day + 2 (V2) | Add your result; pick your next start line | Push + email |

## 15. Onboarding a club (playbook)

A club counts as **onboarded** when it has at least one weekly programme, sim or event live and its first paid bookings on peakst8.

1. **Shortlist.** 10 founding HYROX gyms (Delhi NCR, Mumbai and Bengaluru have the most) and two run or tri clubs for the membership pilot.
2. **Call.** Shoumik walks the owner through how athletes with a race coming up find them, the programme and sim pages, payouts and memberships. Share this note's [screens](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/).
3. **Set up (C1–C4).** Profile, sports, venues, payout and GST, HYROX finder link, the first weekly programme, and the next sim.
4. **First bookings.** The club shares its club page with its members ("join our community on peakst8"); peakst8 lists it for every matching start line.
5. **Membership.** Pilot clubs set up plans once memberships are live.
6. **Weekly check-in (C9).** Shoumik reviews bookings, community members, plan members and payout with each club, and fixes what got in the way.

**Founding-club deal (decision 9, proposed):** free listing, booking fee only, featured to athletes with a matching start line.

## 16. Go-live gates

V1 doesn't go live for a club until all of these pass on staging:

- [ ] An athlete adds a start line and sees only places, sims and events for that sport and city, and only dates before the race
- [ ] A weekly rule creates the right dates in IST; saving twice creates no duplicates
- [ ] A sim or event is created in one step and shows in Sims and events
- [ ] An edit to all dates reaches every upcoming date and leaves existing bookings untouched
- [ ] Cancelling a date refunds every paid booking and notifies every athlete
- [ ] Booking two dates gives two tickets; on-screen totals equal Razorpay charges
- [ ] Joining a community is free; the club sees the member; the member hears about new sessions and events
- [ ] A test membership in Razorpay test mode: joins, renews, sends its reminder, applies at checkout, shows in the weekly payout
- [ ] Razorpay confirms subscriptions with a later start date and UPI AutoPay limits
- [ ] A club's weekly payout includes programme, sim, event and membership income correctly

V2 adds:

- [ ] A start line offers a training plan; enrolling needs no invite
- [ ] A booked club session or sim appears on the right day of the plan calendar
- [ ] A coach-entered sim shows on the athlete's progress within a minute

## 17. Risks

| Risk | Likelihood | Impact | What we'll do |
| --- | --- | --- | --- |
| Athletes don't add a start line | Medium | High | Ask on first open of the Training tab; let them skip ("just exploring") and still see their city |
| A race isn't in our calendar | High | Medium | Shoumik audits the `Race` calendar in week 1; "ask us to add it" button |
| Clubs already sell through their own app or WhatsApp, and won't move | High | High | Start with what they don't have: athletes with a race coming up, and sim days. Free listing for founding clubs. |
| HYROX sees it as competing with HYROX 365 | Medium | High | Position as the booking layer for affiliated clubs; verify via their finder; take it to HYROX with the memo |
| Too few clubs per city at launch looks empty | High | Medium | Launch city by city; show only cities with something live; the empty state points to the nearest city |
| Plans depend on Yoska (content, limits, cost) | High | Medium for V2 | Step 0 answers whether we can author HYROX plans ourselves |
| Strava API limit (3,000 calls a day, shared through Yoska) | High | Medium | Already hit by PUMA P3. Don't make Strava required for V1 |
| Membership renewals fail (UPI mandate limits) | Medium | Medium | Razorpay confirmation before launch; grace period; fix-payment screen |
| The iOS app is still on TestFlight (100-user cap) | High | High for V2 | V1 is on the web. V2's calendar needs the app on the store. |

## 18. What we measure (analytics events)

Same PostHog naming as the event funnel, so the two can be read together.

| Event | When |
| --- | --- |
| `start_line_added`, `start_line_removed`, `start_line_skipped` | A1 (race, sport, division, weeks to race) |
| `get_ready_viewed` | A2 (with or without a start line) |
| `sims_events_viewed`, `sim_event_card_clicked` | A3 |
| `places_viewed`, `place_card_clicked`, `places_map_opened` | A4 |
| `programme_viewed`, `programme_dates_picked`, `programme_book_clicked` | A5 |
| `sim_event_viewed`, `sim_event_book_clicked` | A6 |
| `booking_completed` | Each date paid (programme, sim or event; club; weeks to race) |
| `community_joined`, `community_left` | A9 |
| `membership_plans_viewed`, `membership_joined`, `membership_renewed`, `membership_failed`, `membership_cancelled` | A10–A12 |
| `plans_waitlist_joined` | A2, plans section (until V2) |
| `plan_started`, `sim_logged`, `race_week_viewed`, `result_added`, `next_start_line_added` | V2 |

## Appendix: what `TRAINING-MAP.md` should contain (step 0 output)

1. **One diagram** of the training stack: app screens → peakst8 backend routes → Yoska calls → database tables.
2. **How an athlete enters a programme today**, step by step (invite code → `UserTrainingProgramme`), and what would change to offer one from a start line.
3. **A table of every training screen in the app:** what it shows, which route feeds it, whether the data is Yoska or peakst8, and whether it's PUMA-only or hard-coded.
4. **The race calendar:** which HYROX and Ironman races are in `Race`, which are missing.
5. **Answers to the questions** in section 4.
6. **HYROX365 and Sweatpals teardown:** club finder, club page, community, session booking, membership, each step with a screenshot and what we copy, skip or do better.
7. **Your build plan and estimate** for V1 and V2 against section 7.

## Sources

- Arvind's memo, [HYROX 365 × peakst8 OS](https://claude.ai/artifact/X94okaXab5KP2pjErztato), and the [HYROX India app prototype](https://claude.ai/artifact/JsuvSreB1iYxb4kXRXM2y6), posted 20 Oct 2026
- Shoumik's [tech spec, Event Series](https://claude.ai/artifact/NyYUbp9fRHPM9yWNBe7uzt), and [Training tab prototype](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7), 30 Nov 2026
- The previous version of this note, 18 Nov 2026 (in git history)
- `peakst8-backend` `main`, 1 Dec 2026: training routes and services, `TrainingProgramme`, `UserTrainingProgramme`, `InviteCode`, `Race` (with `RACE_TYPE`), `RaceResult`
- HYROX365 [Training Club affiliation](https://www.hyrox365.com/affiliation/hyrox-training-club) and [Performance Hub](https://www.hyrox365.com/affiliation/hyrox-performance-hub); [Performance Hub 2.0](https://endurance.biz/2026/industry-news/expanded-hyrox-partner-ecosystem-with-performance-hub-2-0-launch/); [Sweatpals × HYROX](https://www.prnewswire.com/news-releases/sweatpals-and-hyrox-join-forces-to-connect-athletes-to-hyrox-training-clubs-from-race-day-to-every-day-302906188.html), 13 Oct 2026
