# peakst8 Campaigns, Links and Referrals

Event links, UTM tracking and referrals, built into Manage Event. Hosts create short `ps8.club` links for every channel, and see which channel, campaign and person brought each registration. Inspired by Dub.co, Luma and Google's Campaign URL Builder; built in-house on our design system.

- **Full spec** (data model, APIs, flows, acceptance criteria, build tasks): [SPEC.md](SPEC.md) ([readable page](spec/))
- **Indicative prototype:** [Manage Experience → Overview (Links) and Insights](prototype/) (also as a [Claude artifact](https://claude.ai/artifact/7pHFSN6euY4E1k3EmpuoKn))

## 1. Where this comes from

**The request.** In the Founders Peak channel, Shravan asked for a Dub.co integration ([Mattermost thread](https://mattermost.ps8.in/peakst8/pl/kuj8ojyk1fgeddf5nqz4cbnfjw), team login needed):

- Turn long URLs into short custom links, for example `ps8.club/fp-blr-01`
- Keep every UTM parameter, so traffic can still be tracked
- Automate it through an API

**The direction.** Build it as a peakst8 feature, like Luma's tracking links: inside Manage Event, with link shortening, for every event.

**Why it matters now.** The same need comes up on every event we run: the peakst8 festival, Founders Peak, 56 Run Club events, peakst8 Passport. Today:

- Each event has one shareable link, and everyone shares the same one
- We can't tell which channel, campaign, ad or person brought a registration
- Hand-made UTM links are long and break easily, and short links depend on a third-party tool (Dub)

## 2. What we're building

> **The ask: take inspiration from Dub.co (and Luma and Google's Campaign URL Builder) and build this whole feature ourselves, ready for us to start using.**
>
> - **Ready to use means:**
>   - Marketing creates links in Manage Event and reads the results in Insights without asking engineering
>   - `ps8.club` runs on our own redirect, with every Dub link and its history moved across
>   - Every acceptance check in the spec passes
> - **Dub.co is a reference only.** No Dub subscription, and no Dub code

**Three parts**

1. **UTM tracking on every registration**
   - Capture all UTMs (`source`, `medium`, `campaign`, `term`, `content`, `id`) and ad click IDs (`gclid`, `fbclid`, `li_fat_id`)
   - Keep them through login and OTP
   - Store them on the registration. Show them in Insights and on the guest card, and add them to the CSV, Google Sheet and API
2. **Our own link shortener and campaign builder on `ps8.club`**
   - Custom slugs, a UTM builder, QR codes, tags and folders, expiry and password
   - Every link shows clicks → registrations → paid
3. **Guest referral links**
   - Every ticketed guest gets their own `ps8.club/r/<code>` link
   - Friends who sign up through it are credited to them

**Where it lives in Manage Event**

- **Overview tab:** a new **Links** section under the event card, for creating and managing links
- **Insights tab:** all the analytics (traffic sources, each link's analytics, referrals)

**Scope**

- **v1: event links only.** UTM tracking and short links for every event (festival, Founders Peak, 56 Run Club, Passport) use this feature in our app
- **V2: a separate admin app for links outside events.** A general shortener with its own tracking, for club pages, brand campaigns and partner links. Until then, existing non-event links are imported and keep working, and new ones wait

## 3. How we build UTM parameters

The link builder fills these in for the host. These rules keep every event's data clean and comparable in Insights.

**The fields** (Google's six, plus Dub's `ref`)

| Parameter | Required | What it answers | Example |
|---|---|---|---|
| `utm_source` | **Yes** | Where the click comes from | `instagram` |
| `utm_medium` | Recommended | What kind of channel | `social` |
| `utm_campaign` | Recommended | Which push or event | `founders-peak-blr-2026` |
| `utm_term` | Optional | Paid search keyword | `hyrox-bengaluru` |
| `utm_content` | Optional | Which post, creative or placement | `reel-01` |
| `utm_id` | Optional | Campaign ID, for ad platforms | `fp-q4` |
| `ref` | Optional | A named referrer or partner | `invictus` |

**Naming rules**

- Lowercase, words joined with hyphens, no spaces: `founders-peak-blr`, not `Founders Peak BLR`
- Use the standard values below for `utm_source` and `utm_medium`. The builder offers them as quick picks and saved templates
- `utm_campaign` = `<event>-<city>-<year>`, for example `founders-peak-blr-2026`, `peakst8-festival-2026`, `56-run-club-dec`. It defaults to the event's short name
- One link per channel and placement. For two Instagram posts, make two links that differ only in `utm_content`
- Don't put personal data (names, emails, phone numbers) in any parameter

**Standard values**

| Channel | `utm_source` | `utm_medium` |
|---|---|---|
| Instagram (bio, post, story, reel) | `instagram` | `social` |
| WhatsApp (groups, community, broadcast) | `whatsapp` | `social` |
| LinkedIn | `linkedin` | `social` |
| Strava club post | `strava` | `social` |
| Email newsletter (ours) | `newsletter` | `email` |
| Partner (gym, brand, club) | `<partner-name>` | `partner` |
| Poster, flyer, QR at a venue | `qr` | `print` |
| Meta ads | `meta` | `paid` |
| Google ads | `google` | `cpc` |
| Influencer or creator | `<creator-name>` | `influencer` |
| Guest referral link (set automatically) | `referral` | `guest-share` |
| Share button in the app (set automatically) | `whatsapp`, `email`… | `admin` or `athlete` |

**Worked example**

- Host picks **Instagram** in the builder, sets content to `reel-01` and the slug to `fp-blr-01`
- Full URL: `https://app.peakst8.club/event/founders-peak-blr?utm_source=instagram&utm_medium=social&utm_campaign=founders-peak-blr-2026&utm_content=reel-01`
- Short link to share: `ps8.club/fp-blr-01`
- Clicking the short link opens the full URL. The UTMs are kept through login and stored on the registration, so Insights shows this reel's clicks → registrations → paid

**What the builder does for the host**

- Fills in the event link, a campaign name and a slug
- Quick picks and saved templates for source and medium, so nobody types them by hand
- Turns everything into lowercase hyphenated values, and warns on spaces or personal data
- Shows the full URL and the short link live, each with Copy
- Passes on anything added after the short link (for example `?utm_content=story-2`)

## 4. What already exists in our code

Checked in `peakst8-backend` and `peakst8-frontend` on 3 Dec 2026.

| Piece | Status | Where |
|---|---|---|
| `utmSource`, `utmMedium`, `utmCampaign` on each registration | **Exists** | `Registration` model; accepted by `register` and `request-approval` |
| Capturing UTMs in the app | **Partly.** Read from the page URL only at the moment of registering, so a login or OTP redirect loses them | `RegisterEventDrawerFinal`, `FoundersPeakOTPVerificationForm` |
| Share links with UTMs | **Partly.** The Share Event modal adds `utm_source` (per channel), `utm_medium=admin` or `athlete`, and `utm_campaign=<event id>`. Long links, no short links, no results per link | `utils/share.ts`, `ShareEventModal` (host Overview and guest ticket) |
| Insights using UTMs | **Partly.** "Club vs Guests" counts any registration with a UTM as "club" | `analytics.repository.ts` |
| Registration funnel (page view → ticket) | **Exists**, from PostHog | Insights → Registration Journey |
| Referrals | **Festival only, coupon-based.** Each festival registrant gets a personal coupon to share; a friend who uses it is linked to them | `coupon.service.ts` (`issueFestivalCoupon`) |
| Personal invite links (`?authToken=`) | **Exists, but for sign-in, not tracking** | `generate-event-invite-links.ts` |
| UTMs in CSV export and Google Sheet sync | **Missing** | `download-csv`, `getEventRegistrationsForExport` |
| `utm_term`, `utm_content`, `utm_id`, ad click IDs | **Missing** | — |
| Short links, redirect, click counts | **Missing** (today on Dub) | — |
| Link management screen, per-link analytics | **Missing** | — |
| Per-guest referral links for any event | **Missing** | — |

**What this means:** the data model already has a foothold, and the share modal already builds UTM links. We extend both, rather than starting from zero. The festival's coupon referrals can move onto the general referral links once they exist.

## 5. Parity with Luma, Dub.co and Google's builder

| Feature | Luma | Dub.co | Google Campaign URL Builder | peakst8 |
|---|---|---|---|---|
| UTM builder (source, medium, campaign, term, content, id) | Uses `utm_source` | Yes, plus templates and `ref` | Yes (all six) | **v1**, plus templates and `ref` |
| Live generated URL to copy | — | Yes | Yes | **v1** |
| Short links on our own domain, custom slug | No (hosts use Bitly) | Yes | No | **v1** (`ps8.club`) |
| QR codes | No | Yes, with logo and colours | No | **v1** |
| Click analytics (time, country, device, browser, OS, referrer) | Page views per source | Yes | No | **v1** (city later) |
| Registrations and paid per link or source | Registrations per source (mobile app only) | Only with paid conversion tracking | No | **v1**, from our own data |
| UTMs kept on the guest record and export | Yes (`attribution_params`) | — | — | **v1**: guest card, CSV, Google Sheet, API |
| Ad click IDs (`gclid`, `fbclid`, `li_fat_id`) | Yes | Yes | — | **v1** |
| UTMs carried through embedded checkout | Yes (`data-luma-utm-source`) | — | — | **v1** (`data-ps8-utm-source`) |
| Per-guest referral links | Yes (public events) | Partner programme (separate product) | — | **v1**, with top referrers |
| Tags, folders, search, archive | — | Yes | — | **v1** (each event is a folder) |
| Expiry and password | — | Yes | — | **v1** |
| Custom link preview (title, image) | — | Yes | — | **v1**, defaults to the event |
| Live events stream | — | Yes | — | **v1** |
| Device and geo targeting, A/B tests, deep links | — | Yes | — | Later |
| Bulk create, shared dashboards, integrations | — | Yes | — | Later |
| Links outside events (general shortener) | — | Yes | — | **V2**: separate admin app |

Sources: [Luma event insights](https://help.luma.com/p/event-insights), [Luma event referrals](https://help.luma.com/p/event-referrals), [Luma embed](https://help.luma.com/p/embed-luma-on-your-website), [Dub Links](https://dub.co/links) (read from a Nov 2026 web archive copy), [Google Campaign URL Builder](https://ga-dev-tools.google/campaign-url-builder/).

**Where we go further than all three:** every link and every source is followed all the way to registrations, paid entries and revenue, with no tracking code, because the registrations are ours.

## 6. Dub.co vs peakst8: how each is used

| | Dub.co (today, until the switch) | peakst8 links (from go-live) |
|---|---|---|
| **What it is** | A separate, general-purpose link shortener | A feature inside Manage Event, built for event registrations |
| **Where links live** | A Dub workspace, not tied to any event | Each link belongs to an event (Overview → Links) |
| **What it measures** | Clicks | Clicks → registrations → paid → revenue |
| **Where results show** | Dub's dashboard | The event's Insights tab |
| **Domain** | `ps8.club` pointed at Dub | `ps8.club` pointed at our own redirect |
| **After go-live** | Read-only for 30 days as a fallback, then closed | The only place event links are made |

- **While building:** we use Dub only to look at its screens and flows, and to export our links and history
- **Dub's code is AGPL-3.0:** we don't copy any of it (see [SPEC §14](SPEC.md#14-licence-note-dub-is-agpl-30))

## 7. Screens (indicative only)

> **The screens in the prototype are indicative, not final designs.** They show what each screen needs to do. The real screens must be built with the **peakst8 design system**, and must match the best in the industry for these flows: **Dub.co** for links, **Luma** for event insights and referrals, and **Google's Campaign URL Builder** for UTMs.

Five screens, all in Manage Experience. Open the [prototype](prototype/) to click through them. All numbers in it are examples.

1. **Overview → Links** (new section under the event card)
   - "Shorten link" bar, filled in with the event link
   - List of links: short link, Copy, QR, tags, and clicks · registrations · paid on each row
   - Search, tag filter, sort, show archived
2. **Create link** (opens from the shorten bar or the Create link button)
   - Destination, short link (`ps8.club/…`, random or custom), folder, tags
   - UTM builder: template, source (quick picks), medium, campaign, term, content, `utm_id`, `ref`
   - QR code (colours, logo) or link preview, plus the live short link and full URL to copy
   - Expiry and password. Device, geo and A/B are shown greyed out as "Later"
3. **Insights** (all analytics, in four tabs)
   - **Overview:** today's KPI cards and registration journey, plus top sources and top links
   - **Traffic sources:** registrations, paid and revenue by source, medium, campaign, term, content or link
   - **Links:** each link's clicks → registrations → paid. Each link opens its own page with a chart, breakdowns and live events
   - **Referrals:** referral totals and top referrers
4. **Guest card** (from any registration list): how this guest found the event, with every UTM, the link used, who referred them, and their own referral link
5. **Guest share view** (after registering): "Bring your crew", their `ps8.club/r/…` link, a WhatsApp share button, and how many friends joined

## 8. Go-live and moving off Dub

**Go-live is the week of Mon 7 Dec 2026**, for festival and community event links.

**Moving off Dub (part of go-live):**

- Every active `ps8.club` link is recreated in our app with the **same slug and destination**, so links already shared or printed keep working
- **Click history comes across too:** daily totals by country, device and referrer, where Dub's export has them. In Insights it's marked "from Dub"
- Each link is attached to its event. Links with no event are kept for the V2 admin app
- Then `ps8.club` DNS moves to our redirect. Every imported link is checked before and after the switch

| When | What |
|---|---|
| Thu 3 – Fri 4 Dec | Agree the spec and data model. Export every Dub link and its history |
| Mon 7 – Wed 9 Dec | **Go-live cut:** redirect with click logging; Links in Overview (shorten bar, list, create with UTMs, slug, QR); UTMs kept through login; Insights → Links and Traffic sources; Dub import |
| Thu 10 Dec | DNS switch and link check. Festival and community links are created in the app from here on |
| Week of 14 Dec | Referrals, link preview, UTM templates, folders, live events, expiry and password, exports |
| Later (V2) | Separate admin app for links outside events |

The full build is about 3 weeks; the go-live cut ships first. Build tasks, sized for coding agents, are in [SPEC §13](SPEC.md#13-how-we-build-it-with-agentic-coding).

## 9. Who does what

**Engineering: Jijin**

- [ ] Read this note and the [spec](SPEC.md); sign off the data model (SPEC §5) by Fri 4 Dec
- [ ] Export every Dub link and its click history by Fri 4 Dec
- [ ] Build the go-live cut (Mon 7 – Wed 9 Dec), then the rest
- [ ] Import Dub links and history, then move `ps8.club` DNS off Dub (Thu 10 Dec)
- [ ] Privacy rules for click data: IP hashing and retention (SPEC §9)
- [ ] QA against the acceptance criteria (SPEC §11)

**Design: TBD**

- [ ] Turn the indicative screens into final designs on the peakst8 design system, benchmarked against Dub.co, Luma and Google's builder
- [ ] Overview → Links and the create-link flow
- [ ] Insights: traffic sources, links, referrals
- [ ] Guest card and guest share view; empty states; phone and desktop
- [ ] Review the build on staging

**Other owners: TBD**

- [ ] `ps8.club` Dub login and export
- [ ] Privacy policy update for click analytics

## 10. Open questions

- Who owns the current `ps8.club` Dub workspace, how many live links does it have, and does its plan allow exporting click history?
- Should the redirect run in the backend (proposed) or as a Cloudflare Worker?
- Should host links only point to peakst8 and the club's own site, or anywhere after review?
- Should "Club vs Guests" in Insights keep counting any UTM as "club", or use campaign links?
- Should the festival's coupon referrals move onto the new referral links?
