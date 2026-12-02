# peakst8 Onboarding Clubs

**Get race ready:** an athlete finds HYROX gyms and IRONMAN race venues near them, and sees how the two connect.

[Screens](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/) · Build: Shoumik · Design: Hansel · Decisions: Arvind · Live: **Tue 8 Dec 2026**

## Why

India has 153 HYROX-affiliated gyms in about 40 cities ([HYROX club finder](https://hyrox.co.in/find-a-hyrox-training-club/)). After entering a HYROX or IRONMAN race, an athlete asks "where near me can I train for this?" Today the answer is spread across the finder, Google Maps and Instagram. If peakst8 answers it, every gym has a reason to join us.

## The screen

Two tabs, **Gyms** and **Race venues**, with filters for HYROX and IRONMAN.

- **Gyms:** nearest first, with distance, HYROX badge, equipment, open now, drop-in price, Directions and Contact
- **Race venues:** HYROX and IRONMAN venues; races the athlete has entered come first
- **The connection:** a gym shows the races it trains for, and a venue shows the gyms near you that train for it. Tap either to jump across.
- Map shows both: gyms in white, venues in blue
- Location off: pick a city
- Gyms not on peakst8 yet still show, from finder data. HYROX gyms link to HYROX venues by default.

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

1. Go through IRL's screens and list what we copy, what we change and what we skip.
2. Use the [HYROX club finder](https://hyrox.co.in/find-a-hyrox-training-club/) as an athlete. Note what's missing.
3. Put all 153 gyms in one sheet: name, address, latitude and longitude, Instagram or phone, finder link. Add a second tab of HYROX and IRONMAN venues in India.
4. Ask 5 HYROX athletes how they chose where to train.
5. Call 3 gym owners: happy to be listed? Drop-in price?

Post findings in the thread by 6 PM. If they change the screen, update this note first.

## Hansel

- [ ] Wed: research with Shoumik, starting from IRL
- [ ] Thu 1 PM: Gyms and Race venues tabs, map, cards, filters, city picker
- [ ] Thu 6 PM: venue page and gym page (on peakst8, not yet), with the links between them
- [ ] Sat: review staging

## Shoumik

- [ ] Wed: research with Hansel
- [ ] Thu: load gyms as clubs with a `Location`; add `isVerifiedHtc`, `equipment`, `dropInPrice`, `instagram`, `whatsapp`, `hyroxFinderUrl`
- [ ] Thu: venues as `Race` records with a `Location` (HYROX and TRIATHLON types); a `ClubRace` table links a gym to the races it trains for (HYROX gyms get HYROX races by default)
- [ ] Thu: `GET /near-me/gyms?lat=&lng=&city=&sport=` and `GET /near-me/venues?...`, nearest first, each item with its linked races or gyms
- [ ] Fri: "Near me" tab in `components/events/DiscoverNav.tsx`: Gyms and Race venues tabs, map, filters, gym page, venue page
- [ ] Sat: test on a phone in Bengaluru, Mumbai and Delhi
- [ ] Mon: production with the tab hidden behind a switch
- [ ] Tue: switch it on

## Decisions (Arvind, Wed)

- List all 153 gyms before they join? **Proposed: yes**, tagged "Not on peakst8 yet"
- Affiliated gyms only for now? **Proposed: yes**
- Who sets a gym's IRONMAN link? **Proposed:** the gym owner on joining; we seed it for the first ones

## After this

Booking sessions and sims, then Join community, then memberships, then training plans.
