# Club Bio: research and full scope

> **This is indicative.** It's based on the research we've done so far: 13 club bios and what rivals show on their own sites and help pages. Hansel to double-check it, dig deeper and fill any gaps. "Club Bio" is a working name.

**One link a club puts in its bios (Instagram first, but any social profile), where people can book, join, sign up or ask for a call.** It replaces the club's Google Forms, payment links and Linktree. This is V2 of [Club Onboarding](https://peakst8-basecamp.github.io/product-notes/onboarding-clubs/): V1 gets a club its page, V2 gives it a reason to use that page every week.

**Owner:** Hansel, end to end · **Status:** Draft · **Updated:** 31 Dec 2026 · [Prototype](https://peakst8-basecamp.github.io/product-notes/club-page/prototype/)

## 1. The short version

- **The number:** how many clubs have a working peakst8 page or link in any of their bios.
- **The problem:** clubs run their business from that one link. It leads to Google Forms, Tally, payment pages, WhatsApp and events that ended months ago.
- **The bet:** nobody switches for a nicer list of links. They switch if the page does the work: fills the session, takes the payment, collects the lead, and tells them when a link is dead.
- **The look:** the best-looking page a club has ever had, in the club's own colours. It doesn't use our current design system.
- **The good news:** most of the engine is built. The main gaps are **forms that aren't tied to an event**, **one place to see every lead**, and **the link check**.

## 2. What clubs do today

We looked at thirteen bios on 31 Dec.

| Club | What's in the bio | What we found behind it |
| --- | --- | --- |
| **HYFIT** (gym) | Instagram's link list | 3 Google Forms: yearly plan + gift, call back, lucky draw |
| **EST Club** (gym) | Instagram's link list | 1 Google Form, 1 peakst8 event |
| **CrossFit 9one** (gym) | Instagram's link list | Own website, a Razorpay page, and **2 dead links: our CHAD event from 8 Nov 2025 and a closed Google Form from June** |
| **5AM Social** (run club) | Instagram's link list | A Razorpay page (₹200 for a run), a WhatsApp channel |
| **Stride** (run club) | Instagram's link list | Strava club (7,796 members), a race sign-up, a WhatsApp community |
| **Brews & Shoes** (run club, 38.9k followers) | One link | Its Strava club (4,216 members). Nothing else |
| **Main Mission** (run club) | Instagram's link list | Own website with events, a Google Form and a Tally form for hiring, a brand discount code |
| **Bhag** (run club, 101k followers) | Instagram's link list **and** Linktree | Own website for runs, District for the big event, a store, YouTube, WhatsApp, two brand codes |
| **TheGymCollective** (lifting club) | Instagram's link list | WhatsApp channel, a merch shop, **a Sunday run on Luma** |
| **KnoxFit** (gym) | Instagram's link list | A good website, and a Razorpay page for a Christmas workout that was over 5 days ago |
| **56 Run Club** (run club) | clik.club | 2 Google Forms, an Offlyn event, an Ultrahuman offer. **Nothing on peakst8, though they host with us** |
| **Ergman** (race) | Linktree | Own website, rule book, 2 WhatsApp links |
| **Pin High Society** (golf) | brand.page | Instagram and SweatPals |

### Four kinds of club

**1. No website, so forms do everything** (HYFIT, EST Club, 5AM Social, 56 Run Club). Easiest to win. We replace the forms.

![HYFIT: three Google Forms in one bio](img/bio-hyfit.png)

![5AM Social: a payment page used as an event ticket](img/bio-5am.png)

**2. Own website, and still using forms** (Main Mission, Bhag, KnoxFit). Taking payments online is easy to set up now, so they built their own event pages. The rest still spills over into Tally, Google Forms, District and Linktree.

![Main Mission: own website, Google Form, Tally and a discount code](img/bio-mainmission.png)

![Bhag: District, Linktree and three runs pasted in by hand](img/bio-bhag.png)

*Bhag adds each Mumbai run to the bio by hand. Main Mission's "Upcoming events" page showed two events on 31 Dec, both already over.*

We don't ask these clubs to drop their website. Our page sits in the bio, shows what's next, and links to their site where they want it to.

**3. Set up once, then forgotten** (CrossFit 9one). Two of its four links go nowhere.

![CrossFit 9one: two of four links are dead](img/bio-crossfit9one.png)

*The CHAD link is ours. It has opened a page saying "Registration Closed" for more than a year.*

**4. Strava is the home** (Brews & Shoes, Stride). The club runs every week and sends everyone to Strava.

![Brews & Shoes: Strava is the only link](img/bio-brews.png)

*Without a Strava account, you can't see when the next run is: Strava asks you to sign up first. Our page shows Sunday's run to anyone, then points them to Strava.*

**On a link page already** (56 Run Club on clik.club, Ergman on Linktree):

<p><img src="img/bio-56.jpg" alt="56 Run Club on clik.club" width="48%" style="width:48%;display:inline-block;vertical-align:top"> <img src="img/bio-ergman.jpg" alt="Ergman on Linktree" width="48%" style="width:48%;display:inline-block;vertical-align:top"></p>

### What this tells us

1. **What we replace is behind the links.** Only two of the thirteen use Linktree. Instagram already gives everyone a list of links.
2. **Being onboarded isn't the same as being used.** 56 Run Club hosts with us and its bio sends people elsewhere.
3. **Links go stale and nobody notices.** Instagram doesn't warn a club that a link is dead. We can.
4. **Brands are already in the bio.** Main Mission, Bhag and 56 Run Club all give space to a partner offer. None of them can easily show the brand what it did.
5. **We lose track of our own traffic.** EST Club's peakst8 link was tagged for WhatsApp and pasted into Instagram, so those visits are likely counted as WhatsApp. The page should work out the source by itself.

## 3. Who we're up against

| | What they do well | Where we win |
| --- | --- | --- |
| **Google Forms** | Free, familiar, two minutes to make | Leads in one list, a status for each, one tap to WhatsApp |
| **Luma** | One-screen listing, 40+ themes, looks great | Paid events in India. Luma can't pay a host with an Indian Stripe account |
| **Linktree** | Known everywhere, quick, has forms | Real sessions, plans and spots left, for a club and not a creator |
| **clik.club** | Built for India, UPI, already used by a run club | It's a creator store. No venues, training or leaderboards on its site |
| **Sceene** | Closest rival: one link, UPI, QR check-in, 25+ guides for organisers | Memberships, leaderboards, training, and athletes who find you in Discover |
| **JoinRun** | Run club sign-ups, attendance, connects to most trackers | Gyms and hybrid training, not only running |
| **athl.link** | Free club pages, members show the club on their own page | Booking and payment on the page itself |

**The one thing a link page can't do is send a club new people.** We can: the same page shows up in Discover, next to the races athletes are training for.

**One idea to borrow:** athl.link lets members show their club on their own profile. Every member then advertises the club.

### How Linktree makes money

- **Mostly subscriptions.** In India: ₹405, ₹740 or ₹1,450 a month, less if paid yearly ([pricing](https://linktr.ee/s/pricing), 31 Dec). It's adding selling, courses and sponsored links on top.
- **What the free plan leaves out:** analytics start on Starter, removing the Linktree logo on Pro, downloading your data on Premium.
- **Size:** 70 million+ users by its own count. Valued at $1.3 billion in 2022, when it [declined to share revenue](https://techcrunch.com/?p=2284606). A [third-party report](https://valueforstartups.in/linktree) puts 2023 at about $42.8 million in revenue and a $61.6 million loss. We couldn't confirm that.
- **What it means for us:** a page of links is hard to charge for. Bookings and memberships are where the money moves, and we already run those.

## 4. What we're building

### Two side projects that go with this

**1. [Easy listing: get clubs off Luma](https://github.com/peakst8-Basecamp/product-notes/blob/main/club-page/EASY-LISTING.md). Ship this first, by 8 Jan.** Clubs list on Luma because it takes a minute and looks good. We have themes, copying and payments already, but they sit behind a long form. One screen, themes up front, templates, and paste a Luma link to move. It doesn't wait for the club page.

**2. [Club websites](https://github.com/peakst8-Basecamp/product-notes/blob/main/club-page/CLUB-WEBSITES.md). A way to win clubs.** We build five clubs a brilliant website that runs on peakst8 bookings, and get them paid from day one.

![Today the link sends people away; in V2 the page does the work](club-page.svg)

### Everything clubs use a bio for, in one page

| What the club wants | Today | On the club page | When |
| --- | --- | --- | --- |
| **Fill a session** | Own site, Razorpay, a new link each week | Next session on top, with spots left and a book button. Adds and removes itself | V2.0 |
| **Move people to WhatsApp or Strava** | Plain link | A button | V2.0 |
| **Promote a big event sold elsewhere** | District, own site | A button with an end date | V2.0 |
| **Show videos or a shop** | Linktree | A button with a picture | V2.0 |
| **Give out a brand code** | Text in the bio | Tap to copy, and a count to show the brand | V2.0 |
| **Sell a plan** | Google Form, then a call | Membership plans, paid on the page | V2.1 |
| **Get a lead or call back** | Google Form | Ready-made form, answers in one list | V2.1 |
| **Run a giveaway** | Google Form | Ready-made form with an end date | V2.1 |
| **Hire crew or coaches** | Google Form, Tally | Apply form with a portfolio link and file upload | V2.1 |
| **Collect for a cause** | Razorpay | Keep their link for now | Later |

### Link check: tell clubs when a link is wasting space

Each spot in a bio is worth something. The page looks at every link once a day and tells the club when one stops working.

| What we notice | What we do |
| --- | --- |
| A peakst8 event has ended | Take it down and show the next session instead |
| A Google Form is closed | Tell the club, and offer to replace it with ours |
| The link doesn't open | Hide it and tell the club |
| The title has a date that's passed ("Run, 3 January") | Ask if it's still needed |
| Nobody has tapped it in 30 days | Suggest moving it down or hiding it |

- **What we can't do:** change the links inside Instagram itself. This is one more reason to have a single link there: the club sets it once and we keep it fresh.
- **Fix now, before V2:** when someone opens a peakst8 event that's over, show that club's next session or its page, not just "Registration Closed". Old links are still in bios and people still tap them.
- **Use it to win clubs:** check a club's bio, then message them: "Two of your four links are dead. Here's a page that fixes itself."

### The look

**This page doesn't use our current design system.** It has to be good enough that a club wants to show it off.

- **It looks like the club, not like peakst8.** Colours come from their logo, with a poster style that suits a run club, a gym or a social club
- **It moves.** A route draws itself, a plate spins, a countdown runs to the next session
- **The next session is a ticket,** not a row in a list
- **Signing up gives you something to share:** your own bib with your number, ready for Instagram Stories
- **No design work for the club.** We set it up, they can switch style in one tap
- **Still fast and readable:** opens within 2 seconds on mobile data inside Instagram, with text that's easy to read in sunlight

The [prototype](https://peakst8-basecamp.github.io/product-notes/club-page/prototype/) shows three made-up clubs in three styles. It sets the bar; Hansel designs the real thing.

### For the club

- **A short address:** `ps8.club/clubname`
- **Buttons:** add, reorder, hide, set an end date. Any link works, including a form they already use
- **One list of leads:** who, from which button, and a status (New, Called, Joined, Not now). WhatsApp in one tap. Download as a sheet
- **An alert** for each new lead, and a short weekly summary with any dead links
- **Numbers:** visits, taps per button, codes copied, leads, joined

### What we have, what's new

| Piece | Where it is on 31 Dec |
| --- | --- |
| Club page, onboarding with an invite code | On staging, going live |
| `ps8.club` short links with click counts | Live for events. Needs a link per club |
| Events, tickets, payments, check-in | Live |
| Tickets on a club's own website | [Embedded Ticketing](https://peakst8-basecamp.github.io/product-notes/embedded-ticketing/) covers this |
| Memberships, perks, join questions | On staging, feedback open |
| Leaderboards, event photos | Live for events. Need a place on the club page |
| **Buttons, brand codes, club styles** | **New** |
| **Forms not tied to an event or plan, no login** | **New** |
| **Leads list, alerts, page numbers** | **New** |
| **Link check** | **New.** peakst8 events are the easy part, since we know when they end |

### Strava on the club page

Stride and Brews & Shoes put their Strava club in the bio, and HYROX gyms will soon do the same. A Strava button is part of V2.0. How we give clubs and runners more than Strava does (next run open to everyone, run counts, perks) is its own piece of work: [Strava and the club page](https://github.com/peakst8-Basecamp/product-notes/blob/main/club-page/STRAVA-CLUBS.md).

## 5. How a club switches

It has to take five minutes, or they'll stay where they are.

1. We ask for their Instagram and set the page up for them, with their logo, buttons and next session.
2. **Their existing links come across as they are.** Nothing breaks on day one.
3. They paste `ps8.club/clubname` into their bio.
4. We then replace one Google Form at a time, starting with the busiest.

**What to say depends on the club.** One gym told us its members are regulars, so "better than Google Forms" wouldn't interest them; the leaderboard, profiles and photos would.

- **Wants new people** (offers, call backs, giveaways): lead with the forms and the leads list
- **Mostly regulars** (weekly sims, a full floor): lead with the leaderboard and photos
- **Has its own website:** lead with the page that updates itself, and one list for everything that isn't an event
- **Lives on Strava:** lead with the next run, visible to people who aren't on Strava
- **Has dead links:** lead with the link check

## 6. The number

**Clubs with a working peakst8 page or link in any of their bios.** We check Instagram first, since that's where clubs send people

- **Counts:** a live `ps8.club` or `app.peakst8.club` link in the bio, checked on the 1st and 15th. A link to an event that's over doesn't count
- **Two levels:** *any peakst8 link*, and *the club page as the main link*. The second is the goal
- **Today, of the thirteen we checked:** 2 have a peakst8 link (EST Club and CrossFit 9one). 9one's is dead. None have a peakst8 page

| By | Clubs with the page in their bio (proposed) |
| --- | --- |
| 31 Jan | 10, starting with EST Club, 56 Run Club, CrossFit 9one and the gyms already in talks |
| 28 Feb | 30 |
| 31 Mar | 75 |

These targets are a starting guess. Hansel and Mahiyar set the real ones after checking the bios of the clubs on our list.

**Also watch:**

- Leads and bookings per club each week: is the page doing its job?
- Clubs that open their leads every week: are they coming back?
- *Must not get worse:* leads left on "New" for more than a day. An unanswered form is worse than no form

## 7. Phases

**First release: Wed 13 Jan, before HYROX Noida (proposed).** It covers V1, "Stop the leak" and V2.0. V2.1 follows by 29 Jan.

| Phase | What ships | Move on when |
| --- | --- | --- |
| **Side project · Easy listing** | One screen, themes, templates, move from Luma | A new host lists a run in under a minute |
| **V1 · Get a page** | Club page live for clubs, not only venues | A club can onboard without a call |
| **Now · Stop the leak** | Ended events point to the club's next session | No ended event is a dead end |
| **V2.0 · Get in the bio** | The new look, short address, buttons, brand codes, link check for peakst8 events, visits and taps | 10 clubs have it in their bio |
| **V2.1 · Replace the forms** | Forms (call back, offer, giveaway, apply, blank), leads list, alerts, link check for every link | 5 clubs have dropped a Google Form |
| **V2.2 · Bring them back** | Leaderboard and photos on the page, weekly summary, members show their club | Clubs open their leads every week |
| **Later** | Strava beyond a button, donations, import from Linktree, own web address, WhatsApp follow-ups, automatic giveaway draw | |

**Not doing:** a design editor, a website builder, courses or digital products, chat.

## 8. Hansel's list

**Check the research first (by Wed 6 Jan)**

- [ ] Open the 13 bios again. Links change every week
- [ ] Sign up to clik.club, Linktree, Sceene and Luma as a club. We've only read their public pages
- [ ] Check bios beyond Instagram: YouTube, Strava, WhatsApp and Google Maps
- [ ] Talk to 5 clubs. What would make them change their link? We haven't asked anyone yet
- [ ] Add what's missing, and correct what's wrong, in this file

**Then design and ship**

- [ ] Check the bios of the first 50 clubs with Mahiyar. Note what they use, what each link is for and which are dead
- [ ] Design the V1 club page with room for buttons at the top, so V2 doesn't mean a redesign. **V1 goes live without waiting for V2**
- [ ] Create the new look: three styles to start (run club, gym, social club), outside the current design system
- [ ] Design the V2 page: ticket, buttons, forms, the bib, a new club with no sessions yet
- [ ] Design the club side: buttons, dead-link alert, leads, numbers. Phone first, since that's where clubs will use it
- [ ] Show it to EST Club and 56 Run Club before it's built
- [ ] Agree build owners and dates with Shoumik (club page) and Jijin (links), and post them in Team Platform
- [ ] Test inside the Instagram app on iPhone and Android
- [ ] Set up the first 10 clubs with Mahiyar
- [ ] Post the number every Friday: clubs with peakst8 in their bio

## 9. Getting found

Clubs search for this, and Sceene already has 25+ guides answering them. Our edge is real examples from Indian clubs. The full plan, with twelve articles in order, is in [BLOG-PLAN.md](https://github.com/peakst8-Basecamp/product-notes/blob/main/club-page/BLOG-PLAN.md).

The page is marketing too. Each one carries a small "Get your club page" link at the bottom, which is how Linktree and clik spread.

## 10. To decide

| Question | Suggestion | Who |
| --- | --- | --- |
| What do we call it? | **Club Bio** for now: it says what it is. clik.club works because it's one short word plus .club, and we already have that with `ps8.club/yourclub`. Others to try: **Front Door**, **Tap In**, **Homebase**. Check nobody else uses it first | Hansel |
| Can someone send a form without an account? | Yes. Asking for a login loses the lead | Hansel, Shoumik |
| Who can get a page? | Keep invite codes until the first 30 are live, then open it up | Arvind |
| What does it cost a club? | Not decided. Don't quote anything to clubs yet | Arvind |
| Who owns the leads? | The club. The form says who gets the details and why. We don't contact them | Arvind |
| Giveaways | Get the rules checked first. A draw that needs a purchase to enter may count as a lottery | Arvind |
| Can we hide a dead link without asking? | Yes for ended peakst8 events and links that don't open. Ask for the rest | Hansel |
| How far does the new look go? | Club pages only for now. If clubs love it, it moves to event pages next | Arvind, Hansel |
| Fake or unsafe links | Clubs we've approved only, with a way to switch a page off | Shoumik |
