# peakst8 Campaigns, Links and Referrals: spec

Everything we need to build so peakst8 can track every registration natively and run its own link shortener. It has three parts, and all of them live in **Manage Event**:

1. **UTM tracking and Insights.** Capture every UTM and ad click ID, store it on the registration, and show it in Insights, on the guest card, in exports and in the API
2. **The `ps8.club` shortener and campaign builder.** Built in-house to match what Dub.co does, with every link wired through to registrations
3. **Guest referral links.** Every registered guest gets their own `ps8.club` share link. Signups through it count for the referrer

Product note and comparison tables: [README](README.md) · Prototype: [prototype/](prototype/)

## 1. Problem and goals

> **The ask: take inspiration from Dub.co and build this whole feature ourselves, ready for us to start using.**
>
> - **Dub.co is the reference.** Study what it does and how it works, then build our own version inside peakst8. No Dub subscription, and no Dub code.
> - **Build all of it, not a pilot:** UTM tracking, the `ps8.club` shortener and campaign builder, Insights and guest referrals.
> - **Ready to use means:**
>   - Marketing creates links in the Overview tab and reads results in the Insights tab without asking engineering
>   - `ps8.club` runs on our own redirect, with the existing Dub links moved across
>   - Every acceptance check in the spec passes
>   - Founders Peak is the first event running on it

**Problem**

- Each event has one shareable link, and everyone shares the same one
- We can't tell which channel, campaign, ad or person brought a registration
- Hand-made UTM links are long and break easily. We pay for, or depend on, outside shorteners
- Registration already stores `utmSource`, `utmMedium` and `utmCampaign`, but only from the URL at the moment of registering. A login or OTP redirect loses them

**Goals**

- Every registration carries its full source: all UTMs, ad click IDs, short link and referrer
- A host creates a campaign link in under 30 seconds, from Manage Event
- Every link and every source shows **clicks → registrations → paid → revenue**. Neither Dub nor Luma shows this
- No paid third-party shortener. `ps8.club` is ours end to end

**Not goals (v1)**

- Multi-touch attribution models
- Ad platform conversion APIs (Meta CAPI, Google offline conversions)
- Rewards for referrers

## 2. Scope

| Feature | v1 | Later |
|---|---|---|
| Capture `utm_source/medium/campaign/term/content/id`, `gclid`, `fbclid`, `li_fat_id`, landing referrer | ✓ | |
| Keep attribution through login and OTP (30-day cookie per event) | ✓ | |
| Insights: registrations, paid and revenue by source, medium, campaign, term, content, link | ✓ | |
| Insights: event page visits per source (from PostHog page views) | ✓ if the PostHog query is cheap | ✓ |
| Guest card: full attribution | ✓ | |
| CSV export and Google Sheet sync: attribution columns | ✓ | |
| Host API: attribution on registration reads | ✓ | |
| Webhooks with attribution | | ✓ (when host webhooks exist) |
| Embedded ticketing: forward UTMs and click IDs, plus a `data-ps8-utm-source` attribute | ✓ | |
| Short links on `ps8.club`: custom or random slug | ✓ | |
| Campaign builder: Google's six UTM fields with a live URL preview | ✓ | |
| QR code (PNG and SVG) with colours and the peakst8 logo, QR scans tracked separately | ✓ | Custom logo upload |
| Click analytics: over time, country, device, browser, OS, referrer, link vs QR | ✓ | City, region |
| Unique clicks, bot filtering | ✓ | |
| Expiry with fallback URL, password, disable | ✓ | |
| Tags (with colour), search, filters, archive | ✓ | |
| Every query parameter on the short link passed through to the destination | ✓ | |
| Notes on a link | ✓ | |
| Saved UTM templates, `ref` parameter | ✓ | |
| Custom link preview (title, description, image; defaults to the event) | ✓ | |
| Live events stream per link (clicks, registrations, payments) | ✓ | |
| Folders | Each event is a folder, plus one per event series | Custom folders |
| Device targeting (iOS/Android), geo targeting, A/B destinations, deep links, bulk create/update/delete, shared dashboards | | ✓ |
| Links not tied to an event (general shortener with tracking) | | ✓ **V2: separate admin app.** v1 is event links only |
| Import of every active Dub link on `ps8.club` (same slug and destination) and its click history | ✓ (before the DNS switch) | |
| Guest referral link per registration, shown after registering, in the email and on the ticket | ✓ | |
| Insights: referral count and top referrers | ✓ | |
| Referral rewards and leaderboard | | ✓ |

