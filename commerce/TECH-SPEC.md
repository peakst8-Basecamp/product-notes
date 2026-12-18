# Technical spec: peakst8 Commerce

**Status:** Scoping, draft for review  
**For:** Harsha and the FTW tech team, with the peakst8 platform team  
**Last reviewed:** 18 December 2026  
**Product note:** [README.md](README.md)

This doc explains how to build the commerce backend so that it works with **any brand**, whatever system it sells from, and runs the **whole brand lifecycle**, from first conversation to payout to pause. Shopify is one example of a brand system, not the design.

The two other specs go deeper on single topics:

- [Shared commerce tech spec](API-AND-MONEY.md): the API and the money flow.
- [Brand integration tech spec](BRAND-INTEGRATION.md): products, stock, orders, support and returns for one brand.

## Who owns what

- **peakst8 owns the backend.** That covers the code, the data and the hosting, and peakst8 runs it in production.
- **FTW's team helps build it.** FTW engineers contribute connectors, the storefront API and the FTW app, working in the peakst8 repository and following its review rules.
- **Storefronts are tenants.** peakst8 and FTW are the first two. A third partner later is a configuration change, not a fork.

This still has to be agreed in writing; see [gaps](GAPS.md), item 1.

## One backend, two storefronts

peakst8 and FTW each have their own front end. Everything behind it is one system, configured the same way by both.

| Configured once, shared | Set per storefront |
| --- | --- |
| Brands, connections, products, images, stock pool | Whether a product is live in this store |
| Order flow, returns, payments, settlement | Member price, or reward, for this store's members |
| Category list (V1: health, wellness, fitness, personal care, performance, active-wear) | Branding, merchandising and drops in this store's app |
| Brand lifecycle and scorecard | (V2) Personalisation rules, challenges and coin rates for this community |

How to build it:

- **An `Offer` joins a product and a storefront.** It holds whether the product is live there, its member price and any stock set aside. In V1 both storefronts get the same offers by default; either partner can switch a product off or change its price for its own store.
- **One brand console, scoped by storefront.** Both teams use the same screens. Each change says which storefront it applies to, or "both".
- **The Storefront API takes the storefront as its first input.** It returns only that store's offers, members and orders.
- **V2 personalisation sits on top of offers.** A ranking and eligibility layer decides what each member sees, using their community, their activity (coins, challenges, Health Sync) and their history. It never changes the catalogue itself, so both communities keep one source of truth.

## Six design rules

1. **One brand model, many ways in.** Every brand, whatever it runs, is turned into the same internal shape: products, stock, orders, returns, payouts. Nothing outside the connector layer knows which system a brand uses.
2. **Connectors are plug-ins.** A new kind of brand system means one new connector that does the same small set of jobs. It never means a change to checkout, the apps or the money flow.
3. **Two ways to fulfil an order, chosen per product.** Either the brand ships, which is the default, or we ship from stock we hold on a credit line, which is One8's case. Both use the same order and money flow.
4. **Money is a ledger, not a column.** Every rupee and, in V2, every coin is a double-entry line. Brand share, commission, fees, tax withheld and coins earned or spent all add up at the end of the day, or the day fails.
5. **Events out, never shared tables.** Order placed, shipped, refunded and coins earned are published as events. The apps, notifications, analytics and V2 listen to them, so no team reaches into another's database.
6. **Configuration before code.** Onboarding a brand on a supported system is a form someone fills in, not a deploy.

## The layers

```mermaid
flowchart TD
  subgraph Front[Storefronts, one tenant each]
    P[peakst8 app]
    F[FTW app]
    N[Next partner]
  end
  subgraph Core[peakst8 commerce core]
    API[Storefront API]
    CAT[Catalogue and offers]
    INV[Stock view]
    ORD[Orders and returns]
    LED[Ledger: money and coins]
    LIFE[Brand lifecycle and console]
    EVT[Event bus]
  end
  subgraph Conn[Connector layer: one contract]
    C1[Commerce platforms<br/>Shopify, WooCommerce, Magento, others]
    C2[Order systems<br/>Unicommerce, EasyEcom, others]
    C3[Brand API<br/>for custom D2C sites]
    C4[No-tech<br/>brand console and sheet upload]
    C5[Our own stock<br/>credit-line SKUs, shipped by a 3PL]
  end
  subgraph V2[V2: move to earn]
    WEAR[Wearable data]
    RULES[Earning rules]
  end
  Front --> API
  API --> CAT & INV & ORD & LED
  ORD --> EVT
  LED --> EVT
  CAT & INV & ORD --> Conn
  WEAR --> RULES --> LED
```

