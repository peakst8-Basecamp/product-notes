# Shared commerce: tech spec

Dec 16, 2026 · Arvind

A brand connects once, and its products sell at a member price in both peakst8 and FTW. The brand's own system stays in charge of stock, invoicing and delivery. We take the order and the payment, and pass the order on.

## What we are building

1. **A common backend.** One service holds brands, products, offers, orders and settlements. peakst8 and FTW are two storefronts on it.
2. **One API to the brand.** To the brand we are one more sales channel, next to its D2C site, Amazon, Flipkart and quick commerce. Stock, orders and delivery status move through one connection.
3. **Two front ends with member pricing.** Each app shows its own selection at a price only signed-in members see.

We do not hold stock, run a warehouse, or become the seller.

## How it fits together

One connection per brand feeds both storefronts.

```mermaid
flowchart LR
  P[peakst8 storefront] --> API[Shared commerce backend: one API]
  F[FTW storefront] --> API
  API --> A1[Shopify adapter] --> B1[Brand A]
  API --> A2[OMS adapter] --> B2[Brand B]
  API --> A3[Brand panel] --> B3[Brand C]
  API --> R[Razorpay Route: split and hold]
```

The backend is its own service, separate from the peakst8 backend. Either business can change its app, or its selection, without touching the other.

## How we connect to a brand

Connect to the system that already counts the brand's stock. Do not connect to Amazon, Flipkart or quick commerce ourselves.

Full detail on products, images, stock, fulfilment, support, returns and onboarding: [Brand integration tech spec](BRAND-INTEGRATION.md).

| Brand runs on | How we connect | When |
| --- | --- | --- |
| Shopify, with no separate order system | Shopify app installed on the brand's store | Pilot |
| An order management system (OMS) such as Unicommerce or EasyEcom | We register as a sales channel in the OMS | Next, led by what the first brands use |
| Neither | Product sheet upload, and orders confirmed in a simple brand panel | Pilot fallback |
| Services, such as diagnostics or gym access | Voucher or booking code; nothing is shipped | Pilot, if Biopeak is in the first set |

If a brand has both Shopify and an OMS, connect to the OMS. Otherwise the two can disagree on stock.

Stock already sent to a quick-commerce or marketplace warehouse is usually not ours to sell. We sell from the warehouse that ships the brand's D2C orders. Ask each brand to set aside a quantity for us, or agree a safety buffer.

## The single API

Both storefronts use the same calls. Each brand system gets an adapter behind them, so adding a new system never changes the apps.

| Call | What it does |
| --- | --- |
| `GET /products` | Products and member prices for one storefront |
| `POST /quotes` | Live stock and price check, delivery charge, tax and discount |
| `POST /orders` | Creates the order and a Razorpay payment; safe to retry |
| `GET /orders/{id}` | Order, delivery and refund status |
| `POST /orders/{id}/cancel` | Cancels before dispatch |
| `POST /orders/{id}/returns` | Starts a return under the brand's policy |

Every adapter does the same five jobs: read products, read stock, create an order, cancel an order, and report delivery and return status.

Proposed names. Harsha and Jithin to finalise after the first adapter works end to end.

## What happens when a member buys

1. The member opens a product and sees the member price.
2. At checkout we check stock and price with the brand's system, live.
3. The member pays through Razorpay.
4. Once payment is confirmed, we create the order in the brand's system, tagged as peakst8 or FTW.
5. The brand invoices, packs and ships, as it does for its D2C orders.
6. Tracking and delivery status come back to us, and the member sees them in the app.
7. After the return window closes, the brand's share is released.

An order is always in one of these states: created, paid, accepted by brand, shipped, delivered, closed. The exits are cancelled, returned and refunded.

### When something goes wrong

| What happens | What we do |
| --- | --- |
| Payment succeeds but the brand's system is down | Keep the order as paid and retry. If it is not accepted within 2 hours (proposed), refund and tell the member. |
| The last unit sells elsewhere between check and payment | Refund in full automatically and alert the brand |
| The same message arrives twice | Ignore the repeat. Every order and status update carries a unique id. |
| The brand changes its price | Pick it up on the next sync. The price at checkout is the one charged. |
| A status update never arrives | Check every open order with the brand's system once a day |

## Money

The brand is the seller and invoices the customer. We collect the payment, keep our commission, and pass on the rest.

