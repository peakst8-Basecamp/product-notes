# peakst8 Onboarding Clubs

## Objective

Make **peakst8 × HYROX** what Sweatpals × HYROX 365 is in North America, starting in India and then other markets, and own the full market.

**What Sweatpals does with HYROX** (through the HYROX Performance Hub):

- HYROX gyms create, promote and manage local training events, sims and open gym sessions
- Bookings and payments run through Sweatpals
- Athletes find and book them in the HYROX Training Finder
- Gyms get new athletes, revenue, and training on their floor all year, not just on race day

**What we do:**

- Be this for HYROX in India first, then other markets. We already work with HYROX India through Yoska.
- Step one (this note): every HYROX gym in India onboards itself on peakst8, so athletes find gyms, venues and events near them.
- Then: booking and one-time payments for sessions and sims
- Then: a membership layer with recurring payments
- The full pitch: [HYROX 365 × peakst8](https://claude.ai/artifact/X94okaXab5KP2pjErztato)

**Links and owners**

- Prototypes: [Discover (Arvind)](https://claude.ai/artifact/JsuvSreB1iYxb4kXRXM2y6) · [Training tab (Shoumik)](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7)
- Reference: [IRL from Meta](https://irl.meta.com/)
- Design: Hansel · Build: Shoumik · Gym and venue list: Yoska (Megha, Raghav) · Decisions: Arvind
- Go-live: **Mon 7 Dec 2026**

## Scope

- **App or web?** We start with a responsive web app.
- **Do clubs onboard themselves?** Yes, it's self-serve. We help them through onboarding.
- **Can clubs create training plans?** Not in v1. v1 is only visibility for their venues and events. Custom training plans come with Athlete OS (version not decided).

## Athlete jobs

- **Find where to train near me:** "Which HYROX gyms are closest to Indiranagar, open now, what's the drop-in?"
- **Train for the race I entered:** "I've entered IRONMAN 70.3 Goa. Which gyms near me train for it?"
- **Know the race venues:** "Where is HYROX Bengaluru held, and how far is it?"
- **See what's on this week:** "Is there a sim or group session this Saturday?"
- **Train with people I know:** "Where do my friends train? Can I join?"
- **Reach the gym in one tap:** directions, WhatsApp

## Club jobs

- Sign up, or claim their gym if it's already listed
- Add the venue: address, map pin, photos, equipment, hours, contact
- List events: classes, sims, camps
- Say which races they train for
- Edit any of it, any time

## Next steps

1. **Wed 2 Dec · Research:** IRL next to both prototypes. What we copy, keep, drop. Findings in the thread by 6 PM.
2. **Thu–Fri · Design and build**
3. **Sat · Review on staging**
4. **Mon 7 Dec · Go-live**

## Hansel (design)

- [ ] Research with Shoumik: IRL vs both prototypes, one merged flow
- [ ] Athlete: discover page (Nearby, Gyms and Race venues, list and map, filters)
- [ ] Athlete: gym page and venue page, linked to each other
- [ ] Club: onboarding flow (sign up or claim, venue, events)
- [ ] Club: page to edit profile and events
- [ ] Empty states, and gyms not on peakst8 yet
- [ ] Phone first, then desktop
- [ ] Review staging

## Shoumik (build)

- [ ] Research with Hansel
- [ ] Load all gyms and venues from the Yoska sheet
- [ ] Club fields: location, equipment, hours, drop-in, Instagram, WhatsApp, verified HYROX
- [ ] Race venues, and the link between clubs and races
- [ ] APIs: gyms and venues near me, nearest first
- [ ] Club self-serve: sign up, claim, edit profile, add events
- [ ] Athlete pages in the Training / Discover tab
- [ ] Test on a phone in Bengaluru, Mumbai and Delhi
- [ ] Production behind a switch; switch on Mon 7 Dec

## Ready to onboard clubs

- [ ] All 153 HYROX gyms and the IRONMAN venues listed, with location
- [ ] Club sign-up and claim working
- [ ] Clubs can add venue, events and contact
- [ ] Admin can approve clubs
- [ ] Athlete side live: list, map, gym page, venue page
- [ ] A one-page guide for clubs, and one person to help them
- [ ] Tested on a phone in 3 cities
