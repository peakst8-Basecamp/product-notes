# peakst8 Onboarding Clubs

**One screen first: find HYROX-affiliated gyms and training venues near me.**

An athlete who has entered a HYROX race (booked on hyrox.com, not on peakst8) opens peakst8 and sees the affiliated gyms and venues closest to them, so they know where to train. Everything else (booking, sims, memberships, plans) comes after this screen works.

[Screens*](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/) · [Shoumik's first prototype](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7) · Status: In design · Owner: Shoumik (build), Hansel (design), Arvind (decisions) · Live before **Tue 8 Dec 2026**

## 1. Why this screen

- India has **153 HYROX Training Clubs in about 40 cities** ([HYROX India club finder](https://hyrox.co.in/find-a-hyrox-training-club/), read 16 Oct 2026).
- An athlete who has just entered a race asks one question first: **"Where near me can I train for this?"**
- Today the answer is scattered: the HYROX finder, Google Maps, Instagram, WhatsApp groups. None of it tells you the distance, what the gym has, or when you can walk in.
- If peakst8 answers that question well, every HTC has a reason to be on peakst8, and onboarding them becomes easy.

## 2. The screen: "Train near me"

**Who:** an athlete getting ready for HYROX (Ironman venues come later).
**Where:** a tab on the events page, next to Experiences and Packages. It works on a phone browser.

### What it must show

1. **Your location**, from the phone's location, or a city picker if they say no
2. **A list of affiliated gyms and venues, nearest first.** Each card shows:
   - name and area
   - **distance** ("2.4 km")
   - **HYROX Training Club** badge if it's on the official finder
   - what it has: sleds, SkiErg, rower, wall balls
   - what you can do there: classes, open gym, sims
   - drop-in price, if known
   - **Directions** (opens Google Maps)
   - **Contact** (Instagram or WhatsApp)
3. **A map** with a pin for each card, with list and map switchable
4. **Filters:** affiliated only, has sims, open gym, under 5 km
5. **Tap a card →** the gym page: photos, address, timings, equipment, contact, and "Join community" once the gym is on peakst8

### States

| State | What it shows |
| --- | --- |
| Location allowed | Gyms nearest first, with distance |
| Location denied | City picker, then gyms in that city |
| Nothing within 10 km | "Nearest to you", with distance, even if far |
| Gym not on peakst8 yet | Still listed from the finder data, with Directions and Contact; tag "Not on peakst8 yet" |
| Gym on peakst8 | Tag "On peakst8"; its sessions show on its page |
| Loading | Skeleton cards |

### Done when

An athlete in Indiranagar, Bengaluru opens the tab on their phone. Within 5 seconds they see the affiliated gyms nearest to them, with distances. They can open directions to one in a tap. Every one of the 153 HTCs appears for someone near it.

## 3. Research before designing or building (Wed 2 Dec, one day)

Don't design or build from guesses. Spend one day on these and post what you find in the thread by 6 PM.

| # | What to do | Who | What to post |
| --- | --- | --- | --- |
| 1 | **Use the HYROX club finder as an athlete** ([India](https://hyrox.co.in/find-a-hyrox-training-club/) and [global](https://hyrox.com/find-a-hyrox-partner-gym/)). Search near you. Note what's on each listing and what's missing. | Shoumik, Hansel | Screenshots and a list of gaps |
| 2 | **Look at three "near me" products:** Google Maps "gyms near me", ClassPass, and Strava clubs (or Sweatpals). Note card fields, list vs map, filters and empty states. | Hansel | One screenshot each, plus "copy / skip" |
| 3 | **Collect the data.** Put all 153 Indian HTCs in one sheet: name, city, area, address, Google place, latitude and longitude, phone or Instagram, finder link. Mark what's missing. | Shoumik | The sheet link and the gaps count |
| 4 | **Ask 5 HYROX athletes** from our community: how did you find where to train? What did you need to know before walking in? | Shoumik | Five answers, one line each |
| 5 | **Call 3 HTC owners:** do you want to be listed? What should athletes see first? Do you take drop-ins, at what price? | Shoumik | Three answers |
| 6 | **Write it up:** the card fields we'll show, list or map first, and the data gaps. | Shoumik | One short post; Arvind replies the same day |

**Rule:** if the research changes the screen, change this note first, then design.

## 4. Designer checklist (Hansel)

- [ ] **Wed 2:** research steps 1–2; post screenshots and copy/skip
- [ ] **Thu 3, by 1 PM:** "Train near me" list, map, gym card and filters, mobile first
- [ ] **Thu 3, by 6 PM:** the gym page and every state in the table above, with real copy (no lorem ipsum)
- [ ] Use the peakst8 design system; new pieces are the gym card, distance tag, affiliated badge and map pin
- [ ] Hand over frames to Shoumik as each one is done
- [ ] **Sat 5:** review what's built on staging; post fixes, one per line

## 5. Developer checklist (Shoumik)

- [ ] **Wed 2:** research steps 1, 3, 4, 5, 6; the 153-HTC sheet is the most important output
- [ ] **Thu 3 · data:**
  - Load all 153 HTCs as clubs, each with a `Location` (latitude, longitude, city, address)
  - Add club fields: `isVerifiedHtc`, `hyroxFinderUrl`, `equipment`, `offers`, `dropInPrice`, `instagram`, `whatsapp`, `isOnPeakst8`
  - Use the existing Google place lookup that `Location.placeId` already relies on for coordinates
- [ ] **Thu 3 · API:** `GET /near-me/gyms?lat=&lng=&city=&filters=` returns gyms nearest first, with distance. With only a few hundred gyms, calculating distance in code is fine.
- [ ] **Fri 4 · screen:**
  - a third tab in `components/events/DiscoverNav.tsx`, with the value in `enums/` and the call in `requests/`
  - list, map, filters, gym page
  - Directions opens a Google Maps link
  - location permission, with the city picker if it's denied
- [ ] **Sat 5:** test on a real phone in three cities (Bengaluru, Mumbai, Delhi); fix Hansel's list
- [ ] **Mon 7:** production behind a switch that keeps the tab hidden; check it with the switch on for your account
- [ ] **Tue 8:** switch it on

Every step: `bun run check` passes, it works on staging, and a screenshot goes in the thread.

## 6. Decisions for Arvind (by Wed 2 Dec)

| Question | Proposed |
| --- | --- |
| Do we list all 153 HTCs before they join peakst8? | Yes, from public finder details, tagged "Not on peakst8 yet". Remove any gym that asks. |
| Do we show gyms that aren't HYROX-affiliated but have the equipment? | Not on 8 Dec. Affiliated only, then add others once verified. |
| Ironman (tri clubs, pools, open water) on 8 Dec? | No. HYROX first. |

## 7. What comes after this screen

In order, once "Train near me" is live and used:

1. **Gym sessions and sims on peakst8:** weekly classes and sim days, bookable and paid
2. **Join community:** free follow of a gym
3. **Start line:** the athlete adds their race, and the screen sorts by what helps before race day
4. **Memberships:** monthly plans with UPI AutoPay
5. **Training plans:** built back from race day (from January)

The full design for these (journey, screens, rules, build guide) is in this note's [git history](https://github.com/peakst8-Basecamp/product-notes/commits/main/onboarding-clubs/README.md) and on the [screens page](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/). Bring each back into this note when it's next.

## Sources

- HYROX India [club finder](https://hyrox.co.in/find-a-hyrox-training-club/); HYROX365 [Training Club affiliation](https://www.hyrox365.com/affiliation/hyrox-training-club)
- Arvind's memo, [HYROX 365 × peakst8 OS](https://claude.ai/artifact/X94okaXab5KP2pjErztato)
- Shoumik's [Training tab prototype](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7), 30 Nov 2026
- `peakst8-backend` and `peakst8-frontend` `main`, 1 Dec 2026 (`Club`, `Location`, `DiscoverNav`)
