# Brand integration tech spec: one more sales channel

Dec 18, 2026 · Arvind

We plug into each brand as one more sales channel. We connect to the system that already runs its stock and orders, so its warehouse, couriers, support desk and returns keep working unchanged. We build no second warehouse, product catalogue or image library. This doc covers what we connect to, how each piece works, and what we build first. It goes deeper on the brand connection than the [Shared commerce tech spec](API-AND-MONEY.md).

## The problem, using SuperYou as the example

SuperYou already sells through three kinds of channel. We would be the fourth.

| Channel | Examples | Who holds the stock | Who ships |
| --- | --- | --- | --- |
| Quick commerce | Blinkit, Zepto, Instamart | Stock already sent to the platform’s dark stores, or sold to the platform outright | The platform |
| Marketplaces | Amazon, Flipkart | The brand’s warehouse, or the marketplace’s warehouse | The brand or the marketplace |
| Own website | superyou.in | The brand’s warehouse | The brand, through its courier partner |
| **peakst8 × FTW** | Member stores in both apps | **The brand’s warehouse, the same stock as its website** | **The brand, the same way as website orders** |

The questions every brand will ask in the first meeting:

- Do we have to upload products and images again?
- How do you know what is in stock, and what stops you overselling?
- Where does your order go, and who packs and ships it?
- Who invoices it, and who answers the customer?
- What happens on a return, or when a parcel comes back undelivered (RTO)?
- How much work is this for our team?

The target answer to the last question: **one connection, about an hour of the brand’s time, and no change to how its warehouse works.**

## Our point of view: be a channel, not a second system

The brand’s existing systems stay the source of truth. We read from them and write orders into them. Six rules follow from that.

1. **Connect to one system per brand: the one that counts its stock.** For most D2C brands that is Shopify or an order management system (OMS) such as Unicommerce or EasyEcom. Never connect to Amazon, Flipkart or quick commerce.
2. **Read products and images; never ask for an upload.** Titles, photos, sizes and prices come from the brand’s catalogue. We only add our own layer on top: the member price, the reward rule and which products are listed.
3. **Our order lands in the brand’s system like a website order,** tagged with our channel name. From there the brand’s existing process picks, packs, invoices and ships it.
4. **Status flows back to us automatically.** Shipped, delivered, returned and refunded reach the member’s app without anyone at the brand typing anything.
5. **We answer the member first.** Questions about orders, rewards and refunds stop with us. Only product and delivery problems go to the brand, with the order details attached.
6. **Prepaid only, brand’s own return policy.** This keeps undelivered parcels (RTO) low and avoids a new policy for the brand to learn.

The result: adding a brand costs us configuration, not code, once its type of system is supported.

## What a brand like SuperYou typically runs

Most Indian D2C brands run one of three setups. Which one SuperYou uses is not yet confirmed; ask in the first call.

| Job | Small brand (Shopify only) | Mid-size brand (Shopify plus an OMS) | Large brand (ERP-led) |
| --- | --- | --- | --- |
| Product data and images | Shopify | Shopify, copied into the OMS | ERP or a product data tool, pushed to every channel |
| Stock count | Shopify | OMS, across warehouses | ERP or warehouse system |
| Orders from all channels | Shopify plus manual work for marketplaces | OMS pulls every channel’s orders into one queue | OMS or ERP |
| Shipping | Shiprocket or a similar courier aggregator | OMS or courier aggregator | Own logistics contracts |
| Customer support | Email, WhatsApp, a help desk | Help desk linked to Shopify | Help desk or call centre |
| Returns | Manual, or a returns app | Returns app or OMS | OMS |

Two things matter for us:

