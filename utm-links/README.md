# peakst8 Campaigns, Links and Referrals

Track every registration natively and run our own link shortener on `ps8.club`, all inside **Manage Event**. Three parts: UTM tracking with Insights, a shortener and campaign builder that matches Dub.co, and a referral link for every guest.

- **Full spec:** [SPEC.md](SPEC.md) ([readable page](spec/))
- **Prototype:** [Manage Event → Overview (Links), Insights, guest share view](prototype/) (also as a [Claude artifact](https://claude.ai/artifact/7pHFSN6euY4E1k3EmpuoKn))
- **Source request:** Founders Peak marketing, [Mattermost thread](https://mattermost.ps8.in/peakst8/pl/kuj8ojyk1fgeddf5nqz4cbnfjw) (team login needed)

## 1. Objective

> **The ask: take inspiration from Dub.co and build this whole feature ourselves, ready for us to start using.**
>
> - **Dub.co is the reference.** Study what it does and how it works, then build our own version inside peakst8. No Dub subscription, and no Dub code.
> - **Build all of it, not a pilot:** UTM tracking, the `ps8.club` shortener and campaign builder, Insights and guest referrals.
> - **Ready to use means:**
>   - Marketing creates links in the Overview tab and reads results in the Insights tab without asking engineering
>   - `ps8.club` runs on our own redirect, with the existing Dub links moved across
>   - Every acceptance check in the spec passes
>   - Founders Peak is the first event running on it

**What we're solving for**

- Each event has one shareable link, and everyone shares the same one
- We can't tell which channel, campaign, ad or person brought a registration
- Hand-made UTM links are long and break easily, and we'd pay an outside shortener for short ones

**Three parts, all in Manage Event**

1. **Native UTM tracking and Insights**
   - Capture all UTMs plus ad click IDs (`gclid`, `fbclid`, `li_fat_id`) when someone lands or registers
   - Store them on the registration
   - Show them under the event's **Insights** tab and on each guest's card, and add them to the CSV, Google Sheet and API
2. **Our own shortener and campaign builder on `ps8.club`**
   - Matches Dub: custom slugs, Google's UTM fields, QR, click analytics, expiry, password, tags
   - Every link shows clicks → registrations → paid, in Insights
3. **Guest referral links**
   - Every registered guest gets a `ps8.club/r/<code>` link to share
   - Friends who sign up through it count for the referrer, and Insights shows the top referrers

**Where it lives in Manage Event**

- **Overview tab:** a new **Links** section under the event card. A Dub-style "Shorten link" bar, then the list of links with clicks, registrations and paid for each, plus Copy and QR. Creating and managing links happens here
- **Insights tab:** all the analytics. Traffic sources, every link's analytics page with its live events, and referrals

**Decision: we build it all in-house, with no paid Dub.** `ps8.club` moves from Dub to our own redirect service. Every active Dub link and its click history are imported first, so nothing breaks and nothing is lost (section 2).

## 2. Go-live: next week

**The idea:** every link for the peakst8 festival and our community activations comes from our own app, not a third-party tool. **Go-live is the week of Mon 7 Dec 2026.**

**v1 (in our app, event links only):** every event's UTM tracking and short links run on this feature. For example:
- Founders Peak
- peakst8 festival
- 56 Run Club events
- peakst8 Passport

**V2 (later): a separate admin app for links that aren't tied to an event.** A general-purpose shortener with its own tracking (club pages, brand campaigns, socials, partner links). Until V2 ships, existing non-event links are imported and keep working (the peakst8 team manages them), and new ones wait for V2.

**Moving off Dub (part of go-live):**
- Every active link on `ps8.club` is recreated in our app with the **same slug and destination**, so links already printed or shared keep working
- **Historical data comes across too:** each link's past clicks, as daily totals by country, device and referrer where Dub's export has them. Imported history shows in Insights next to new clicks, marked "from Dub"
- Each link is attached to its event. A link with no event goes into an "Unassigned" list for the V2 admin app
- Then `ps8.club` DNS moves from Dub to our redirect. We check every imported link before and after the switch
- The Dub workspace stays read-only for 30 days as a fallback, then closes

**Plan:**

| When | What |
|---|---|
| Thu 3 – Fri 4 Dec | Agree the spec and data model. Export every Dub link and its history. Engineering and design look through Dub.co together (half a day, not a separate phase) |
| Mon 7 – Wed 9 Dec | **Go-live cut:** redirect on `ps8.club` with click logging; Links section in Overview (shorten bar, list, create modal with the UTM builder, slug, QR); UTM capture kept through login; Insights → Links and Traffic sources; Dub links and history imported |
| Thu 10 Dec | DNS switch, then check every imported link. Festival and community links are created in the app from here on |
| Week of 14 Dec | Fast follow: guest referrals, link preview, UTM templates, folders, live events stream, expiry and password, exports |
| Later (V2) | Separate admin app for links outside events |

## 3. Dub.co vs peakst8: how each is used

Dub.co is our **reference**, not a tool we keep. We study it, build our own version inside peakst8, and stop using it after the switch.

| | Dub.co (today, until the switch) | peakst8 links (from go-live) |
|---|---|---|
| **What it is** | A separate, general-purpose link shortener | A feature inside Manage Event, built for event registrations |
| **Who uses it** | Marketing, logged in to a separate tool | Event hosts and the peakst8 team, inside the app they already use |
| **Where links live** | A Dub workspace, not tied to any event | Each link belongs to an event (Overview → Links) |
| **What it measures** | Clicks (sales only with paid tracking code) | Clicks → registrations → paid → revenue, from our own data |
| **Where results show** | Dub's dashboard | The event's Insights tab, next to the rest of the event's numbers |
| **Domain** | `ps8.club` pointed at Dub | `ps8.club` pointed at our own redirect |
| **Cost and control** | Third-party plan, their limits | Ours: no plan, no limits, our data |
| **After go-live** | Read-only for 30 days as a fallback, then closed | The only place event links are made |

**How we use Dub while building:** only to look at its screens and flows, and to export our existing links and their history. No new links go on Dub after go-live. No Dub code is copied (its code is AGPL-3.0).

**What we take from Dub:** custom slugs, the UTM builder with templates, QR codes, tags and folders, link previews, the click analytics breakdowns, and a live events list.

**What we add:** every link tied to an event and followed through to registrations and payments, UTMs kept through login, guest referral links, and all of it in Insights.

**Links outside events** (club pages, brand campaigns): not in v1. They move to a **separate admin app in V2**.

## 4. Prototype: what we'll work on

Five screens, all in Manage Experience. Open the [prototype](prototype/) to click through them. The numbers are examples.

1. **Overview → Links** (new section under the event card)
   - "Shorten link" bar, filled in with the event link
   - List of links: short link, Copy, QR, tags, and clicks · registrations · paid on each row
   - Search, tag filter, sort, show archived
2. **Create link** (opens from the shorten bar or Create link)
   - Destination, short link (`ps8.club/…`, random or custom), folder, tags
   - UTM builder: template, source (quick picks), medium, campaign, term, content, `utm_id`, `ref`
   - Right side: QR code (colours, logo) or link preview, plus the live short link and full URL to copy
   - Expiry and password. Device, geo and A/B are greyed out as "Later"
3. **Insights** (all analytics live here, in four tabs)
   - **Overview:** today's KPI cards and registration journey, plus top sources and top links
   - **Traffic sources:** registrations, paid and revenue by source, medium, campaign, term, content or link
   - **Links:** every link's clicks → registrations → paid; each opens its own page with a chart, breakdowns (country, device, browser, OS, referrer, QR) and live events
   - **Referrals:** referral totals and top referrers
4. **Guest card** (from any registration list): how this guest found the event, with every UTM, the link used, who referred them, and their own referral link
5. **Guest share view** (after registering): "Bring your crew" with their `ps8.club/r/…` link, WhatsApp share, and how many friends joined

## 5. What each team does

**Design team** (owner TBD)

- [ ] Half a day on Dub.co with engineering (Thu 3 – Fri 4 Dec): the screens we match
- [ ] Overview → Links: shorten bar, links list and create-link modal (UTM builder with templates, slug, folder, QR design, link preview)
- [ ] Insights: traffic sources, link analytics, referrals (all analytics live here)
- [ ] Guest card attribution block and the guest share view
- [ ] Empty states, phone and desktop
- [ ] Review the build on staging

**Engineering team** (Jijin)

- [ ] Data model sign-off (SPEC §5) by Fri 4 Dec
- [ ] Export every Dub link and its click history (CSV or API) by Fri 4 Dec
- [ ] Build the go-live cut (Mon 7 – Wed 9 Dec), then the fast follow; review each agent PR
- [ ] Import Dub links and history, then move `ps8.club` DNS off Dub (Thu 10 Dec)
- [ ] Privacy rules for click data (IP hashing, retention)
- [ ] QA against the acceptance criteria (SPEC §11), then the Founders Peak pilot

## 6. Luma vs us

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

## 7. Dub vs us: parity

Dub's feature list comes from its product page ([dub.co/links](https://dub.co/links), read from a Nov 2026 web archive copy, because dub.co doesn't load on our office network) and its open-source data model. **Dub is AGPL-3.0, so we use it only as a reference and copy no code** (see [SPEC §14](SPEC.md#14-licence-note-dub-is-agpl-30)).

| Dub feature | peakst8 | When |
|---|---|---|
| Custom domain and slug, random slug | `ps8.club/<slug>` | v1 |
| UTM builder | Google's six fields, with a live preview | v1 |
| Saved UTM templates | Template picker in the UTM builder, plus "Save as template" | v1 |
| Referral parameter (`ref`) in the UTM builder | Same | v1 |
| QR codes, with logo and colours | PNG and SVG, three colours, peakst8 logo in the centre; scans counted separately | v1 (custom logo upload later) |
| Click analytics: time, country, device, browser, OS, referrer | Same, plus link vs QR | v1 (city later) |
| Unique clicks, bot filtering | Same | v1 |
| Query parameters passed to the destination | Same | v1 |
| Link expiry and expired URL | Same | v1 |
| Password protection | Same | v1 |
| Tags with colours, search, filters, archive | Same | v1 |
| Comments on a link | Note field | v1 |
| Folders | Each event is a folder, plus a folder per event series | v1 (custom folders later) |
| Device targeting (iOS/Android) | | Later |
| Geo targeting | | Later |
| Custom link previews (OG image, title, description) | Same; defaults to the event's title and poster | v1 |
| Link cloaking | | Not planned |
| A/B test destinations | | Later |
| Bulk create from CSV; import from other shorteners | Dub import for our own links | v1 (one-off); bulk later |
| API and webhooks for links | Host API | v1; `link.clicked` webhook later |
| Conversion tracking (leads, sales) | **Built in:** registrations, paid and revenue from our own data | v1 |
| Real-time events stream (clicks, leads, sales) | Clicks, registrations and payments for each link, live | v1 |
| Detailed geo data (cities, regions) | Country in v1 | Later |
| Deep links into iOS and Android apps | | Later |
| Bulk create, update and delete; upsert; links count API | | Later |
| Links not tied to an event (general shortener) | **Separate admin app** | V2 |
| Shared analytics dashboards, custom reports | | Later |
| Integrations (Segment, GTM) | | Later |
| Public stats page per link | | Later |

**Where we beat both:** every link and every source goes all the way to registrations, paid entries and revenue. That needs no tracking code, because the registrations are ours.

## 8. How it works (short)

1. **Host creates a link**
   - Manage Event → Overview → Links → Shorten link (or Create link)
   - Fill in the UTMs and a slug, then copy the link or the QR code
2. **Someone clicks**
   - `ps8.club/<slug>` redirects within milliseconds and passes on every parameter
   - The click is logged in the background, with bots filtered out
3. **They land and register**
   - The event page keeps the UTMs in a 30-day cookie, so a login or OTP step doesn't lose them
   - The registration stores all of them, plus the link and the referrer
4. **The host reads results in Insights** (Manage Event → Insights; all analytics live here)
   - **Traffic sources:** registrations, paid and revenue by source, medium, campaign, term and content
   - **Links:** clicks → registrations → paid for each link, and each link's analytics page
   - **Referrals:** referral count and top referrers
   - The guest card shows the full attribution. The Links section in Overview is for creating and managing links

Data model, APIs, redirect rules, metric definitions, privacy and acceptance criteria are all in [SPEC.md](SPEC.md).

## 9. How we build it

Twelve small tasks, each written so a Claude Code agent can build it and Jijin can review it. The API contracts come first, so the screens and backend can be built in parallel. The full build is about 3 weeks, so go-live next week ships the go-live cut in section 2 first and the rest follows the week after. The task table is in [SPEC §13](SPEC.md#13-how-we-build-it-with-agentic-coding).

**People must own:**

- The data model sign-off
- The `ps8.club` DNS move off Dub
- The privacy rules for click data (IP hashing, retention, privacy policy)
- Reviews of the redirect and registration changes

## 10. Open questions

- Who owns the current `ps8.club` Dub workspace, how many live links does it have, and does its plan allow exporting click history (CSV or API)?
- Should the redirect run in the backend (proposed) or as a Cloudflare Worker?
- Should host links only point to peakst8 and the club's own site, or anywhere after review?
- Should referrals be on by default for approval-based events?