## 3. User stories

**Host**

- As a host, I create a campaign link for Instagram with UTMs and a custom slug, then copy it or download its QR code
- As a host, I see clicks, registrations, paid entries and revenue for each link, so I know where to spend effort
- As a host, I see registrations by source, medium and campaign in Insights, even for traffic that didn't come through a short link
- As a host, I open any guest and see exactly how they found the event
- As a host, I export guests with their attribution to CSV or Google Sheets
- As a host, I set an expiry or password on a link, tag it, archive it, and search and filter my links
- As a host, I see which guests brought the most friends

**Guest**

- As a guest, I tap a short link and land on the event page right away, with no extra step
- As a guest, I can log in or verify by OTP and my registration is still credited to the link I came from

**Referrer (a registered guest)**

- As a registered guest, I get my own short link right after registering, and I share it on WhatsApp in one tap
- As a referrer, I see how many friends have joined through my link

**Admin (peakst8 team)**

- As an admin, I create links for any destination, disable abusive links, and see every link on `ps8.club`
- As an admin, I import our existing Dub links so nothing breaks when we move the domain

## 4. Screens

All screens are in Manage Event unless noted.

> **These screen descriptions and the prototype are indicative, not final designs.** Build the real screens with the **peakst8 design system**, matching the best in the industry for each flow: **Dub.co** for links, **Luma** for event insights and referrals, and **Google's Campaign URL Builder** for UTMs. Don't copy Dub's code or assets (see §14).

