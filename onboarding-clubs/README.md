# peakst8 Club Onboarding

## 1. Objective

HYROX built two separate partnerships: **Sweatpals** for find, book and pay, and **Strava** for community and tracking. **peakst8 builds both, together, in one platform**, for every hybrid sport. India first, then other markets.

- Full pitch: **[HYROX 365 × peakst8](https://claude.ai/artifact/X94okaXab5KP2pjErztato)**
- Why us: we already work with HYROX India through Yoska

## 2. Two partnerships, one gap

| | Sweatpals × HYROX | Strava × HYROX |
|---|---|---|
| **The piece** | Find and book training | Community and tracking |
| **For gyms** | Create, promote and manage events, sims and open gym; bookings and payments | A Strava Club for the gym |
| **For athletes** | Find and book in the HYROX Training Finder | Log training, join challenges; hybrid racing is now a sport type on Strava |
| **Missing** | Community, tracking | Booking, payments, venues |

Strava × HYROX: [press release](https://press.strava.com/articles/strava-partners-with-hyrox-as-global-community-platform-launches-hybrid-racing-as-newest-sport-type) · [our notes on the deal](https://mattermost.ps8.in/peakst8/pl/rqy3wq3shp88xyu1onjuzz6hxe) (team login needed)

**Where we do better:**

- **Both pieces in one place:** find, book and pay, plus community, tracking and leaderboards
- **Every hybrid sport,** not one brand
- **Every kind of host:** gyms, clubs and third spaces, not only affiliated gyms
- **Built for India first,** with local payments and the HYROX India relationship

## 3. Phases

### Phase 1 · Get places and clubs onboarded (this note)

Make the platform ready for clubs and physical locations run by affiliates to onboard: gyms, swimming pools, tracks. For example, a HYROX training centre or an IRONMAN swimming pool.

**Why they join: more eyes on what they run.** We organise the races and events (the IPs) athletes are training for, and we promote what each centre runs to those athletes. It's the Sweatpals pitch:

- Gyms create, promote and manage their training events, sims and open gym sessions
- Athletes discover them
- Gyms attract new people and bring training onto their floor all year, not just on race day

**Who takes the pitch out:** Mahiyar and Shoumik, with Raghav and Megha (Yoska).

### Phase 2 · Hook and engage them

Once athletes, communities, clubs and venues are on the platform, what keeps them coming back? This is the Strava piece. Benchmarks: ROXFIT and Strava.

- Questions to answer: what brings an athlete back every week? What brings a gym back to post its next event?
- To be defined after Phase 1 is live

### Later

- Booking and payments, then memberships (recurring payments)
- Other markets

## 4. What we build now

- **App or web?** A responsive web app.
- **Training plans?** Not in v1. Custom training plans come with Athlete OS (version not decided).
- **Friends and social?** Not in v1. The social layer comes in v2.
- **Who onboards?** Anyone who wants to host on peakst8, through **one onboarding flow**:
  - **Gym, pool or track:** a physical place where people train
  - **Club or community:** a group that hosts events, with or without a space of its own
  - **Third space:** a place that hosts other people's events, like a café, park, hall or rooftop
- **Do they onboard themselves?** Yes, and this has to be built. There's no self-serve flow today.

![Onboarding: today vs new](club-onboarding.svg)

**Today:** we call them, send questions on WhatsApp, type the answers into the backend, ask them to sign up, make them admin, then tell them to log in. Six steps, all through us.

**New:**

1. We send a link and an invite code. The code keeps it curated, so not just anyone can sign up.
2. They enter the code, pick what they are, and answer the questions for that type (below).
3. Their page is created and they're its admin. They land in the app.
4. They enrich the page.

### The onboarding form

**Step 1 · Everyone**

- Invite code
- Name
- What are you? Gym, pool or track · Club or community · Third space
- City
- Contact: name, WhatsApp number, email, Instagram
- Logo or profile picture

**Step 2 · Only the questions for their type**

- **Gym, pool or track** (physical venue)
  - Address and map pin
  - Kind: gym, CrossFit box, studio, swimming pool, track, other
  - HYROX affiliated? Yes or no
  - Open to hosting other clubs' events? Yes or no
- **Club or community**
  - Sport: running, HYROX, cycling, triathlon, swimming, other
  - Where you usually meet: pick a venue already on peakst8, or add an address
  - Rough number of members
- **Third space** (physical venue)
  - Address and map pin
  - Kind: café, park, hall, rooftop, other
  - How many people it can hold
  - What events it can host: workouts, runs, talks, socials

**Step 3 · Everyone**

- Events you'll host: classes, sims, open gym, runs, socials, other
- How often: weekly, monthly, one-off

**Then:** a gym page, club page or venue page is created. Gyms and third spaces show on the map; clubs show through their events and where they meet.

## 5. Athlete jobs

- **Find where to train near me:** "Which HYROX gyms are closest to Indiranagar?" Works for everyone, with or without a race.
- **Get ready for a race I've entered, or want to enter:** "I'm doing IRONMAN 70.3 Goa. Where can I get ready near me?" A short wizard in the profile asks which races they've entered or plan to (ticket sync comes later). If we know, Discover is personalised.
- **Know the race venues:** "Where is HYROX Bengaluru held, and how far is it?"
- **See what's on this week:** "Is there a sim or group session this Saturday?"
- **Meet people training for the same race:** train at a centre or at events with others signed up for it. For athletes who don't have friends there yet and want to meet someone new.
- **Reach the gym in one tap:** directions, WhatsApp

## 6. Partner jobs

For gyms, clubs and third spaces alike:

- **Onboard themselves** with the invite code, start to finish, without a call
- **Enrich their page:** cover image, profile picture, about, how to reach them, upcoming events
- **See their members:** everyone who has joined

Not now: equipment, opening hours, which races they train for.

## 7. Plan

**Who does what**

- **Hansel (design):** design the discover page, gym and venue pages, the profile wizard and the onboarding flow (section 8)
- **Shoumik (build):** build it (section 9), and join the pitch with Mahiyar
- **Mahiyar (outreach):** pitch gyms, pools, tracks and clubs; send invite codes; track who has joined
- **Mahiyar and Shoumik:** build the list of clubs and communities to go after beyond the HYROX training centres and IRONMAN clubs
- **Raghav and Megha (Yoska):** collate the list of HYROX gyms and venues; open doors with HYROX training centres; join the pitch

Scope is decided together, as a team.

**Inputs**

- **Start from:** [Discover prototype (Arvind)](https://claude.ai/artifact/JsuvSreB1iYxb4kXRXM2y6) and [Training tab prototype (Shoumik)](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7)
- **Reference:** [IRL from Meta](https://irl.meta.com/)

**Dates**

1. **Wed 2 Dec · Research:** IRL next to both prototypes. What we copy, keep, drop. Findings in the thread by 6 PM.
2. **Thu–Fri · Design and build**
3. **Sat · Review on staging**
4. **Mon 7 Dec · Go-live**

## 8. Hansel (design)

- [ ] Research with Shoumik: IRL vs both prototypes, one merged flow
- [ ] Athlete: discover page (Nearby, Gyms and Race venues, list and map, filters)
- [ ] Athlete: gym page and venue page
- [ ] Athlete: profile wizard for races entered or planned
- [ ] Partners: one onboarding flow (code, pick type, questions for that type, page created)
- [ ] Partners: gym, club and venue pages, and editing them (cover, profile picture, about, contact, events) with the members list
- [ ] Empty states, and gyms not on peakst8 yet
- [ ] Phone first, then desktop
- [ ] Review staging

## 9. Shoumik (build)

- [ ] Research with Hansel
- [ ] Load all gyms and venues from the Yoska sheet
- [ ] Invite codes: create, send, check
- [ ] One onboarding form with a type (gym, club, third space) and the questions for each type
- [ ] On finish: create the gym, club or venue page and make them admin, automatically
- [ ] Page editing (cover, profile picture, about, contact, events) and members list
- [ ] Profile: races entered or planned
- [ ] APIs: gyms and venues near me, nearest first; personalised when we know their races
- [ ] Athlete pages in the Training / Discover tab
- [ ] Test on a phone in Bengaluru, Mumbai and Delhi
- [ ] Production behind a switch; switch on Mon 7 Dec

## 10. Ready to onboard partners

- [ ] All 153 HYROX gyms and the IRONMAN venues listed, with location
- [ ] Invite codes ready to send
- [ ] Pitch and invite list ready (Mahiyar, Raghav, Megha)
- [ ] List of clubs and communities beyond HYROX gyms and IRONMAN clubs (Mahiyar, Shoumik)
- [ ] A gym, club or third space can onboard with a code and get its page, with no call
- [ ] They can enrich their page and see their members
- [ ] We can see every new partner as it joins
- [ ] Athlete side live: list, map, gym page, venue page
- [ ] A one-page guide for partners, and one person to help them
- [ ] Tested on a phone in 3 cities
