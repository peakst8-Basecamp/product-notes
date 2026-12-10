# peakst8 product notes

Every peakst8 product note lives here, one folder per note. Each folder has its own README with the full note. Site: [peakst8-basecamp.github.io/product-notes](https://peakst8-basecamp.github.io/product-notes/)

## Notes

Every note has three layers: the **README** for anyone, the **product note** for engineers and designers, and the **product screens*** for designers to rebuild in our design language.

### Product features

| Note | Status | What it is | Open |
| --- | --- | --- | --- |
| **[peakst8 Embedded Ticketing](embedded-ticketing/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B0%5D.status&label=status&color=0b0b0c) | Clubs and races sell entries on their own website with peakst8 checkout. Now includes early-bird tiers, bulk group codes and import from KonfHub. Design partners: Cubbon Classic 10K (first), Find Your Fit, Sisters in Sweat. | [Product note](https://peakst8-basecamp.github.io/product-notes/embedded-ticketing/) · [Product screens*](https://peakst8-basecamp.github.io/product-notes/embedded-ticketing/prototype/) · [User experience](https://github.com/peakst8-Basecamp/product-notes/blob/main/embedded-ticketing/USER-EXPERIENCE.md) · [Code](https://github.com/peakst8-Basecamp/product-notes/tree/main/embedded-ticketing/code) · [README](embedded-ticketing/README.md) |
| **[peakst8 Club Memberships](memberships/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B2%5D.status&label=status&color=0b0b0c) | Clubs sell recurring memberships and prepaid packs. Members book each session as usual and peakst8 applies the plan at checkout. Reverse-engineered from SweatPals Plans, mapped onto the peakst8 backend with a Prisma schema draft. | [Product note](https://peakst8-basecamp.github.io/product-notes/memberships/) · [Product screens*](https://peakst8-basecamp.github.io/product-notes/memberships/prototype/) · [Feature list](https://peakst8-basecamp.github.io/product-notes/memberships/coverage/) · [Code](https://peakst8-basecamp.github.io/product-notes/memberships/code/) · [Schema](https://github.com/peakst8-Basecamp/product-notes/blob/main/memberships/code/backend/prisma/memberships.prisma) · [README](memberships/README.md) |
| **[peakst8 Onboarding Clubs](onboarding-clubs/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B4%5D.status&label=status&color=0b0b0c) | One screen first: athletes find HYROX gyms and IRONMAN race venues near them, linked both ways (a gym shows the races it trains for; a venue shows nearby gyms that train for it). All 153 Indian HTCs listed. Sessions, sims and memberships come after. | [Product note](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/) · [Product screens*](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/prototype/) · [Prototype: Training tab](https://claude.ai/artifact/GYuu7psUuUnKGZNfe842q7) · [Arvind's memo](https://claude.ai/artifact/X94okaXab5KP2pjErztato) · [Tech spec (Shoumik)](https://claude.ai/artifact/NyYUbp9fRHPM9yWNBe7uzt) · [README](onboarding-clubs/README.md) |
| **[peakst8 Passport](passport/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B5%5D.status&label=status&color=0b0b0c) | An experience built around an event: athletes book the event ticket, stay, food, transport, recovery and add-ons in one go. First live: HYROX Noida. Multi-currency Razorpay checkout in build. | [Product note](https://peakst8-basecamp.github.io/product-notes/passport/) · [Figma design](https://www.figma.com/design/TfoO40tw7pts5GQenTYzag/Athlete-Experience-Details?node-id=1029-6210&t=Ssur8zRQ8012HHyf-4) · [Discover packages (live)](https://app.peakst8.club/events?tab=packages) · [README](passport/README.md) |
| **[peakst8 Multi-Organisation Onboarding](multi-organisation-onboarding/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B6%5D.status&label=status&color=0b0b0c) | Any club can run its own training programme in the peakst8 app: athletes join by invite and see only their programme's plan, coaches and leaderboard. Live since 19 Nov 2026. First customer: Cubbon Classic 10K. | [Product note](https://peakst8-basecamp.github.io/product-notes/multi-organisation-onboarding/) · [Technical spec](https://github.com/peakst8-Basecamp/product-notes/blob/main/multi-organisation-onboarding/TECH-SPEC.md) · [README](multi-organisation-onboarding/README.md) |
| **[peakst8 Custom Emails](custom-emails/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B7%5D.status&label=status&color=0b0b0c) | A club sets up its own email system (sender name, sender address and custom HTML) and its athletes' emails go out from the club, in the club's design. The registration OTP and confirmation work today; in the end every email about a club or one of its events moves across. | [Product note](https://peakst8-basecamp.github.io/product-notes/custom-emails/) · [README](custom-emails/README.md) |
| **[peakst8 Campaigns, Links and Referrals](utm-links/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B8%5D.status&label=status&color=0b0b0c) | Know where every registration came from, inside Manage Event: every UTM and ad click ID stored on the registration and shown in Insights, our own ps8.club shortener and campaign builder at Dub parity (built in-house, no paid Dub), and a referral link for every guest. Every link shows clicks → registrations → paid. | [Product note](https://peakst8-basecamp.github.io/product-notes/utm-links/) · [Spec](https://peakst8-basecamp.github.io/product-notes/utm-links/spec/) · [Prototype](https://peakst8-basecamp.github.io/product-notes/utm-links/prototype/) · [README](utm-links/README.md) |
| **[peakst8 Training Module Migration](yoska-training-migration/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B9%5D.status&label=status&color=0b0b0c) | Training plans, the workout calendar, run scoring, the leaderboard and athlete analytics move from Yoska's backend into the peakst8 backend. Runs come in through Apple Health and Health Connect, so athletes no longer need Strava. Those stores hold less than Strava, so the leaderboard and analytics rules are re-based on basic run data. Strava stays as a fallback until PUMA Project 3 ends. | [Product note](https://peakst8-basecamp.github.io/product-notes/yoska-training-migration/) · [Technical spec](https://github.com/peakst8-Basecamp/product-notes/blob/main/yoska-training-migration/TECH-SPEC.md) · [Prototype code](https://github.com/peakst8-Basecamp/product-notes/tree/main/yoska-training-migration/code) · [README](yoska-training-migration/README.md) |
| **[peakst8 Health Sync](health-sync/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B10%5D.status&label=status&color=0b0b0c) | The peakst8 app reads an athlete's workouts from Apple Health or Health Connect, with their permission, and sends them to peakst8, which stores one consistent record per session. A run saved by two apps counts once. Phase 1 of the Training Module Migration. Built, not yet released. | [Product note](https://peakst8-basecamp.github.io/product-notes/health-sync/) · [Technical spec](https://github.com/peakst8-Basecamp/product-notes/blob/main/health-sync/TECH-SPEC.md) · [README](health-sync/README.md) |

### Design partner conversations

| Note | Status | What it is | Open |
| --- | --- | --- | --- |
| **[Design partner conversations: Run Crew × Reebok](run-crew/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B1%5D.status&label=status&color=0b0b0c) | Moving about 250 Run Crew runners on the Reebok training plan onto the peakst8 app: the roster, app setup, install guide, messages and the Reebok review. | [Product note](https://peakst8-basecamp.github.io/product-notes/run-crew/) · [Install guide](https://peakst8-basecamp.github.io/product-notes/run-crew/install-guide/) · [App screens](https://peakst8-basecamp.github.io/product-notes/run-crew/app-screens/) · [Rollout checklist](https://claude.ai/artifact/MNZVVd8tXVs9Xgjrm6MLSz) · [README](run-crew/README.md) |
| **[Design partner conversations: Cubbon Classic 10K](athlete-os-cubbon-classic/)** | ![status](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fpeakst8-Basecamp%2Fproduct-notes%2Fmain%2Fnotes.json&query=%24.notes%5B3%5D.status&label=status&color=0b0b0c) | Cubbon Classic 10K (21 Mar 2027) moves registration from KonfHub to peakst8 and runs an 8-week programme on Athlete OS. With Nithin Gowda (MyRace). ~220 registered, 3,500 expected. | [Product note](https://peakst8-basecamp.github.io/product-notes/athlete-os-cubbon-classic/) · [Product screens*](https://peakst8-basecamp.github.io/product-notes/athlete-os-cubbon-classic/prototype/) · [Code (Embedded Ticketing)](https://github.com/peakst8-Basecamp/product-notes/tree/main/embedded-ticketing/code) · [README](athlete-os-cubbon-classic/README.md) |

\* Product screens are a proposal, not final designs.

## Updating a status

Statuses live in one file, [`notes.json`](notes.json). Anyone with write access updates it; the README badges and the site pick up the change within a few minutes.

1. Open [`notes.json`](notes.json) on GitHub and click the pencil.
2. In your note, change `status` to one of: Draft, Scoping, In design, In build, In QA, Pilot, Live, Paused, Done.
3. Update `next` (the next milestone, in plain words), `owner` and `updated` (YYYY-MM-DD). For Embedded Ticketing, set each milestone's `status` to `todo`, `doing` or `done`.
4. Commit to `main`. Keep the file valid JSON, use only the statuses above, and keep the notes in the same order as the table, or the badges show the wrong note.

To give an engineer write access: repo **Settings → Collaborators and teams → Add people**, role **Write**.

## Adding a note

Every note has three layers: `README.md` for anyone across the board, `index.html` (the product note) for engineers and designers, and `prototype/` (product screens, marked with *) for designers to rebuild in our design language. See [`TEMPLATE.md`](TEMPLATE.md).

1. Copy [`TEMPLATE.md`](TEMPLATE.md) into a new folder as `README.md`, for example `my-feature/README.md`, and fill it in. The note covers why and what; write features from the user's side, and put code and technical design in the folder's `code/` with an `ARCHITECTURE.md`. Add an `index.html` if the note has a page on the site.
2. Add an entry to `notes.json` and a row to the table above.
3. Add the page to `sitemap.xml` and `llms.txt` if it should be found by search and AI tools.

## In this repo

| Path | What it is |
| --- | --- |
| `TEMPLATE.md` | Product note template: problem, who it's for, why now, goals, metrics, journeys, scope, risks, decisions, build |
| `notes.json` | Status of every note (edit this to update a status) |
| `index.html` | Site home: every note with its live status |
| `embedded-ticketing/` | Product feature: note page, `prototype/`, `screens/`, `code/` (race-site registration), `README.md` |
| `run-crew/` | Note 2: note page `index.html` (renders the playbook `README.md`), `install-guide/`, `app-screens/` |
| `onboarding-clubs/` | Product feature: note page `index.html` (renders the `README.md`): race-to-finish journey, HYROX 365 benchmark, build checklist; `prototype/` (every screen, low-fi) |
| `athlete-os-cubbon-classic/` | Design partner conversations, Cubbon Classic 10K: note page, `prototype/` (product screens), `README.md` |
| `multi-organisation-onboarding/` | Product feature: note page `index.html`, `TECH-SPEC.md` and `README.md` |
| `custom-emails/` | Product feature: note page `index.html` and `README.md` |
| `utm-links/` | Product feature: note page `index.html` (renders the `README.md`), `SPEC.md` and `spec/` (full spec), `prototype/` (Manage Event → Campaigns, Insights, guest share view) |
| `yoska-training-migration/` | Product feature: note page `index.html` (renders the `README.md`), `TECH-SPEC.md`, `code/` (prototype adapter) |
| `health-sync/` | Product feature: note page `index.html` (renders the `README.md`) and `TECH-SPEC.md` (sync flow, normaliser rules, every table and field stored) |
| `404.html` | Sends old `/embed/` links to `/embedded-ticketing/` |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search and AI crawler files |
