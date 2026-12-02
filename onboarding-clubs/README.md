# peakst8 Onboarding Clubs

**Get race ready:** an athlete finds HYROX gyms and IRONMAN race venues near them, and sees how the two connect.

Start from: [Discover prototype (Arvind)](https://claude.ai/artifact/JsuvSreB1iYxb4kXRXM2y6) and [Training tab prototype (Shoumik)](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7) · [Tweak screens](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/) · Build: Shoumik · Design: Hansel · Decisions: Arvind · Live: **Tue 8 Dec 2026**

## Why

India has 153 HYROX-affiliated gyms in about 40 cities ([HYROX club finder](https://hyrox.co.in/find-a-hyrox-training-club/)). After entering a HYROX or IRONMAN race, an athlete asks "where near me can I train for this?" Today the answer is spread across the finder, Google Maps and Instagram. If peakst8 answers it, every gym has a reason to join us.

## The screen

We don't start over. Shoumik's **Training tab** ("Train between races") already has weekly programmes, a club map grouped by city, training plans (coming soon) and Strava. Keep it, and make these changes:

| Today | Change to |
|---|---|
| City dropdown | "Nearby · Indiranagar" from location; pick a city if location is off |
| Map with pins grouped by city | Nearest-first list with distance, plus a map toggle |
| Clubs only | Two tabs: **Gyms** (all 153 HYROX gyms) and **Race venues** (HYROX and IRONMAN) |
| Club row: name and city | Compact row: photo, name, "open now · distance · drop-in", friends who train there |
| No link to races | **For your race** section at the top: the race you entered, and the gyms near you that train for it. Gym pages show "Trains for"; venue pages show nearby gyms |
| Weekly programmes as big cards | Keep, with a week strip of dates for sessions and sims |
| Training plans, Strava | Keep as they are, lower down |

Gyms not on peakst8 yet still show, from finder data. HYROX gyms link to HYROX venues by default.

**Done when:** an athlete in Indiranagar who has entered IRONMAN 70.3 Goa opens the venue and sees the nearest gyms that train for it, in under 5 seconds.

## Research first (Wed 2 Dec)

Hansel and Shoumik do this together.

**Main reference: [IRL from Meta](https://irl.meta.com/)** ("things to do, in real life"). It's the closest match to this screen. Patterns to borrow:

- "Nearby · city" at the top, tap to change
- Category chips with counts, e.g. "Food & drink (225)". Ours: HYROX (153), IRONMAN
- Compact rows: thumbnail, name, then "when · how many interested · distance", then friends going
- Sections: "Recommended for you", "Popular with your friends". Ours: "For your race", "Where your friends train"
- A week strip of dates for what's on (sims, group sessions)
- Bottom tabs: Calendar, Map, Explore, Search

1. Put both prototypes next to IRL. For each screen: what we copy from IRL, what we keep from each prototype, what we drop. Output: one merged flow.
2. Use the [HYROX club finder](https://hyrox.co.in/find-a-hyrox-training-club/) as an athlete. Note what's missing.
3. Put all 153 gyms in one sheet: name, address, latitude and longitude, Instagram or phone, finder link. Add a second tab of HYROX and IRONMAN venues in India.
4. Ask 5 HYROX athletes how they chose where to train.
5. Call 3 gym owners: happy to be listed? Drop-in price?

Post findings in the thread by 6 PM. If they change the screen, update this note first.

## Hansel

- [ ] Wed: research with Shoumik, starting from IRL
- [ ] Thu 1 PM: the changes above, made in the Training tab prototype (phone first)
- [ ] Thu 6 PM: venue page and gym page (on peakst8, not yet), with the links between them
- [ ] Sat: review staging

## Shoumik

- [ ] Wed: research with Hansel
- [ ] Thu: load gyms as clubs with a `Location`; add `isVerifiedHtc`, `equipment`, `dropInPrice`, `instagram`, `whatsapp`, `hyroxFinderUrl`
- [ ] Thu: venues as `Race` records with a `Location` (HYROX and TRIATHLON types); a `ClubRace` table links a gym to the races it trains for (HYROX gyms get HYROX races by default)
- [ ] Thu: `GET /near-me/gyms?lat=&lng=&city=&sport=` and `GET /near-me/venues?...`, nearest first, each item with its linked races or gyms
- [ ] Fri: build the changes into the existing Training tab: Gyms and Race venues, For your race, map, gym page, venue page
- [ ] Sat: test on a phone in Bengaluru, Mumbai and Delhi
- [ ] Mon: production with the tab hidden behind a switch
- [ ] Tue: switch it on

## Decisions (Arvind, Wed)

- List all 153 gyms before they join? **Proposed: yes**, tagged "Not on peakst8 yet"
- Affiliated gyms only for now? **Proposed: yes**
- Shoumik is on leave 8–10 Dec. Switch on Mon 7 Dec, or who switches it on Tue? **Proposed:** Mon 7 Dec
- Who sets a gym's IRONMAN link? **Proposed:** the gym owner on joining; we seed it for the first ones

## After this

Booking sessions and sims, then Join community, then memberships, then training plans.