## The connector contract

Every connector does the same eight jobs. The core calls only these.

| Job | What it does |
| --- | --- |
| `pullCatalogue` | Products, variants, images, prices, tax codes, all mapped to our product model and one of the six V1 categories |
| `pullStock` | Sellable quantity per SKU, and per warehouse where the brand has several |
| `checkStock` | Live check for a few SKUs at checkout |
| `createOrder` | Places our paid order in the brand's system and returns the brand's order number |
| `cancelOrder` | Cancels before dispatch |
| `createReturn` | Opens a return under the brand's policy |
| `pushStatus` / `pullStatus` | Accepted, shipped (courier and tracking number), delivered, returned, RTO |
| `healthCheck` | Can we still reach the brand? Runs every few minutes and feeds the brand's status |

Each connector also declares what it **cannot** do: no webhooks, no returns API, or stock that is only daily. The core then falls back to polling or to a manual step in the brand console, instead of failing.

### How each kind of brand plugs in

| Brand runs | Connector | Effort for us | Effort for the brand |
| --- | --- | --- | --- |
| Shopify | Sales-channel app (pilot) | Build once | Install the app, pick products |
| WooCommerce, Magento, BigCommerce, Wix and similar | One connector per platform, built when the first brand on it signs | Build once per platform | Create an API key |
| Unicommerce, EasyEcom or another order system | Channel connector, through their partner programme | Build once per system | Enable the channel |
| A custom D2C website | **Brand API**: we publish the spec, the brand's developer builds to it | Spec, sandbox and test suite | About 2 to 5 developer days (estimate) |
| No tech team, or a pilot that can't wait | **Brand console**: products from a sheet upload, orders confirmed and tracking typed in by hand | Build once | Daily routine in a web page |
| Stock we hold on a credit line (One8) | **Own-stock connector**: our stock count, and a 3PL picks, packs and ships | Build once, plus a 3PL contract | Deliver the agreed stock |

**The Brand API matters most for scale.** It is the reverse of a connector: we publish a small REST spec and webhooks, and any brand with a developer can connect without waiting for us to support its platform. It needs:

- **Calls the brand makes to us:** `PUT /catalogue`, `PUT /stock`, `POST /orders/{id}/status`, `POST /returns/{id}/status`.
- **Calls we make to the brand:** order created, order cancelled and return requested, each signed and retried.
- A sandbox storefront where the brand sees its products and places test orders.
- An automated test suite the brand must pass before going live. This is our "certified" badge.

**Build order.** Build Shopify first for the pilot, then the Brand API, then the own-stock connector for One8. After those, build whichever order system or platform the signed brands use most. The Brand API comes ahead of more platform connectors because one spec covers every custom site.

## Fulfilment modes

| | Brand ships (default) | We ship from credit-line stock (One8) |
| --- | --- | --- |
| Who holds stock | Brand | peakst8, at a 3PL warehouse |
| Seller on the invoice | Brand | **peakst8** (to be confirmed, see [gaps](GAPS.md)) |
| Who invoices the member | Brand's system | Our system, with GST |
| What the brand is paid | Sale price minus commission, after the return window | The agreed cost per unit sold, on the credit terms |
| Stock count | Read from the brand | Our own ledger, synced with the 3PL |
| Returns | Back to the brand's warehouse | Back to our 3PL; resellable or written off |

Each product carries a `fulfilment_mode`. Checkout, the apps and the order states stay the same; only the connector and the ledger entries differ.

## The brand lifecycle

The backend tracks every brand through one set of stages. Each move between stages is logged with who made it and when, and the brand console shows the brand where it stands.

```mermaid
stateDiagram-v2
  [*] --> Prospect
  Prospect --> InTalks: intro made
  InTalks --> Agreed: CXO yes
  Agreed --> Verified: agreement, GSTIN, bank, Razorpay linked account
  Verified --> Connected: connector or Brand API working
  Connected --> Certified: test order shipped, returned, refunded
  Certified --> Live: products approved and published
  Live --> Paused: holiday, stock-out, breach
  Paused --> Live
  Live --> Offboarding: contract ends
  Offboarding --> Closed: last return window closed, final payout
  InTalks --> Lost
```

