# peakst8 Campaigns, Links and Referrals

Track every registration natively and run our own link shortener on `ps8.club`, all inside **Manage Event**. Three parts: UTM tracking with Insights, a shortener and campaign builder that matches Dub.co, and a referral link for every guest.

- **Full spec:** [SPEC.md](SPEC.md) ([readable page](spec/))
- **Prototype:** [Manage Event → Campaigns, Insights, guest share view](prototype/) (also as a [Claude artifact](https://claude.ai/artifact/7pHFSN6euY4E1k3EmpuoKn))
- **Source request:** Founders Peak marketing, [Mattermost thread](https://mattermost.ps8.in/peakst8/pl/kuj8ojyk1fgeddf5nqz4cbnfjw) (team login needed)

## 1. Objective

**What we're solving for**

- Each event has one shareable link, and everyone shares the same one
- We can't tell which channel, campaign, ad or person brought a registration
- Hand-made UTM links are long and break easily, and we'd pay an outside shortener for short ones

**Three parts, all in Manage Event**

1. **Native UTM tracking and Insights**
   - Capture all UTMs plus ad click IDs (`gclid`, `fbclid`, `li_fat_id`) when someone lands or registers
   - Store them on the registration
   - Show them in Insights and on each guest's card, and add them to the CSV, Google Sheet and API
2. **Our own shortener and campaign builder on `ps8.club`**
   - Matches Dub: custom slugs, Google's UTM fields, QR, click analytics, expiry, password, tags
   - Every link shows clicks → registrations → paid
3. **Guest referral links**
   - Every registered guest gets a `ps8.club/r/<code>` link to share
   - Friends who sign up through it count for the referrer, and Insights shows the top referrers

**Decision: we build it all in-house, with no paid Dub.** `ps8.club` moves from Dub to our own redirect service. Existing Dub links are imported first, so none break.

## 2. Luma vs us

| | Luma | peakst8 |
|---|---|---|
| **UTMs captured** | source, medium, campaign, term, content, plus ad click IDs | Same, plus `utm_id`, the short link and the referrer |
| **Shown in the host UI** | `utm_source` only (page views per source on web; registrations per source in the app) | Every field: registrations, paid and revenue by source, medium, campaign, term, content and link |
| **Guest detail** | Attribution in guest details | Attribution block on the guest card |
| **CSV, API, webhooks** | Yes (`attribution_params`) | CSV and Google Sheet: v1. API: v1. Webhooks: when host webhooks exist |
| **Kept through login** | Not stated | Yes: a 30-day cookie per event |
| **Embed** | `data-luma-utm-source`; the button embed forwards UTMs and click IDs | `data-ps8-utm-source`; embedded ticketing forwards UTMs and click IDs (v1) |
| **Short links** | None (hosts use Bitly) | **Our own `ps8.club` shortener with QR** |
| **Clicks → registrations per link** | No | **Yes** |
| **Referral links** | Guests are prompted to share their own link (`tk` parameter); public events only | Every ticketed guest gets `ps8.club/r/<code>`, shown after registering, on the ticket and in the email (v1) |
| **Referral reporting** | Insights shows who invited others | Referral count, paid referrals and a top-referrers list (v1) |
| **GA cross-domain linker (`_gl`)** | On Luma Plus | Passed through untouched; GA linking later |

Sources: [Event insights](https://help.luma.com/p/event-insights), [Event referrals](https://help.luma.com/p/event-referrals), [Embed Luma](https://help.luma.com/p/embed-luma-on-your-website)

## 3. Dub vs us: parity

Dub's feature list comes from its open-source data model and product. **Dub is AGPL-3.0, so we use it only as a reference and copy no code** (see [SPEC §14](SPEC.md#14-licence-note-dub-is-agpl-30)).

| Dub feature | peakst8 | When |
|---|---|---|
| Custom domain and slug, random slug | `ps8.club/<slug>` | v1 |
| UTM builder | Google's six fields, with a live preview | v1 |
| Saved UTM templates | | Later |
| QR codes | PNG and SVG; scans counted separately | v1 (logo and colours later) |
| Click analytics: time, country, device, browser, OS, referrer | Same, plus link vs QR | v1 (city later) |
| Unique clicks, bot filtering | Same | v1 |
| Query parameters passed to the destination | Same | v1 |
| Link expiry and expired URL | Same | v1 |
| Password protection | Same | v1 |
| Tags with colours, search, filters, archive | Same | v1 |
| Comments on a link | Note field | v1 |
| Folders | Each event is a folder | Custom folders later |
| Device targeting (iOS/Android) | | Later |
| Geo targeting | | Later |
| Custom link previews (OG image, title) | | Later |
| Link cloaking | | Not planned |
| A/B test destinations | | Later |
| Bulk create from CSV; import from other shorteners | Dub import for our own links | v1 (one-off); bulk later |
| API and webhooks for links | Host API | v1; `link.clicked` webhook later |
| Conversion tracking (leads, sales) | **Built in:** registrations, paid and revenue from our own data | v1 |
| Public stats page per link | | Later |

**Where we beat both:** every link and every source goes all the way to registrations, paid entries and revenue. That needs no tracking code, because the registrations are ours.

## 4. How it works (short)

1. **Host creates a link**
   - Manage Event → Campaigns → Create link
   - Fill in the UTMs and a slug, then copy the link or the QR code
2. **Someone clicks**
   - `ps8.club/<slug>` redirects within milliseconds and passes on every parameter
   - The click is logged in the background, with bots filtered out
3. **They land and register**
   - The event page keeps the UTMs in a 30-day cookie, so a login or OTP step doesn't lose them
   - The registration stores all of them, plus the link and the referrer
4. **The host reads results**
   - Campaigns shows clicks → registrations → paid for each link
   - Insights shows registrations by source, medium, campaign, term and content, plus the top referrers
   - The guest card shows the full attribution

Data model, APIs, redirect rules, metric definitions, privacy and acceptance criteria are all in [SPEC.md](SPEC.md).

## 5. How we build it

Twelve small tasks, each written so a Claude Code agent can build it and Jijin can review it. The API contracts come first, so the screens and backend can be built in parallel. Roughly 3 weeks. The task table is in [SPEC §13](SPEC.md#13-how-we-build-it-with-agentic-coding).

**People must own:**

- The data model sign-off
- The `ps8.club` DNS move off Dub
- The privacy rules for click data (IP hashing, retention, privacy policy)
- Reviews of the redirect and registration changes

## 6. Who does what

| Area | Owner |
|---|---|
| Build: backend and frontend, agent task review | Jijin |
| Design: Campaigns, Insights, guest share view | TBD |
| `ps8.club` DNS move and Dub export | TBD |
| Privacy rules and policy update | TBD |
| QA | TBD |
| Pilot on Founders Peak | TBD |

## 7. Open questions

- Who owns the current `ps8.club` Dub workspace, and how many live links does it have?
- Should the redirect run in the backend (proposed) or as a Cloudflare Worker?
- Should host links only point to peakst8 and the club's own site, or anywhere after review?
- Should referrals be on by default for approval-based events?