What already exists in our code (UTM fields on registration, the share modal's UTM links, festival coupon referrals) is listed in the [product note, section 4](README.md#4-what-already-exists-in-our-code).

### 4.1 Overview: Links section

- **Where:** the Overview tab, under the event card. This is where hosts create and manage links. All analytics are in Insights (§4.3, §4.4)
- **Shorten bar** (as on dub.co/links): "Destination URL" filled in with the event link, then **Shorten link**, which opens the create modal
- **Shows:** a row per link with the short link, an arrow to the destination, tags, title or note, created date and creator. On the right: **clicks**, **registrations** and **paid**
- **Top bar:** search (slug, title, destination, tag), filters (tag, source, medium, created by, has expiry or password), sort (created, clicks, registrations, paid), **Create link**
- **Row actions:** Copy, QR, Edit, Duplicate, Archive, Disable (admin), Delete (only if the link has 0 clicks)
- **Summary strip:** total clicks, unique clicks, registrations from links, paid, conversion
- **States:** loading skeleton; archived toggle; "No links match these filters"
- **Empty state:** the event's link with Copy, one line on why, and **Create your first link**

### 4.2 Create or edit link (modal)

- **Left column:**
  - Destination URL, filled in with the event link and editable within the allowlist
  - Short link: `ps8.club/` plus a slug. A random 7-character slug is suggested; regenerate or type your own; live availability check
  - Folder: this event (default) or the event series
  - Tags: pick one or create one with a colour
  - Note (only the team sees it)
- **UTM builder** (Google's fields plus Dub's; naming rules and standard values in the [product note, section 3](README.md#3-how-we-build-utm-parameters)): template picker, source (required for campaign links, with quick picks), medium, campaign, term, content, `utm_id`, `ref`. **Save as template** stores the set for the club. Fields already in the destination are parsed into the builder
- **Right column, two tabs:**
  - **QR code:** live preview, three colours, peakst8 logo in the centre (on/off), PNG and SVG download
  - **Link preview:** title, description and image shown on WhatsApp, Instagram and LinkedIn. Defaults to the event's title and poster
  - Below both: a live **short link** and **full URL**, each with Copy
- **Options:** expiry date and time plus an "after expiry, go to" URL; password; comments. Device targeting, geo targeting and A/B test are shown greyed out with a "Later" label
- **Actions:** Create link / Save changes; Cancel
- **Validation:**
  - Slug: 3 to 40 characters, `a-z 0-9 -`, not reserved, not taken
  - Destination: https and on the allowlist
  - Expiry must be in the future
- **States:**
  - Editing a link with clicks warns that changing the destination or UTMs only affects future clicks
  - The slug can't be changed once a link has clicks

### 4.3 Insights: link analytics

- **Where:** Manage Event → **Insights → Links**. Clicking a link's numbers in the Overview Links section opens it here. Overview is for creating and managing links; every chart lives in Insights

- **Header:** short link, destination, Copy, QR, Edit, date range (24h, 7d, 30d, 90d, all)
- **Funnel:** clicks → unique clicks → registrations → paid → revenue, with conversion
- **Chart:** clicks over time (unique and total), with registrations overlaid
- **Breakdowns** (tabs, each a ranked bar list): countries, devices, browsers, OS, referrers, link vs QR
- **Events stream** (as in Dub): live list of clicks, registrations and payments for this link, with time, event, device and country
- **Registrations list:** latest guests through this link, with status, linking to the guest card
- **Empty state:** "No clicks yet. Share the link to start counting."

### 4.4 Insights: traffic sources and referrals

- **Insights tab layout:** Overview · Traffic sources · Links (§4.3) · Referrals. All UTM, link and referral analytics for the event live here

- **Traffic sources:**
  - Group by source, medium, campaign, term, content or link
  - Columns: visits (if v1), registrations, paid, revenue, conversion
  - Includes a "Direct / none" row
- **Ad clicks:** registrations with `gclid` (Google Ads), `fbclid` (Meta) and `li_fat_id` (LinkedIn)
- **Referrals:**
  - Guest referral count, paid through referrals, share of all registrations
  - **Top referrers:** guest name, link clicks, friends registered, friends paid
- **Empty state:** "No tagged registrations yet. Create a campaign link or share your event link with UTMs."

### 4.5 Guest card: attribution block (Athletes → guest sidebar)

- Source, medium, campaign, term, content, `utm_id`
- Ad click ID present (Google, Meta, LinkedIn)
- Short link used, referred by (guest name), landing referrer, first and last tagged visit
- "Direct" when nothing was captured

### 4.6 Guest share view (after registering)

- **On the registration success screen, the ticket page and the confirmation email:** "Bring your crew"
- Their personal link `ps8.club/r/<code>`, with Copy, Share to WhatsApp and native Share
- "N friends joined through your link"
- Hidden when the host turns referrals off, or the guest has no ticket yet (pending approval or payment)

### 4.7 Redirect pages (public, on `ps8.club`)

- **Password:** event name, password field, Continue. A wrong password shows "That password didn't work"
- **Expired:** "This link has expired", with a button to the event page, unless a fallback URL is set
- **Disabled or not found:** "This link isn't active", with a button to peakst8

## 5. Data model

New tables, plus columns on `Registration` (Prisma, `peakst8-backend`). Field names are ours. Dub's schema was used only to check feature coverage.

```prisma
model ShortLink {
  id              String    @id @default(uuid()) @db.Uuid
  domain          String    @default("ps8.club")
  slug            String                       // stored lowercase
  destinationUrl  String                       // includes UTMs
  title           String?
  note            String?
  eventId         String?                      // null = admin link
  event           Event?    @relation(fields: [eventId], references: [id])
  utmSource       String?
  utmMedium       String?
  utmCampaign     String?
  utmTerm         String?
  utmContent      String?
  utmId           String?
  utmRef          String?                      // `ref`, as in Dub
  folderId        String?   @db.Uuid           // null = the event's own folder
  previewTitle    String?                      // custom link preview; null = event title
  previewDescription String?
  previewImageUrl String?                      // null = event poster
  qrColor         String    @default("#0b0b0e")
  qrLogo          Boolean   @default(true)
  expiresAt       DateTime?
  expiredUrl      String?
  passwordHash    String?                      // bcrypt
  disabledAt      DateTime?                    // admin kill switch
  isArchived      Boolean   @default(false)
  clickCount      Int       @default(0)        // non-bot
  uniqueClickCount Int      @default(0)
  lastClickedAt   DateTime?
  createdById     String    @db.Uuid
  tags            ShortLinkTagOnLink[]
  clicks          LinkClick[]
  registrations   Registration[]
  updatedAt       DateTime  @updatedAt
  createdAt       DateTime  @default(now())

  @@unique([domain, slug])
  @@index([eventId, isArchived, createdAt])
  @@map("short_link")
}

model UtmTemplate {
  id          String   @id @default(uuid()) @db.Uuid
  clubId      String
  name        String                         // "Instagram organic"
  utmSource   String?
  utmMedium   String?
  utmCampaign String?
  utmTerm     String?
  utmContent  String?
  utmRef      String?
  createdAt   DateTime @default(now())

  @@unique([clubId, name])
  @@map("utm_template")
}

model LinkClickDaily {
  // Click history imported from Dub (and later, rollups of old LinkClick rows)
  shortLinkId String   @db.Uuid
  day         DateTime @db.Date
  dimension   String                         // "total" | "country" | "device" | "referrer"
  key         String                         // e.g. "IN", "mobile", "instagram.com"; "all" for total
  clicks      Int
  source      String   @default("dub")       // "dub" | "rollup"

  @@id([shortLinkId, day, dimension, key])
  @@map("link_click_daily")
}

model ShortLinkFolder {
  id        String   @id @default(uuid()) @db.Uuid
  clubId    String
  seriesId  String?                          // folder for an event series
  name      String
  createdAt DateTime @default(now())

  @@map("short_link_folder")
}

model ShortLinkTag {
  id        String   @id @default(uuid()) @db.Uuid
  eventId   String?                            // tags are per event in v1
  name      String
  color     String                             // one of a fixed palette
  links     ShortLinkTagOnLink[]
  createdAt DateTime @default(now())

  @@unique([eventId, name])
  @@map("short_link_tag")
}

model ShortLinkTagOnLink {
  shortLinkId String @db.Uuid
  tagId       String @db.Uuid
  // relations omitted
  @@id([shortLinkId, tagId])
  @@map("short_link_tag_on_link")
}

model LinkClick {
  id             BigInt   @id @default(autoincrement())
  shortLinkId    String?  @db.Uuid
  referralCodeId String?  @db.Uuid
  clickedAt      DateTime @default(now())
  trigger        CLICK_TRIGGER                 // LINK | QR
  country        String?                       // ISO-2 from CF-IPCountry
  deviceType     String?                       // mobile | desktop | tablet
  browser        String?
  os             String?
  referrerHost   String?                       // host only, never the full URL
  isBot          Boolean  @default(false)
  isUnique       Boolean  @default(false)      // first click per visitor per link per 24h
  visitorHash    String                        // HMAC(ip + UA, daily salt)

  @@index([shortLinkId, clickedAt])
  @@index([referralCodeId, clickedAt])
  @@map("link_click")
}

enum CLICK_TRIGGER { LINK QR }

model ReferralCode {
  id             String   @id @default(uuid()) @db.Uuid
  code           String   @unique              // 6 chars, base32 without look-alikes
  eventId        String
  registrationId String   @unique @db.Uuid     // the referrer's registration
  userId         String   @db.Uuid
  clickCount     Int      @default(0)
  referrals      Registration[] @relation("ReferredBy")
  createdAt      DateTime @default(now())

  @@index([eventId])
  @@map("referral_code")
}

// Registration: add
//   utmTerm, utmContent, utmId          String?   (utmSource/Medium/Campaign already exist)
//   gclid, fbclid, liFatId              String?
//   landingReferrer                     String?   (host only)
//   shortLinkId                         String?   @db.Uuid -> ShortLink
//   referredByCodeId                    String?   @db.Uuid -> ReferralCode ("ReferredBy")
//   attributionTouchedAt                DateTime? (time of the tagged visit used)
//   @@index([eventId, shortLinkId])
//   @@index([eventId, referredByCodeId])
// Event: add  referralsEnabled Boolean @default(true)
```

- **Campaigns** are the `utm_campaign` value on links and registrations. There's no separate table in v1. A `Campaign` entity with a budget and dates can come later
- **Retention:**
  - Non-bot `LinkClick` rows are kept 13 months, then rolled up into daily counts
  - Bot rows are kept 30 days for debugging

## 6. APIs

Host routes use `requiredRBAC(['HOST'])` plus the event-host check that Manage Event already uses. Admin routes use `ADMIN`.

### 6.1 Links

| Method | Route | Request | Response |
|---|---|---|---|
| `GET` | `/event/:id/links` | `?search&tagIds&source&archived&sort&page` | `{ items: [{ id, shortUrl, slug, destinationUrl, title, tags, utm, clickCount, uniqueClickCount, registrations, paid, revenue, expiresAt, hasPassword, isArchived, createdAt, createdBy }], total }` |
| `POST` | `/event/:id/links` | `{ destinationUrl?, slug?, title?, note?, utm: { source, medium?, campaign?, term?, content?, id?, ref? }, tagIds?, folderId?, preview?: { title, description, imageUrl }, qr?: { color, logo }, expiresAt?, expiredUrl?, password? }` | `201 { link }`. `409` if the slug is taken. `422` with field errors |
| `PATCH` | `/event/:id/links/:linkId` | any create field except `slug` once clicked; `isArchived?` | `{ link }` |
| `DELETE` | `/event/:id/links/:linkId` | | `204`. `409` if the link has clicks (archive it instead) |
| `GET` | `/links/slug-available?slug=` | | `{ available, reason?, suggestion? }` |
| `GET` | `/event/:id/links/:linkId/analytics` | `?interval=24h\|7d\|30d\|90d\|all&groupBy=timeseries\|country\|device\|browser\|os\|referrer\|trigger` | `{ totals: { clicks, uniqueClicks, registrations, paid, revenue }, rows: [{ key, clicks, uniqueClicks }] }` |
| `GET` | `/event/:id/link-tags` / `POST` same | `{ name, color }` | `{ tags }` / `{ tag }` |
| `GET` | `/event/:id/links/:linkId/events` | `?limit=50&before` | `{ items: [{ at, type: click\|registration\|paid, device, browser, country, trigger, registrationId? }] }` |
| `GET` | `/club/:clubId/utm-templates` / `POST` same | `{ name, utm }` | `{ templates }` / `{ template }` |
| `GET` | `/club/:clubId/link-folders` / `POST` same | `{ name, seriesId? }` | `{ folders }` / `{ folder }` |
| `POST` | `/admin/links` / `PATCH /admin/links/:id` | same as host, any destination, plus `disabled` | `{ link }` |

### 6.2 Attribution and Insights

| Method | Route | Request | Response |
|---|---|---|---|
| `POST` | `/registration/:categoryId/register` and `/request-approval` (existing) | body gains `attribution: { utmSource, utmMedium, utmCampaign, utmTerm, utmContent, utmId, gclid, fbclid, liFatId, landingReferrer, shortLink, referralCode, touchedAt }` | unchanged |
| `GET` | `/analytics/:id/sources` | `?groupBy=source\|medium\|campaign\|term\|content\|link&interval` | `{ rows: [{ key, visits?, registrations, paid, revenue, conversion }], adClicks: { google, meta, linkedin } }` |
| `GET` | `/analytics/:id/referrals` | `?limit=10` | `{ totals: { referrals, paid, share }, top: [{ registrationId, name, clicks, registrations, paid }] }` |
| `GET` | existing registration detail and athlete list reads | | gain an `attribution` object |

### 6.3 Referrals

| Method | Route | Request | Response |
|---|---|---|---|
| `GET` | `/registration/:registrationId/referral` | (owner only) | `{ shortUrl, code, friendsJoined }`. Creates the code on first call if allowed |
| `PATCH` | `/event/:id` (existing) | `{ referralsEnabled }` | unchanged |

### 6.4 Public redirect (host `ps8.club`)

| Method | Route | What it does |
|---|---|---|
| `GET` | `/:slug` | 302 to the destination, or shows the password, expired or not-found page |
| `GET` | `/r/:code` | 302 to the event page with `utm_source=referral&utm_medium=guest-share&ps8_ref=<code>` |
| `POST` | `/:slug/unlock` | `{ password }`. Sets a signed cookie for that slug, then 302 |
| `GET` | `/` | 302 to `peakst8.club` |

## 7. Redirect and attribution flow

**Click (on `ps8.club`)**

1. The request reaches the backend through Cloudflare. The route matches on `Host: ps8.club`
2. Look up the slug: Redis `sl:<slug>` (5-minute TTL, cleared on every edit), falling back to Postgres
3. If the link is disabled, missing or archived → not-found page. Expired → `expiredUrl` or the expired page. Password set and no valid unlock cookie → password page
4. Build the target:
   - Start from the destination URL (which already holds its UTMs)
   - Merge in every query parameter on the incoming request. On a conflict the incoming value wins (Dub behaves the same way), so `?utm_content=story-2` can override one post
   - Add `ps8_link=<slug>`. For QR codes, the encoded URL is `ps8.club/<slug>?qr=1`; `qr` is dropped from the target
   - Parameters such as `_gl`, `gclid` and `fbclid` pass through untouched
5. Respond `302` with `Cache-Control: no-store` and `Referrer-Policy: strict-origin-when-cross-origin`
6. After responding, queue a click job (BullMQ) with the link id, time, `CF-IPCountry`, User-Agent, Referer host and trigger. The redirect never waits on a database write

**Click worker**

- Parses the user agent into device, browser and OS
- Flags bots (UA list, plus link-preview crawlers such as WhatsApp, facebookexternalhit, Twitterbot and Slackbot)
- Computes `visitorHash` and `isUnique`
- Writes `LinkClick`, then increments the counters on non-bot clicks

**Landing (event page or embedded checkout)**

- Read `utm_*`, `gclid`, `fbclid`, `li_fat_id`, `ps8_link`, `ps8_ref` and `document.referrer` (host only)
- If any are present, write the first-party cookie `ps8_attr_<eventId>`: JSON, 30 days, `SameSite=Lax`
- **Last tagged touch wins:** a later visit with tags replaces the cookie, and an untagged visit leaves it alone
- Embedded ticketing: the SDK reads the host page's URL parameters and `data-ps8-utm-source`, and passes them to checkout

**Registration**

- The payload builder sends `attribution` from the URL first, falling back to the cookie (covers OTP, login and page changes)
- The backend:
  - Trims each value and caps it at 200 characters
  - Resolves `shortLink` to `shortLinkId` only if the link belongs to the same event
  - Resolves `referralCode` to `referredByCodeId` only if it's on the same event, the referrer's registration is ticketed, and it isn't the same user
- Attribution is written once, at registration create, and never overwritten by later steps (approval, payment)
- Squad members inherit the captain's attribution

**Bot filtering**

- Bot clicks are stored with `isBot = true` and excluded from every count
- Registrations are always real people, so they're never filtered

## 8. Analytics definitions

| Metric | Definition |
|---|---|
| **Click** | A non-bot request to a short link that redirected (including after a password unlock) |
| **Unique click** | The first click per `visitorHash` per link in a rolling 24 hours |
| **Visit** | An event page view carrying that source (PostHog `$pageview` with UTMs) |
| **Registration** | A non-deleted registration attributed to the link or source, in any status |
| **Paid** | An attributed registration at `TICKET_GENERATED`. On free events this is labelled **Confirmed** |
| **Revenue** | Captured payment amounts on paid registrations, in INR, net of refunds |
| **Conversion rate (link)** | Paid ÷ unique clicks |
| **Registration rate (link)** | Registrations ÷ unique clicks |
| **Conversion rate (source in Insights)** | Paid ÷ visits. Shown as "–" if visits aren't available |
| **Referral** | A registration with `referredByCodeId`. **Referral paid** is that registration at `TICKET_GENERATED` |
| **Direct / none** | A registration with no UTM, short link or referral |

- All counts are per event; time ranges are in IST
- Click counts can lag registrations by up to 1 minute (queue)

## 9. Non-functional

**Speed and uptime**

- Redirect server time p95 under 50 ms and p99 under 150 ms on a cache hit
- Redirect uptime 99.9%. If Postgres is down, cached slugs keep working, and unknown slugs go to the not-found page
- Click queue backlog clears within 1 minute at 50 clicks a second

**Abuse and spam**

- Only hosts (for their own events) and admins can create links
- Host destinations are limited to peakst8 domains and the club's own registered website domains. Admins can use any https URL. `javascript:`, `data:` and `http:` are always blocked
- Creation is rate limited to 60 links an hour per host
- Slug reserved list (`admin`, `api`, `app`, `r`, `event`, `login`, `club`, `help`, `www`…) plus a profanity list
- Admin kill switch (`disabledAt`). Cloudflare rate limiting on the redirect host
- Google Safe Browsing check on create (later)

**Privacy**

- Raw IP addresses are never stored. `visitorHash` is an HMAC with a salt that rotates daily, so visitors can't be followed across days
- No full user-agent strings or full referrer URLs are stored: only parsed fields and the referrer host
- `ps8.club` sets no cookies except the password unlock cookie
- Only that event's hosts and peakst8 admins can see click and attribution data
- Retention as in §5. The privacy policy must cover click analytics and attribution (human owner, see §13)

**Quality**

- `bun run check` passes; unit tests for parameter merging, slug rules, the last-touch rule and metric queries

## 10. Exports and webhooks

**CSV and Google Sheet columns**

- New columns: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_id`, `gclid`, `fbclid`, `li_fat_id`, `landing_referrer`, `short_link`, `referred_by`
- The CSV download is `/event/:id/download-csv`; the Sheet sync uses `getEventRegistrationsForExport`

**API and webhooks**

- Host API: every registration read carries `attribution` (our version of Luma's `attribution_params`)
- Webhooks: peakst8 has no host webhooks today. When it does, `registration.created` and `registration.paid` carry `attribution`
- Later: link analytics CSV export, and a `link.clicked` webhook

## 11. Acceptance criteria

**UTM tracking**

- [ ] Open the event page with all six UTMs plus `gclid`, log in by OTP, and register: the registration stores all of them
- [ ] A tagged visit, then an untagged visit, then registering keeps the tagged values
- [ ] Two tagged visits: the second one's values are stored
- [ ] Embedded checkout on a club site with `?utm_source=x` stores `x`. `data-ps8-utm-source="y"` overrides it
- [ ] Squad members get the captain's attribution
- [ ] CSV and Google Sheet show the new columns. The guest card shows the attribution block

**Insights**

- [ ] Totals across any group-by equal the event's total registrations, including "Direct / none"
- [ ] Paid and revenue match the payments report for the same period

**Shortener**

- [ ] Creating a link with a custom slug works. A taken, reserved or invalid slug is refused with a reason
- [ ] `ps8.club/<slug>?foo=1` lands on the destination with every UTM, `foo=1` and `ps8_link`
- [ ] A QR scan is counted as a QR click
- [ ] An expired link goes to its fallback URL. A password link asks once, then remembers the unlock for that slug
- [ ] A disabled link shows the not-found page within 5 minutes of disabling
- [ ] A WhatsApp link preview fetch is not counted as a click
- [ ] The analytics page totals match the list's counts. Registrations through the link appear in its funnel
- [ ] Destinations outside the allowlist are refused for hosts
- [ ] Imported Dub links redirect exactly as before the DNS move
- [ ] Every active Dub link exists in our app; imported click totals per link match Dub's export and show in Insights marked "from Dub"

**Referrals**

- [ ] A ticketed guest sees their `ps8.club/r/<code>` link on the success screen, the ticket page and the email
- [ ] A friend who registers through it is credited to the referrer. Self-referral isn't credited
- [ ] Top referrers in Insights match the counts on each referrer's share view
- [ ] Turning referrals off hides the share view and stops new credits

## 12. Open questions

- Who owns the current `ps8.club` Dub workspace, and how many live links does it hold?
- Redirect in the backend, or a Cloudflare Worker with KV? (v1 proposal: backend plus Redis)
- Allowlist for host destinations: only peakst8 plus the club's site, or any https URL after review?
- Should referrals be on by default for approval-based events?
- Should host links ever point outside the event (club page, store)?
- Should attribution be shown to club co-hosts with limited roles?

## 13. How we build it with agentic coding

Small, independent tasks, each with a written spec, tests and clear dependencies. Jijin hands each one to a Claude Code agent and reviews the pull request. Interfaces are agreed first, so the UI and backend can run in parallel.

**What a human owns (Jijin, plus TBD owners)**

- **H1. Data model review:** sign off §5 before T1 merges
- **H2. Domain and DNS:**
  - Export the Dub links
  - Move `ps8.club` to Cloudflare and point it at the backend
  - Cut over after T12 verifies the imported links
- **H3. Privacy rules:** confirm hashing and retention, and update the privacy policy
- **H4. Review gates:** every PR on the redirect path (T2) and on registration (T6)

**Step 0: research Dub.co before anything else (engineering and design, 2–3 days)**

- Use Dub's free plan hands-on: links, UTM builder, QR, tags, expiry, password, analytics, on phone and desktop
- Read Dub's docs and API reference; skim the repo for the data model (reference only, §14)
- Compare with Luma's Insights and referrals
- Output: a research doc in the thread (copy / change / drop, with screenshots). The prototype and T0 start only after it's reviewed

**Ways of working**

- **Contract first:** T0 writes the zod DTOs and response types for §6, so every other task builds against them
- One task, one branch, one PR. The agent runs `bun run check` and the task's tests before asking for review
- Point agents at this spec, `ai-context/` and the existing patterns (Coupons tab, analytics repository), never at Dub's source

| # | Task | Spec | Acceptance tests | Depends on | Owner |
|---|---|---|---|---|---|
| T0 | API contracts | zod DTOs and types for every route in §6 | Typecheck; DTO unit tests for slug and URL rules | — | Jijin + agent |
| T1 | Schema and migration | Models in §5, indexes, `Registration` columns, `referralsEnabled` | Migration runs up and down on a copy of staging | H1 | Jijin + agent |
| T2 | Redirect service | §6.4 and §7 click steps: host match, Redis cache, param merge, 302, password, expired and not-found pages, queue a job | Parameter merge table tests; p95 under 50 ms in a load test; no DB write on the request path | T1 | Agent, H4 review |
| T3 | Click worker and link analytics | UA parse, bot flag, `visitorHash`, unique rule, counters, the analytics endpoint | Fixture UAs → device, browser, OS; bots excluded; totals match | T1, T2 | Agent |
| T4 | Links CRUD and tags | §6.1, slug rules, allowlist, rate limit, Redis invalidation on edit | API tests for 201, 409 and 422, allowlist refusal, archive and delete rules | T0, T1 | Agent |
| T5 | QR codes | Client-side QR (PNG and SVG) encoding `?qr=1`; download | Snapshot test; decoded QR equals the short URL | T0 | Agent |
| T6 | UTM capture and registration fields | Cookie module, payload builder fallback, backend DTO and repository writes, squad inheritance, embed SDK forwarding | §11 UTM tracking checks as Playwright and API tests | T0, T1 | Agent, H4 review |
| T7 | Insights queries | `/analytics/:id/sources` and `/referrals`; PostHog visits if cheap | Group totals equal event totals; paid and revenue match payments | T1, T6 | Agent |
| T8 | Exports and API reads | CSV and Sheet columns; `attribution` on registration reads | Export snapshot tests | T6 | Agent |
| T9 | Links UI (Overview tab) | §4.1 and §4.2 on mocked T0 contracts, then wired | Component tests; manual review against the prototype | T0 (mocks), then T3, T4, T5 | Agent |
| T10 | Insights UI and guest card | §4.3, §4.4 and §4.5 (Insights tabs: Overview, Traffic sources, Links, Referrals) | Component tests; totals render as the API returns them | T7 | Agent |
| T11 | Referral links | Code on ticketing, `/r/:code` redirect, attribution, §4.6 share view and email line, toggle | §11 referral checks | T2, T6 | Agent |
| T12 | Dub import | Script that reads Dub's export (CSV or API): creates matching `ShortLink` rows (same slug and destination, attached to an event or listed as unassigned) and loads click history into `LinkClickDaily` | Every imported slug resolves to the same destination; imported click totals match Dub's per link | T1, T4 | Agent, H2 |

**Rough timeline (with agents running in parallel and Jijin reviewing)**

- **Days 1–3:** Step 0 research (engineering and design), then the prototype review
- **Go-live is the week of Mon 7 Dec 2026** for the festival and community links, so the plan is cut in two:
- **Thu 3 – Fri 4 Dec:** H1 (data model sign-off), T0, T1, Dub export
- **Mon 7 – Wed 9 Dec (go-live cut):** T2, T3, T4, T5, T6, T9 and the links part of T7/T10, T12
- **Thu 10 Dec:** H2 DNS switch and link check. Festival links are created in the app from here on
- **Week of 14 Dec (fast follow):** T8, T11, the rest of T7/T10, link preview, templates, folders, events stream, expiry and password
- **V2:** separate admin app for links outside events

## 14. Licence note: Dub is AGPL-3.0

- Dub ([github.com/dubinc/dub](https://github.com/dubinc/dub)) is open source under AGPL-3.0
- We use it only as a **reference for features and interaction patterns**: what a link has (expiry, password, tags, folders, device and geo targeting, previews, A/B tests) and how the list, the create modal and the analytics page behave
- **Don't copy its code, schema text, UI components or assets.** Copying AGPL code into our backend or frontend would oblige us to publish our source
- Agents building this get this spec, not Dub's repository