What the platform does at each stage:

| Stage | What the platform provides |
| --- | --- |
| Prospect, In talks | The [brand pipeline](PIPELINE.md) for now; later, a CRM record linked to the brand |
| Agreed, Verified | Self-serve signup in the brand console: legal entity, GSTIN, bank account, return policy, support contacts, signed agreement. Razorpay linked account created automatically. |
| Connected | Pick a connector, then a guided connection test with a green or red check per job |
| Certified | A scripted test order, cancellation, return and refund; the brand can't go live until all pass |
| Live | Product approval queue, member prices with a **price guard** (below), stock and order health, a daily payout statement, ratings and complaints |
| Paused | One switch hides the brand's products. Orders in flight finish normally. |
| Offboarding, Closed | Products hidden, open orders finished, held money released after the last return window, data kept as the law requires |

**Running a live brand also needs:**

- **A scorecard:** acceptance time, dispatch on time, cancellations for no stock, returns, complaints and repeat buyers. The brand sees it; we use it to pause or promote brands.
- **The price guard:** each day we compare the member price with the brand's public price on its own site. If the member price is not lower, we alert the brand and, after a grace period, hide the offer. Without this, "member price" can quietly become the worse deal.
- **Drops:** limited, time-boxed offers (a finisher edition, a race-week box) with stock set aside, a start and end time, and an unlock rule.
- **Commission invoices:** a monthly tax invoice from us to the brand for our commission, with GST.

## V2: steps, coins and the ledger

V2 adds three pieces to the same core.

**1. Wearable data in.** We read steps through [Health Sync](../health-sync/), which already reads the phone's health store (Apple Health on iPhone, Health Connect on Android). Through those, we get most watches and rings without a separate integration for each. Direct connections (Garmin, Fitbit, Ultrahuman, Strava) can come later; an aggregator such as Terra is the faster option if we need many at once. Health data stays in the activity system. Commerce only ever sees coin amounts.

**2. Earning rules.** A rule turns activity into coins, for example 1 coin per 1,000 steps, a daily cap, and a bonus for a brand-sponsored challenge. Rules are versioned and dated, so we can always explain a balance. Fraud checks run before coins land: daily caps, impossible step counts, and steps from a phone with no wearable.

**3. The coin ledger and rate cards.**

- **Coins are a liability on our books** until spent or expired. Each coin is recorded with who funded it (us, a brand, or a sponsor) and its rupee value at the time it was earned.
- Each brand has a **rate card**: coins per product, plus the rupee value the brand accepts per coin. For example, a SuperYou bar might cost 100 coins and a London Marathon ticket 1,00,000. The real rates are set with each brand.
- At checkout a member pays in coins, rupees or both. The ledger records the rupee value of coins spent, who funds it, and the brand's payout.
- Coins expire on a published schedule, for example 12 months after they are earned.
- Coins can't be cashed out or transferred between members. That keeps them a closed loyalty programme; legal must confirm this (see [gaps](GAPS.md)).

## Engineering defaults

- **One service, cleanly split into modules**, rather than many services, until the load proves otherwise. Postgres for orders and the ledger, a queue for connector jobs, and an outbox table so events are never lost.
- **Every external call is idempotent and retried.** Every order, status update and payout carries our unique id.
- **Tenancy on every row.** Each storefront sees only its own members, orders and offers. Brands see only their own data.
- **Reconciliation daily.** Orders, Razorpay settlements, brand order numbers and ledger balances must match. Any mismatch opens a ticket.
- **An admin console for our ops team:** search any order, re-send it to the brand, refund, pause a brand, and see connector health.
- **Consent before sharing.** Members agree to share their name, phone and address with the brand that ships to them, under the DPDP Act.

## Build sequence

| Phase | What ships | Why first |
| --- | --- | --- |
| 1. Pilot, January | Core, Shopify connector, own-stock connector for One8, Razorpay split, admin console | One8 and the first Shopify brands go live by the Festival on 30 Jan |
| 2. Scale, February to March | Brand API with sandbox and certification, brand console, price guard, scorecard, first order-system connector | Any D2C brand can connect without us building for its platform |
| 3. V2, after the store is stable | Wearable data, earning rules, coin ledger, rate cards, mixed checkout | Coins need a store worth spending them in |

Dates are proposals for Harsha and Jithin to confirm.
