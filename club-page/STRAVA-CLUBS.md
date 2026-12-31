# Strava and the club page: how we beat it

**Status:** Idea, separate from the [club page note](https://peakst8-basecamp.github.io/product-notes/club-page/) · **Updated:** 31 Dec 2026

Clubs already send people to their Strava club. Stride has it as the first link in its bio (7,796 members on Strava). For Brews & Shoes in Ahmedabad it's the only link (4,216 members). What can we give a club and its runners that Strava doesn't?

![Stride Run Club: Strava is the first link in the bio](img/bio-stride.png)

![Brews & Shoes: Strava is the only link](img/bio-brews.png)

## The gap

Open either club on Strava without an account and the next event, the leaders and the leaderboard are all hidden behind a sign-up. **A new runner can't find out when Sunday's run is.** Our page can show it to everyone, then send them to Strava for the rest.

## How we beat it

We opened the [Brews & Shoes club on Strava](https://www.strava.com/clubs/brewsandshoes) on 31 Dec, the way a new runner would from Instagram.

| | On Strava's club page | On ours |
| --- | --- | --- |
| **When is the next run?** | Hidden until you sign up | First thing you see, with place and time |
| **Can I join?** | "Join Club" asks for an account | "I'm in": name and WhatsApp, done |
| **Who's going?** | A member count | How many are in for Sunday |
| **Can I pay or buy a membership?** | We saw no way to | Yes |
| **What do I get for being a member?** | Leaderboard, once logged in | Perks, run count, photos, results |
| **Does it look like the club?** | A cover photo on Strava's page | The club's own colours and style |
| **What does the club get?** | Members | Names, numbers, bookings, income |

**Where Strava is better:** it has 250 million people by its own count, and members' runs show up without anyone doing anything. We don't try to replace the training feed. **Strava is where members log the run. peakst8 is where they find it, book it, and get rewarded for turning up.**

### Why a runner comes back

- **Your run count.** Checked in at the start, so it counts turning up, not speed. Badges at 5, 25 and 100 runs
- **Perks that open up as you run.** For example, a free coffee at 5 runs, partner discounts at 10, early access to race slots at 25
- **Your bib and photos** after each run, ready to share
- **Your club on your profile,** next to the races you've done
- **A club leaderboard for showing up,** so a beginner can top it

### Why a club switches

- **They know who came,** and who has stopped coming
- **They earn:** paid runs, memberships, partner offers
- **They can show brands real numbers:** people who came, codes used
- **New runners find them** in Discover, next to the races people train for

### What it takes

- **We have:** events, check-in, payments, photos (live); perks and memberships (on staging)
- **New:** run count, perks that unlock, club on your profile
- **Start small:** run count and one perk, with one weekly run club, for four Sundays
- **It works if** more people come back a second time than before. Take the club's current number first

The perks and run counts above are examples to test, not agreed offers.

## Why now

- Strava became HYROX's Global Community Platform on 19 Nov 2026, and hybrid racing is now a sport on Strava ([press release](https://press.strava.com/articles/strava-partners-with-hyrox-as-global-community-platform-launches-hybrid-racing-as-newest-sport-type)).
- **A new club type for gyms is due in early 2027.** Expect many HYROX gyms to have a Strava club soon, and to want it in their bio.
- This is the community half of [Onboarding Clubs](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/), where Strava is one of the two benchmarks.

## What we can show from Strava

| | Allowed? | How |
| --- | --- | --- |
| **A "Join us on Strava" button** | Yes | The club pastes its link |
| **The club's recent activity** | Yes, through Strava's own embed | The club copies the embed code from Strava. It only shows activities set to "Everyone" ([Strava help](https://support.strava.com/en-us/articles/15402053-sharing-your-activities-and-routes-with-a-strava-embed)) |
| **A route** | Yes, if it's public | Same embed. A good fit for "this Sunday's route" |
| **Club name, photo, member count** | Not clear | Strava's API has it, but the rules don't say if we can show it publicly. Ask Strava |
| **Members' runs or a Strava leaderboard, built by us** | No | Strava's [API agreement](https://www.strava.com/legal/api) (1 June 2026) says a user's data can only be shown to that user, even if it's public on Strava |

## What we'd do

1. **With V2.0:** the next run on top, open to everyone, and a Strava button with its own icon.
2. **Next, as a test:** Strava's embed for the club feed and the next route, with Stride or Brews & Shoes. People have reported the embeds breaking in 2026, so the page must look fine without them.
3. **Our own version:** club leaderboards from workouts people share with peakst8 through Apple Health and Health Connect ([Health Sync](https://peakst8-basecamp.github.io/product-notes/health-sync/)). This doesn't depend on Strava, and it's the one that brings people back to our page.

## To do

- [ ] Hansel: design the run count and perks on the club page, as part of onboarding clubs
- [ ] Mahiyar: ask Brews & Shoes and Stride what they'd want that Strava doesn't give them

- [ ] Ask Strava if a club's name, photo and member count can be shown on a public page
- [ ] Try the embed inside Instagram's browser on iPhone and Android
- [ ] Count how many clubs on our list have a Strava club, during the bio check
- [ ] Watch for the gym club type, and what it lets a gym do
