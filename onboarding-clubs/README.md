# peakst8 Onboarding Clubs

**Train near me:** an athlete who has entered HYROX finds the affiliated gyms closest to them.

[Screens](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/) · Build: Shoumik · Design: Hansel · Decisions: Arvind · Live: **Tue 8 Dec 2026**

## Why

India has 153 HYROX-affiliated gyms in about 40 cities ([HYROX club finder](https://hyrox.co.in/find-a-hyrox-training-club/)). After entering a race, an athlete asks "where near me can I train?" Today the answer is spread across the finder, Google Maps and Instagram. If peakst8 answers it, every gym has a reason to join us.

## The screen

- Gyms nearest first, with distance
- HYROX Training Club badge, equipment, open now, drop-in price
- Directions (Google Maps) and Contact (WhatsApp or Instagram)
- List and map; filters: affiliated, has sims, open gym, under 5 km
- Location off: pick a city
- Tap a gym: gym page. Gyms not on peakst8 yet still show, from finder data.

**Done when:** an athlete in Indiranagar sees the nearest gyms with distances in under 5 seconds and opens directions in one tap.

## Research first (Wed 2 Dec)

Hansel and Shoumik do this together.

1. Use the [HYROX club finder](https://hyrox.co.in/find-a-hyrox-training-club/) as an athlete. Note what's missing.
2. Look at Google Maps, ClassPass and Strava clubs: card fields, list vs map, filters.
3. Put all 153 gyms in one sheet: name, address, latitude and longitude, Instagram or phone, finder link.
4. Ask 5 HYROX athletes how they chose where to train.
5. Call 3 gym owners: happy to be listed? Drop-in price?

Post findings in the thread by 6 PM. If they change the screen, update this note first.

## Hansel

- [ ] Wed: research with Shoumik
- [ ] Thu 1 PM: list, map, card, filters, city picker
- [ ] Thu 6 PM: gym page, both versions (on peakst8, not yet)
- [ ] Sat: review staging

## Shoumik

- [ ] Wed: research with Hansel
- [ ] Thu: load gyms as clubs with a `Location`; add `isVerifiedHtc`, `equipment`, `dropInPrice`, `instagram`, `whatsapp`, `hyroxFinderUrl`
- [ ] Thu: `GET /near-me/gyms?lat=&lng=&city=` returns gyms nearest first, with distance
- [ ] Fri: "Near me" tab in `components/events/DiscoverNav.tsx`, the list, map, filters and gym page
- [ ] Sat: test on a phone in Bengaluru, Mumbai and Delhi
- [ ] Mon: production with the tab hidden behind a switch
- [ ] Tue: switch it on

## Decisions (Arvind, Wed)

- List all 153 gyms before they join? **Proposed: yes**, tagged "Not on peakst8 yet"
- Affiliated gyms only for now? **Proposed: yes**

## After this

Booking sessions and sims, then Join community, then memberships, then training plans.