- **Split payments with Razorpay Route.** Route was enabled on peakst8's Razorpay account on 24 Nov. The peakst8 code does not use it yet. FTW's Razorpay setup needs confirming.
- **Hold the brand's share until the return window closes.** Route supports [holding a settlement](https://razorpay.com/docs/payments/route/schedule-settlement.md). Refunds are paid from our own balance, and the brand's share has to be [reversed separately](https://razorpay.com/docs/payments/route/reversal.md). Holding it avoids chasing money after it has been paid out.
- **The brand funds the member discount.** Record it on every order line, next to our commission, the payment fee and the delivery charge.
- **Tax.** Marketplaces in India usually have to collect GST TCS and deduct income-tax TDS on sellers' sales. A chartered accountant must confirm rates, registrations and who files before the first live order.

## What we keep in the database

| Record | What it holds |
| --- | --- |
| Storefront | peakst8 or FTW: branding, rules and Razorpay account |
| Brand | Legal entity, GSTIN, return policy, Razorpay linked account, connected system |
| Product and variant | Synced from the brand, with the brand's own SKU code |
| Offer | Member price for one variant on one storefront, dates, stock set aside, limit per member |
| Order and order lines | Customer, address, price breakdown, state, brand's order number |
| Shipment, return, refund | Tracking, reason, amount |
| Settlement | Brand share, commission, fees, tax, release date |

Each storefront reads only its own offers, orders and customers. FTW and peakst8 do not see each other's member data.

## What we can reuse

Checked against the peakst8 backend `main` branch (15 Dec) and the Athlete OS prototype.

| Piece | What exists | What to do |
| --- | --- | --- |
| Payments | Razorpay orders, payments and refunds, tied to event registrations | Reuse the pattern, not the tables |
| Products | `Product` and `ProductVariant` with stock counts, used for event T-shirts | Reference only. No brand connection, delivery address or fulfilment. |
| Coupons, sign-in, email, push | Live | Reuse for peakst8 members |
| Athlete OS Store | Screens for seven categories, with tier locks and prices in rupees or points | Starting point for the peakst8 storefront |
| Athlete OS Rewards | Four-tier ladder and earning rules, on sample data | Phase 2 |

The Athlete OS folder is screens only. It has no commerce backend or protocol, so the API above is new work.

## Points and cards come after the store works

Build the checkout with space for a points line and a card-offer line, and leave both off in the pilot.

- **Points** pay for at most half of an order, funded by the brand, under the current loyalty draft. The Athlete OS Store shows items bought entirely with points, mostly at about ₹0.85 a point. The draft values a point at ₹0.20. Settle one rule before building this.
- **Card offers** through Razorpay, a network or a bank: we ask "is this member eligible?" and get a yes or no. We never store card numbers.
- **Health data** stays in the activity system. Brands, banks and networks never receive it. Commerce only sees a points balance.

## Build plan

The aim is a three-brand pilot for members by the peakst8 Festival on 30 January. Dates are proposals for Harsha and Jithin to confirm.

| By | Done when |
| --- | --- |
| 22 Dec | Owner, hosting, pilot brands and their systems are agreed. NDA signed. |
| 5 Jan | One Shopify brand: products sync, and a test order reaches the brand's store |
| 15 Jan | Payment, split, cancellation, refund and tracking work in test mode |
| 22 Jan | Three brands loaded. Both storefronts read the same backend. Team places real orders. |
| 30 Jan | Open to a limited group of peakst8 members at the Festival |
| February | First OMS adapter, FTW launch, then points |

**Fallback for 30 January:** if the 15 January step slips, run the same offers as member-only codes on each brand's own website. We still learn which offers sell.

### Ready to launch when

- [ ] 50 test orders across three brands, with none lost or duplicated
- [ ] A refund and a return completed end to end for each brand
- [ ] Our totals match Razorpay and each brand's system to the rupee
- [ ] Stock shown is never more than 15 minutes old, and is checked again at checkout
- [ ] A named person at each brand, and one on our side, handles order problems
- [ ] Accountant has signed off the tax and invoice flow

## Decisions needed

| Decision | Recommendation | Who |
| --- | --- | --- |
| Who builds and who runs it | One named lead. FTW's team and the peakst8 platform team have each been discussed as the builder. | Arvind, Harsha, Jithin |
| Who owns the code and data | Agree it in writing before the build starts | Arvind, Sameer |
| Which company is the merchant on each order | Each storefront uses its own company and Razorpay account | Accountant, both teams |
| Who answers the member's support request | The storefront first, with a brand contact behind it | Sagar, FTW |
| Return policy | The brand's own, shown before payment | Each brand |
| First OMS to support | The one most pilot brands use | Harsha |

## Still to verify

- Shopify: permissions, rate limits, and how orders created by an app reduce stock. Developers have reported [stock not reducing](https://community.shopify.dev/t/mutation-ordercreate-not-update-inventory/6319). Test this first.
- Unicommerce and EasyEcom: access process, cost and timeline for a new channel. [Unicommerce](https://documentation.unicommerce.com/docs/mp-overview.html) and [EasyEcom](https://support.easyecom.io/portal/en/kb/articles/webhook-conf) both publish integration docs.
