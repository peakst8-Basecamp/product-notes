# What the specs don't cover yet

These are flagged against the [shared commerce tech spec](API-AND-MONEY.md) and the [brand integration spec](BRAND-INTEGRATION.md). The first five block the One8 pilot or the January build. [Platform design](TECH-SPEC.md) proposes a fix for most of them.

## Blocks the pilot

1. **Who owns the backend, in writing.** The specs say "agree it before the build starts". The direction is now that peakst8 owns the backend and FTW's team helps build it. Still to be written down:
   - code and data ownership
   - hosting and on-call
   - who can deploy
   - what FTW gets if the partnership ends
2. **The One8 credit line changes the model.** Both specs say "we never hold stock". Taking One8 products on credit means we buy or hold stock, so we probably become the seller on the invoice. That needs:
   - a GST invoice from peakst8
   - a 3PL warehouse and courier
   - a stock ledger
   - a payable to One8 on the credit terms
   - a decision on unsold stock: return it, or keep and pay for it

   **Check with counsel whether a foreign-funded company may sell from its own stock.** India's FDI rules allow foreign investment in marketplace e-commerce but not in inventory e-commerce. Our structure decides whether this works as a straight purchase, as consignment, or only through a separate entity.
3. **Commission invoices.** Nothing covers how we bill the brand for our commission. We need a monthly GST tax invoice from us to each brand, matched to the settlement statement.
4. **Consumer law display rules.** India's e-commerce consumer rules require a marketplace to show, on every product:
   - the seller's name and address
   - its return policy
   - country of origin

   It also needs a grievance officer with a published contact who acknowledges complaints within 48 hours. Neither spec includes these.
5. **Consent to share member details.** Brands receive member names, phones and addresses. The DPDP Act needs a clear consent step at checkout and a stated retention period.

## Needed to scale past a few brands

6. **Any D2C stack, not just Shopify.** The integration spec covers Shopify, Unicommerce and EasyEcom. Missing:
   - WooCommerce, Magento and other platforms
   - a published **Brand API** so custom websites can connect themselves
   - a sheet-upload path for brands with no tech team
7. **The whole brand lifecycle.** The specs stop at "go live". Missing:
   - self-serve brand signup
   - a brand console
   - a scorecard (dispatch time, cancellations, complaints)
   - pause and holiday mode
   - contract renewal
   - offboarding, including releasing held money after the last return window
8. **Price guard.** Nothing checks that the member price stays below the brand's public price. If a brand runs a bigger public sale, our member price becomes the worse deal. We need a daily check against the brand's own site, with an alert and an auto-hide.
9. **Delivery promise before payment.** Neither spec has a pincode serviceability check or a delivery estimate at checkout. Members would pay before learning that their pincode isn't served.
10. **Drops and merchandising.** The pitch leads with finisher editions and race-week boxes. The specs don't cover:
    - time-boxed offers with stock set aside
    - unlock rules
    - a way to feature brands in each app
11. **Ops tooling.** We need an admin console for our team to:
    - find an order
    - re-send it to the brand
    - refund it
    - pause a brand
    - see connector health

    We also need named on-call cover during launches.
12. **Daily reconciliation.** The launch checklist says totals must match "to the rupee". No job makes that true day to day. We need a daily match of orders, Razorpay settlements, brand order numbers and the ledger, with a ticket for every mismatch.
13. **Member notifications.** Order, dispatch, delivery and refund messages by WhatsApp, SMS or push aren't specified. Nor is who sends them: us or the brand.
14. **Reporting for brands.** The sales spec promises a monthly report covering orders, repeat buyers and returns. No spec builds it.

## Needed before V2

15. **The coin economy.** Nothing yet defines:
    - who funds coins (us, the brand or a sponsor)
    - the rupee value per coin, per brand
    - expiry
    - how unspent coins show as a liability in the accounts

    The current specs also disagree on the points value: about ₹0.85 a point in the Athlete OS screens, ₹0.20 in the loyalty draft.
16. **Wearable sources and fraud.** No spec covers:
    - which sources count (Apple Health, Health Connect, Garmin, Ultrahuman and others)
    - how to stop shaken phones and fake step counts
    - daily caps
17. **Coins and payments law.** Coins must stay a closed loyalty programme: not cashable, not transferable, and spent only inside our store. Otherwise they may fall under RBI's prepaid payment instrument rules. Legal to confirm.
18. **Health data boundary.** The tech spec says health data stays in the activity system. V2 needs that boundary built and audited, so that brands, banks and networks only ever see coin amounts.

## Solutions that aren't in any spec yet

- **Brand API with a certification test.** Any brand developer builds to our spec, runs our test suite and goes live without us. One spec replaces dozens of connectors.
- **Own-stock mode with a 3PL.** This turns One8's credit line into a reusable model. Any brand that prefers to sell us stock on credit can use the same path.
- **Ultrahuman as both a brand and a data source.** Its ring could feed V2 steps while its products sell in the store, and a ring purchase could unlock a coin bonus. That is one partner on both sides of the loop.
- **Brand-funded challenges.** A brand funds a coin pool for a challenge, such as "walk 2 lakh steps in January". It pays only for coins redeemed on its own products, which turns V2 into an ad product with a measurable return.