- **Quick-commerce stock is not available to us.** Brands either send stock to the platform’s dark stores or sell it to the platform outright ([source](https://base.com/en-IN/blog/blinkit-vs-own-dark-store-which-quick-commerce-model-works-for-d2c/)). Either way it has left the brand’s warehouse. We sell from the stock that serves the brand’s website.
- **Where both Shopify and an OMS exist, the OMS wins.** It holds the true stock across channels. Connecting to Shopify instead risks selling units the OMS has already given to Amazon.

## Architecture

We sit between the member apps and the brand, and change nothing at the brand.

```mermaid
flowchart LR
  subgraph Apps[Member apps]
    P[peakst8 app]
    F[FTW app]
  end
  subgraph Backend[Shared commerce backend]
    C[Catalogue]
    S[Stock]
    O[Orders]
    M[Money: Razorpay Route]
  end
  subgraph Conn[Connectors]
    SH[Shopify app: pilot]
    UC[Unicommerce: after pilot]
    EE[EasyEcom: after pilot]
    BP[Brand panel: fallback]
  end
  subgraph Brand[The brand's systems, unchanged]
    W[Warehouse, courier, help desk, returns]
  end
  P --> Backend
  F --> Backend
  Backend --> Conn
  Conn --> W
  X[Amazon, Flipkart, quick commerce]:::off -. not connected .- Brand
  classDef off stroke-dasharray: 4 4,color:#888
```

Every adapter does the same six jobs: read products, read stock, create an order, cancel it, create a return, and report status. The backend speaks only to that common shape, so a new kind of brand system is one new adapter and no change to either app.

## Products and images

We copy the brand’s catalogue and keep it in sync. The brand never uploads anything to us.

**What we copy, read-only:** title, description, variants (size, flavour, pack), the brand’s SKU code, barcode, list price, weight, tax code (HSN), and image and video links.

**What we add on top, in our own layer:**

| Field | Who sets it | Example |
| --- | --- | --- |
| Listed or not | Brand picks, we approve | 12 of SuperYou’s 60 products |
| Member price, or reward percentage | Brand, within the agreed floor | 15% off for race finishers |
| Who can unlock it | Us | Finished a peakst8 race in the last 90 days |
| Our own copy and photos | Us, optional | “Race-week protein box” |
| Stock set aside for us | Brand | 200 units |

**How the sync works:**

- **Shopify brands:** we register as a sales channel. The brand chooses products in its Shopify admin by publishing them to our channel, as it does for Instagram or Google ([Shopify product publishing](https://shopify.dev/docs/apps/build/sales-channels/product-publishing)). Changes reach us by webhook within minutes.
- **OMS brands:** we pull the catalogue on a schedule and match by SKU code. The OMS usually holds fewer fields than Shopify, so we may take images from Shopify and stock from the OMS.
- **Images:** we load them from the brand’s own image links and cache copies on our side. A new photo on the brand’s site appears in our apps on the next sync. The brand keeps no second image library.

**What can go wrong:** a SKU code changes, or a product is deleted. We hide the item, alert the brand and never sell against a SKU we cannot match.

## Inventory

We show stock from the brand’s system and check it again at checkout. We never keep our own count.

**The number we show** = the brand’s available stock for that SKU, minus a safety buffer, capped at any quantity the brand set aside for us. Two ways to agree it:

- **Shared pool (default):** we see the same stock as the brand’s website, minus a buffer of, say, 5 units. Simple, and we rarely run out.
- **Ring-fenced:** the brand sets aside a fixed quantity for us, for example 200 units for a launch drop. Better for limited editions and finisher-only products.

**Keeping it fresh:**

1. A webhook from Shopify or the OMS updates us when stock changes.
2. A full re-read every 15 minutes catches anything the webhooks missed.
3. At checkout we ask the brand’s system again, live, before taking payment.

**Which warehouse:** a brand with several warehouses usually lets its OMS decide which one ships. We pass the delivery pin code and let the brand’s system route the order, the same as for its website.

**Overselling:** if the last unit sells elsewhere between our check and the payment, we refund in full automatically and tell the member within minutes. On Shopify we create the order so that it claims stock only if stock is there ([Shopify order options](https://shopify.dev/docs/api/admin-graphql/latest/enums/OrderCreateInputsInventoryBehavior)). Developers report cases where stock does not reduce ([thread](https://community.shopify.dev/t/mutation-ordercreate-not-update-inventory/6319)), so this is the first thing we test.

## Orders and fulfilment

Our order arrives in the brand’s system as a paid order, tagged with our channel. The brand’s team packs and ships it in the same queue as website orders.

**What we send with each order:** our order number, channel tag (peakst8 or FTW), member name, phone and delivery address, SKU codes and quantities, the price charged and the member discount, “prepaid”, and the payment reference.

**How it gets in:**

| Brand runs on | How the order gets in | How status comes back |
| --- | --- | --- |
| Shopify only | We create the order through Shopify’s API, marked paid and tagged | Shopify fulfilment webhooks carry the courier and tracking number |
| Unicommerce | Unicommerce normally fetches orders from a channel; we expose orders for it to pull ([overview](https://documentation.unicommerce.com/docs/mp-overview.html)) | Status pulled from Unicommerce, or pushed if they enable it |
| EasyEcom | We push orders through its create-order API ([example integration](https://support.easyecom.io/portal/en/kb/articles/integrating-marketplace-using-easyecom-standard-apis)) | EasyEcom webhooks |
| Neither | Order appears in a simple brand panel and by email | Brand types the tracking number into the panel |

**Shipping:** the brand ships with its own courier at its own rates, exactly as for website orders. We do not book couriers in the pilot. Tracking pages use the courier’s tracking number, shown inside our app.

**Order states we track:** created, paid, sent to brand, accepted, packed, shipped, out for delivery, delivered, closed. The exits are cancelled, returned, RTO and refunded.

**Safety nets:**

- Every message carries our order number, so a repeat never creates a second order.
- If the brand’s system does not accept an order within 2 hours (proposed), we alert our ops team, then refund.
- Once a day we check every open order against the brand’s system and flag any that have not moved in 48 hours (proposed).

## Payments, invoices and tax

The brand stays the seller and issues the invoice. We collect the payment, keep our commission and pay the brand after the return window.

- **Invoice:** generated by the brand’s own system when it ships, as for its website orders. Our order arrives marked “prepaid”, so the brand’s system does not ask for cash on delivery.
- **Payment:** the member pays us through Razorpay. Razorpay Route splits each payment into the brand’s share and ours, and holds the brand’s share until the return window closes. Details are in the [Shared commerce tech spec](API-AND-MONEY.md).
- **Settlement statement:** each brand gets one line per order: price charged, member discount, our commission, payment fee, tax withheld, amount paid and date.
- **Tax:** if we collect payment for a seller, we are likely an e-commerce operator. That means collecting GST TCS at 0.5% of the net value from 10 July 2024 ([ClearTax](https://cleartax.in/s/tcs-under-goods-and-services-tax)) and deducting income-tax TDS under section 194-O at 0.1% of gross sales from 1 October 2024 ([Income Tax Department](https://incometaxindia.gov.in/w/section-194-o-6)). Both come out of the brand’s payout and show on its statement. A chartered accountant must confirm this, and the GST registration it needs, before the first live order.

## Customer support

The member always talks to the app they bought in. The brand only hears about problems only it can fix.

| Question | Who answers | How |
| --- | --- | --- |
| Where is my order? | Us, automatically | Live status and tracking in the app |
| Cancel before dispatch | Us | Cancel in the brand’s system by API, refund at once |
| My reward or member price | Us | peakst8 or FTW support |
| Refund timing | Us | Razorpay refund status |
| Wrong, damaged or missing item | Brand, through us | We open a ticket in the brand’s help desk, or email its support address, with the order, photos and the member’s details |
| Product question (ingredients, sizing) | Brand, through us | Same, with a reply time agreed at onboarding |

Because our orders sit in the brand’s own Shopify or OMS, its support team can already look them up by our order number. We ask each brand for one support contact and an escalation contact at onboarding. Every ticket we pass on carries the order number so the brand never has to ask the member again.

## Returns and RTO

Returns follow the brand’s own policy, shown to the member before payment. The parcel goes back to the brand’s warehouse; we handle the refund.

**A member returns an item:**

1. The member asks for a return in our app, within the brand’s window, with a reason and photos.
2. We create the return in the brand’s system (Shopify returns, or the OMS’s return flow). Brands that need to approve returns approve them there.
3. The brand’s courier collects the item, using its usual reverse pickup.
4. When the brand marks it received, we refund the member through Razorpay.
5. The brand’s share for that order is never released, so nothing has to be clawed back.

**RTO (the parcel comes back undelivered):**

1. The courier returns the parcel to the brand; the brand’s system marks it RTO.
2. We refund the member in full. Who pays the two-way shipping cost is agreed per brand.
3. We flag members with repeated RTOs.

**Why RTO should stay low:** all our orders are prepaid and come from signed-in members with a verified phone number. Industry figures put returns at about 26% of cash-on-delivery orders against under 2% of prepaid ones (Shipway FY25 data, as reported by Growww Tech, November 2026).

## Onboarding a brand: from yes to live

The brand’s team spends about an hour across steps 1 to 3. The rest is our work.

1. **One call (30 minutes):** which system counts its stock, which warehouse ships website orders, its return policy, support and escalation contacts.
2. **Paperwork:** agreement, GSTIN, bank details for its Razorpay linked account, and the brand’s sign-off on the member price floor.
3. **Connect (15 minutes):** install our Shopify app, or create API access in Unicommerce or EasyEcom and share it with us.
4. **Pick products:** the brand publishes products to our channel in Shopify, or sends a SKU list. We set member prices and rewards together.
5. **Test order:** we place one real order. The brand ships it, we return it, and we check the refund and the settlement line.
6. **Live:** products appear in the members’ store.

- [ ] Stock source confirmed
- [ ] Agreement and tax details received
- [ ] Razorpay linked account active
- [ ] Connection working, products synced
- [ ] Member prices and rewards agreed
- [ ] Test order shipped, returned and refunded
- [ ] Support and escalation contacts saved

## Build plan and options we considered

**Recommendation:** build our own connector layer: a Shopify sales channel app first, then one OMS adapter chosen by what the first brands use. Dates follow the [Shared commerce tech spec](API-AND-MONEY.md) and are proposals for Harsha and Jithin to confirm.

| By | Done when |
| --- | --- |
| 22 Dec | Each pilot brand’s stock system known. Shopify app registered as a sales channel |
| 5 Jan | One Shopify brand: products, images and stock sync; a test order lands in its store and claims stock |
| 15 Jan | Status, cancel, return, refund and settlement statement work end to end in test mode |
| 22 Jan | Three brands connected. Support routing and daily order check running |
| February | First OMS adapter (Unicommerce or EasyEcom), brand panel for brands with neither |

**Options we looked at:**

| Option | Good | Why not now |
| --- | --- | --- |
| **Our own connectors (chosen)** | Full control of member pricing, rewards and order data; one model across all brands | We maintain each adapter |
| Join ONDC as a buyer app | Brands already on ONDC through a seller app could appear with no new integration | Member-only prices and rewards are harder to run; few of our target brands are confirmed on ONDC; heavier network compliance. Revisit after the pilot |
| A unified-API vendor | One API over many shop and OMS systems; some list EasyEcom ([Truto](https://truto.one/integrations/detail/easyecom/)) | Indian OMS coverage is thin and adds a cost per brand. Worth pricing for the OMS phase |
| Member codes on the brand’s own website | No build at all | The member leaves our app, and we cannot run rewards or see orders. Keep as the 30 January fallback |
| Hold stock ourselves | Fast delivery and full control | We become a retailer: working capital, warehouse and unsold stock. Against the model |

## Open questions

- [ ] Which system counts stock at SuperYou, Agilitas, Biopeak and rE? Ask on each first call.
- [ ] Shopify: does our order claim stock reliably, and does a sales channel app need Shopify’s approval for the publishing permissions? Test before 5 January.
- [ ] Unicommerce and EasyEcom: access process, cost and timeline for a new channel. Neither publishes a full custom-channel guide; ask their partner teams.
- [ ] Tax: are we the e-commerce operator for TCS and TDS, or is each storefront company? Accountant to confirm.
- [ ] Who pays shipping on returns and RTOs: brand or us?
- [ ] Safety buffer size, and how long a brand has to accept an order before we refund.
- [ ] Do brands want a weekly sales report, or a live brand panel from day one?

## Sources

- [Shopify: product and variant publishing for sales channels](https://shopify.dev/docs/apps/build/sales-channels/product-publishing)
- [Shopify: order create inventory options](https://shopify.dev/docs/api/admin-graphql/latest/enums/OrderCreateInputsInventoryBehavior)
- [Unicommerce: marketplace integration overview](https://documentation.unicommerce.com/docs/mp-overview.html)
- [EasyEcom: integrating a marketplace using standard APIs](https://support.easyecom.io/portal/en/kb/articles/integrating-marketplace-using-easyecom-standard-apis)
- [Base: Blinkit vs own dark store](https://base.com/en-IN/blog/blinkit-vs-own-dark-store-which-quick-commerce-model-works-for-d2c/)
- [ClearTax: TCS under GST](https://cleartax.in/s/tcs-under-goods-and-services-tax)
- [Income Tax Department: section 194-O](https://incometaxindia.gov.in/w/section-194-o-6)
