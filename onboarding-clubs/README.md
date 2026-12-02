# peakst8 Onboarding Clubs

## 1. Objective

Make **peakst8 × HYROX** what Sweatpals × HYROX 365 is in North America: the platform where every HYROX gym runs its training and every athlete finds it. India first, then other markets.

- Full pitch: **[HYROX 365 × peakst8](https://claude.ai/artifact/X94okaXab5KP2pjErztato)**
- Why us: we already work with HYROX India through Yoska

## 2. What Sweatpals does with HYROX

Sweatpals plugs into the HYROX Performance Hub (announced 13 Oct 2026):

- HYROX gyms create, promote and manage local training events, sims and open gym sessions
- Bookings and payments run through Sweatpals
- Athletes find and book them in the HYROX Training Finder
- Gyms get new athletes, revenue, and training on their floor all year, not just on race day

## 3. Our path

1. **Now: onboard clubs.** Every HYROX gym in India lists itself on peakst8. Athletes find gyms, venues and events near them.
2. **Next: booking and payments.** Athletes book and pay for sessions and sims (one-time payments).
3. **Then: memberships.** Gyms sell memberships on peakst8 (recurring payments).
4. **Then: other markets.**

This note covers step 1.

## 4. What we build now

- **App or web?** A responsive web app.
- **Training plans?** Not in v1. Custom training plans come with Athlete OS (version not decided).
- **Friends and social?** Not in v1. The social layer comes in v2.
- **Do clubs onboard themselves?** Yes, and this has to be built. There's no self-serve flow today.

![Club onboarding: today vs new](club-onboarding.svg)

**Today:** we call the club, send questions on WhatsApp, type the answers into the backend, ask them to sign up, make them admin, then tell them to log in. Six steps, all through us.

**New:**

1. We send a link and an invite code. The code keeps it curated, so not just anyone can create a club.
2. The club enters the code and answers a few questions: name, venue and address, the events and types of events they'll host, contact.
3. Their club page is created and they're its admin. They land in the app.
4. They enrich the page.

## 5. Athlete jobs

- **Find where to train near me:** "Which HYROX gyms are closest to Indiranagar?" Works for everyone, with or without a race.
- **Get ready for a race I've entered, or want to enter:** "I'm doing IRONMAN 70.3 Goa. Where can I get ready near me?" A short wizard in the profile asks which races they've entered or plan to (ticket sync comes later). If we know, Discover is personalised.
- **Know the race venues:** "Where is HYROX Bengaluru held, and how far is it?"
- **See what's on this week:** "Is there a sim or group session this Saturday?"
- **Meet people training for the same race:** train at a centre or at events with others signed up for it. For athletes who don't have friends there yet and want to meet someone new.
- **Reach the gym in one tap:** directions, WhatsApp

## 6. Club jobs

- **Onboard themselves** with the invite code, start to finish, without a call
- **Enrich their club page:** cover image, profile picture, about the gym, how to reach them, upcoming events
- **See their members:** everyone who has joined the club

Venue, address and event types are collected at onboarding and kept in the backend. Not now: equipment, hours, map pin, which races they train for.

## 7. Plan

- **Owners:** Design: Hansel · Build: Shoumik · Gym and venue list: Yoska (Megha, Raghav) · Decisions: Arvind
- **Start from:** [Discover prototype (Arvind)](https://claude.ai/artifact/JsuvSreB1iYxb4kXRXM2y6) and [Training tab prototype (Shoumik)](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7)
- **Reference:** [IRL from Meta](https://irl.meta.com/)

1. **Wed 2 Dec · Research:** IRL next to both prototypes. What we copy, keep, drop. Findings in the thread by 6 PM.
2. **Thu–Fri · Design and build**
3. **Sat · Review on staging**
4. **Mon 7 Dec · Go-live**

## 8. Hansel (design)

- [ ] Research with Shoumik: IRL vs both prototypes, one merged flow
- [ ] Athlete: discover page (Nearby, Gyms and Race venues, list and map, filters)
- [ ] Athlete: gym page and venue page
- [ ] Athlete: profile wizard for races entered or planned
- [ ] Club: invite-code onboarding (code, questions, page created)
- [ ] Club: edit club page (cover, profile picture, about, contact, events) and members list
- [ ] Empty states, and gyms not on peakst8 yet
- [ ] Phone first, then desktop
- [ ] Review staging

## 9. Shoumik (build)

- [ ] Research with Hansel
- [ ] Load all gyms and venues from the Yoska sheet
- [ ] Invite codes: create, send, check
- [ ] Onboarding questions that create the club page and make the club admin, automatically
- [ ] Club page editing (cover, profile picture, about, contact, events) and members list
- [ ] Profile: races entered or planned
- [ ] APIs: gyms and venues near me, nearest first; personalised when we know their races
- [ ] Athlete pages in the Training / Discover tab
- [ ] Test on a phone in Bengaluru, Mumbai and Delhi
- [ ] Production behind a switch; switch on Mon 7 Dec

## 10. Ready to onboard clubs

- [ ] All 153 HYROX gyms and the IRONMAN venues listed, with location
- [ ] Invite codes ready to send
- [ ] A club can onboard with a code and get its page, with no call
- [ ] A club can enrich its page and see its members
- [ ] We can see every new club as it joins
- [ ] Athlete side live: list, map, gym page, venue page
- [ ] A one-page guide for clubs, and one person to help them
- [ ] Tested on a phone in 3 cities
