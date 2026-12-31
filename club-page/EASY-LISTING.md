# Easy listing: get clubs off Luma

**Side project, ship first.** It doesn't wait for the [club page](https://peakst8-basecamp.github.io/product-notes/club-page/) · **Target:** live by Fri 8 Jan 2027 (proposed) · **Updated:** 31 Dec 2026

**A club should be able to list Sunday's run on peakst8 in under a minute, and it should look better than Luma.** Today it can't.

![TheGymCollective: WhatsApp, merch and a Luma event](img/bio-gymcollective.png)

*TheGymCollective lists its Sunday mall run on Luma.*

## Luma has a big gap in India

- **Luma can't pay a host with an Indian Stripe account, and it doesn't support Razorpay** ([Luma help](https://help.luma.com/p/what-countries-can-i-accept-payments-from)). UPI only works if the host's Stripe account is outside India.
- So most Indian clubs can use Luma for free runs. The day they charge ₹200, they need Razorpay, a form or us.
- Where a host can take payments, Luma charges 5% on its free plan, plus Stripe's fee. Removing the 5% costs $59 a month, billed yearly ([pricing](https://luma.com/pricing)).

**The pitch:** as quick as Luma, and you can get paid.

## Why clubs still pick Luma

| | Luma | peakst8 today |
| --- | --- | --- |
| **Start** | One screen | Pick one of six event types, then a long form |
| **Who can list** | Anyone who signs in | Only a club we've onboarded |
| **Cover image** | Already there, change it if you like | You must upload one |
| **Themes** | 40+, picked on the first screen | **5 themes and 6 colours, already built.** You only see them after filling in the whole form |
| **Copy last week's event** | Yes | Yes |
| **Paid events in India** | No, with an Indian account | **Yes** |
| **Memberships, leaderboards, photos** | Memberships only | **Yes**, memberships are on staging |

**We're not far behind.** Most of this is moving what we have to the front.

## What we build

**1. One screen.** Name, date, place, price. Everything else has a sensible default and sits under "More options".

**2. Themes first.** The page shows the theme as you type.

- Bring forward the 5 we have: Aurora, Ascent, Arena, Summer, Hyrox
- Add 7 made for sport, so there are 12. For example: Sunrise run, Track night, Rain run, Iron, Court, Coffee, Recovery
- A ready-made cover for each, so nobody has to design one
- We don't need 40. We need 12 that look like they were made for a run club

**3. Templates.** Each one fills in the details, and the host only changes the date and place.

| Template | What it fills in |
| --- | --- |
| Weekly run | Repeats every week, free, distance options, what to bring |
| Race sim | Time slots, spots per slot, waiver |
| Open gym or class | Length, spots, price |
| Workout + brunch | Two tickets: both, or brunch only |
| Race or time trial | Categories, waiver, leaderboard |
| Recovery or social | Free or paid, limited spots, approval to join |

**4. Bring your Luma event.** Paste a Luma link and we fill in the name, date, place and cover. Guests can come across with the file Luma lets hosts download.

**5. List first, get approved later.** A new club can build and preview a page straight away. We check the club before it goes public or takes money.

## Plan

| When | What ships |
| --- | --- |
| **By Tue 5 Jan** | One screen, the 5 themes on it, default covers, templates for weekly run and class |
| **By Fri 8 Jan** | Paste a Luma link, the other templates, preview before approval |
| **After** | The 7 new themes, a few at a time |

**Suggested owners, to confirm:** Hansel for design, Jijin for build (Jijin built the themes we have). The Festival is on 30 Jan, so agree what moves aside for this.

## Done when

- [ ] Someone who has never used peakst8 lists a free run in under 60 seconds, on a phone
- [ ] The same run with a ₹200 ticket takes under two minutes
- [ ] A pasted Luma link comes across with the right name, date, place and cover
- [ ] The page looks right on WhatsApp and Instagram when shared
- [ ] Our own events stop using Luma or any other tool

**The number:** clubs that moved their weekly session from Luma to peakst8. **First five:** find them during the bio check, starting with TheGymCollective.

## To decide

| Question | Suggestion |
| --- | --- |
| Can anyone list without an invite code? | Yes to build and preview. Going public still needs a check |
| Do free events need approval? | A quick check for the first one, then no |
| Which event types stay? | Keep all six, under "More options". Start everyone on a single day |
