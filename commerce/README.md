# peakst8 Commerce

**A peakst8 × FTW product feature.** peakst8 and FTW build one commerce backend together and each puts its own store in front of it. Members of either community buy health, wellness, fitness, personal care, performance and active-wear brands at a member price. Later they also pay with coins they earn by moving. A brand connects once, from whatever system it already sells on, and reaches both communities. peakst8 runs the backend; FTW's team helps build it.

[Product note](https://peakst8-basecamp.github.io/product-notes/commerce/) · [Technical spec](TECH-SPEC.md) · [Go-live plan](GO-LIVE.md) · [Brand pipeline](PIPELINE.md) · Status: Scoping · Owner: Arvind (product), Harsha (build) · updated 18 Dec 2026

## Where this comes from

- **24 Nov 2026:** peakst8 and FTW (Nikhil's community) meet and agree on one shared commerce backend with two front ends.
- **16 Dec:** Nikhil and Nitin give the go-ahead to build. A tech spec and a sales spec are written.
- **17 Dec:** meeting with Agilitas brand heads. One8 offers a **line of credit** on a set of products, so **peakst8 × One8** is the first brand we take live.
- **18 Dec:** the brand integration spec is written, using SuperYou as the example. Direction set: the backend lives at peakst8, it must work with any D2C stack (not only Shopify), and it must cover the whole brand lifecycle.

## peakst8 × FTW: one backend, two stores

| | Shared by both | Different for each |
| --- | --- | --- |
| **Backend** | One backend, one set of brand connections, one order and money flow, one way to configure brands and offers | Nothing. FTW and peakst8 configure the same system. |
| **Front end** | | Each community has its own app, design and member sign-in |
| **Products** | **V1:** the same set of products in both stores, within the six categories below | **V2:** what each member sees is personalised to their community and to them |
| **Availability and price** | One catalogue and one stock pool per brand | Can be set per community: a product can be live in one store only, or carry a different member price in each |
| **Members and orders** | | Each store sees only its own members, orders and data |

**V1 categories:** health, wellness, fitness, personal care, performance, and active-wear.

The thinking behind it is simple: **we reward good behaviour.** Members who train get better prices. Brands reach people who train, without running a public discount.

## 1. The problem

| Who | Today | What it costs them |
| --- | --- | --- |
| A peakst8 member who trains and races | Buys nutrition, gear and recovery on Amazon, quick commerce or brand sites at the public price. Being an athlete earns them nothing. | No reason to come back to peakst8 between events. |
| A D2C brand such as SuperYou or One8 | Reaches athletes through paid ads and public discounts on marketplaces. | Discounts train every customer to wait for a sale. Each new channel is another integration. |
| peakst8 and FTW | Each would need its own store, brand deals and integrations. | Twice the build and twice the brand conversations, for the same brands. |

## 2. Who it's for

| | Who | What they're trying to get done | What they need from this |
| --- | --- | --- | --- |
| **Primary** | Members of peakst8 and FTW | Buy what they already use, for less, in an app they trust | A member price, fast delivery, one place for help |
| **Primary** | Brands (One8 first, then SuperYou, Ultrahuman, The Whole Truth and other Rainmatter brands) | Reach people who train, without public discounting | Connect once, ship as usual, get paid reliably |
| **Primary** | FTW and peakst8, as partners | Each runs a store for its own community without building commerce twice | One backend to configure; its own front end, availability and prices |
| **Not for (yet)** | Categories outside the six (food, coffee, kitchen, homeware); cash on delivery; international shipping; stock held by marketplaces or quick commerce | | |

## 3. Why now

- **Both communities and the backend owner are agreed,** and the build is approved.
- **One8 will give us stock on credit.** That lets us start selling before every connector exists.
- **The peakst8 Festival on 30 Jan 2027** is a ready launch moment with our most active members in one place.
- **Health Sync is in build.** V2's move-to-earn needs exactly that data, so the two arrive in the right order.

If we wait, FTW builds its own store and brands meet two separate asks from us.

## 4. What we're building

**V1, now: a member price.**

1. A brand in one of the six categories connects whatever it sells from: a Shopify or WooCommerce app, its order system, our Brand API for a custom site, or a simple brand console. One8's credit-line stock is held and shipped by us.
2. The brand picks products and sets a member price below its market price.
3. The same products appear in both the peakst8 and FTW stores, each in its own app and design. Either partner can hold a product back or set its own member price for its community.
4. Signed-in members see their community's member price and pay upfront.
5. The order lands in the brand's system, or with our warehouse partner for One8. It's packed and shipped like any website order.
6. The member tracks delivery, returns and refunds in the app, and asks us first if something goes wrong.

**V2, next: move to earn.**

1. A member connects a wearable through Health Sync, and we count their steps.
2. A set rule turns steps into coins, the platform currency. Brands can sponsor bonus rules.
3. The member spends coins on brand products. Each brand sets its own rate: for example, 100 coins for a SuperYou bar, or 1,00,000 coins for a London Marathon ticket.
4. Behind every rate is a rupee value, so we always know what a coin costs and who pays for it.
5. **What each member sees is personalised.** Products, offers, challenges and coin rates are tuned to each community, and within it to the member's activity. That covers every brand on the platform, not only the V1 set.

```mermaid
flowchart LR
  subgraph V1[V1: member price]
    A[Brand connects once] --> B[Member price<br/>below market]
    B --> C[Member buys]
    C --> D[Brand or our<br/>warehouse ships]
  end
  subgraph V2[V2: move to earn]
    E[Wearable steps<br/>via Health Sync] --> F[Coins]
    F --> G[Spend at a rate<br/>each brand sets]
  end
  G --> C
```

## 5. Goals and non-goals

**Goals**

1. peakst8 × One8 live for members at the Festival on 30 Jan 2027.
2. Three brands live by 30 Jan, and ten by the end of March.
3. Any D2C brand can connect without us building something new for its platform.
4. One backend serves both peakst8 and FTW. Brands, products, availability and prices are configured once, in one place, with per-community settings where needed.

**Non-goals**

- Cash on delivery.
- Selling stock that sits with Amazon, Flipkart or quick commerce.
- Holding stock for any brand other than credit-line deals such as One8's.
- Coins in V1.
- Card offers and points before the store works. Those come after; see the sales track.

## 6. How we'll know it worked

| Metric | Baseline | Target | When | Source |
| --- | --- | --- | --- | --- |
| Brands live | 0 | 3, then 10 | 30 Jan, then end of March | [Brand pipeline](PIPELINE.md) |
| Time from a brand's yes to live | None yet | Under 3 weeks | From the 4th brand | Pipeline dates |
| Orders dispatched on time | None yet | 95% | First 6 weeks | Order states |
| Orders cancelled for lack of stock | None yet | Under 2% | First 6 weeks | Order states |
| Members who buy again within 60 days | None yet | Measure first, then set | 6 weeks after launch | Orders |
| **Guardrail:** orders where member price ≥ public price | None yet | 0 | Always | Daily price guard |

All targets are proposals.

## 7. Key journeys

- **As a member,** I open the store, see a One8 product at the member price, pay, and track it to my door. *Done:* the order is paid, shipped and delivered, the app shows each step, and support answers from the app.
- **As a brand on Shopify,** I install the app, publish five products and see a test order land in my admin. *Done:* within an hour of the brand's time, products and stock show in our test store, and the test order is shipped, returned and refunded.
- **As a brand with a custom website,** my developer builds to the Brand API and passes the certification test. *Done:* the brand goes live without us writing code for its site.
- **As peakst8 ops,** I see a stuck order, re-send it to the brand or refund it, and pause a brand in one click. *Done:* there are no orders we can't see or act on.
- **As FTW (or peakst8),** I set a different member price for one product, or hold it back from my store, using the same backend the other partner uses. *Done:* the change shows only in my store, and I see only my own members' orders.
- **(V2) As a member,** I walk 10,000 steps, see coins land, and spend them on a SuperYou bar. *Done:* the coin balance always explains itself, and the brand is paid the agreed rupee value.

## 8. Scope and phases

| Phase | What ships | Gate to move on |
| --- | --- | --- |
| Prerequisite | Written agreement on code and data ownership (peakst8 owns; FTW helps build). Counsel's view on holding One8 stock. A 3PL warehouse partner chosen. | All three signed off by 22 Dec |
| V1 pilot, January | Core backend with per-community availability and pricing, own-stock fulfilment for One8, Shopify connector, Razorpay split, member store in the peakst8 app, ops console | One8 plus two brands pass the [go-live checklist](GO-LIVE.md) by 22 Jan |
| V1 scale, February to March | Brand API with certification, brand console, price guard, brand scorecard, first order-system connector, FTW storefront | 10 brands live, and dispatch on time at 95% or better |
| V2 | Coins from Health Sync steps, earning rules, coin ledger, brand rate cards, pay with coins, personalised visibility for each community | Store stable for 6 weeks; coin funding and legal check agreed |
| Later / not planned | Card offers with banks or networks; more storefront partners; ONDC | Decided after V2 |

## 9. Risks

| Risk | Likelihood | Impact | What we'll do |
| --- | --- | --- | --- |
| Holding One8 stock clashes with India's foreign-investment rules on inventory e-commerce | Medium | High | Get counsel's view first. Options: consignment, buying through a separate entity, or One8 ships and we only extend the price |
| Integration takes longer than January | Medium | High | Fall back to member-only codes on each brand's own site for 30 Jan |
| A brand's public sale undercuts our member price | High | Medium | Daily price guard; hide the offer if it isn't lower |
| Shopify orders don't reduce stock reliably | Medium | Medium | Test it first, by 5 Jan |
| peakst8 and FTW disagree on ownership | Low | High | Written agreement before the build |
| V2 coins become a liability nobody funds | Medium | High | Rate cards and who funds what agreed before V2 |

## 10. Open questions and decisions

| Question | Owner | Due | Decision |
| --- | --- | --- | --- |
| Where does the backend live and who owns it? | Arvind, Sameer | 22 Dec | peakst8 owns it; FTW's team helps build. Still to be put in writing |
| One8: which products, what credit terms, and do we ship or does One8? | Arvind, Sagar | 22 Dec | |
| Can we hold stock, given foreign-investment rules? | Counsel | 22 Dec | |
| Commission rate card for all brands | Arvind, Sagar, Sameer | 19 Dec | |
| Are we the e-commerce operator for TCS and TDS? | Accountant | Before the first live order | |
| Who funds V2 coins, and the rupee value per coin? | Arvind | Before V2 | |
| Which order system do we support first? | Harsha | February | Whichever most signed brands use |

## 11. Build

| What | Where |
| --- | --- |
| Technical spec: platform design for any brand system, the brand lifecycle and V2 | [TECH-SPEC.md](TECH-SPEC.md) |
| How one brand plugs in (SuperYou as the example) | [BRAND-INTEGRATION.md](BRAND-INTEGRATION.md) |
| The storefront API and the money flow | [API-AND-MONEY.md](API-AND-MONEY.md) |
| Gaps flagged in the specs | [GAPS.md](GAPS.md) |
| Go-live plan: One8 by 30 Jan | [GO-LIVE.md](GO-LIVE.md) |
| Brand pipeline | [PIPELINE.md](PIPELINE.md) |
| V2 data source | [Health Sync](../health-sync/) |

## Appendix

- The pitch for brands, "Don't discount. Reward.", is backed by Strava's case studies: PowerBar saw 34% higher online sales and TRIBE 33% after reward challenges.
- The sales track (banks, card networks, commission examples) is kept out of this public repo.
