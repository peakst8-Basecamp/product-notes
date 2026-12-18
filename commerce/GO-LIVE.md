# Go-live plan: peakst8 Commerce

**Goal:** peakst8 × One8 is live for members at the peakst8 Festival on 30 Jan 2027, with two more brands beside it.
**Product note:** [README.md](README.md) · **Technical spec:** [TECH-SPEC.md](TECH-SPEC.md) · **Pipeline:** [PIPELINE.md](PIPELINE.md)

Dates and owners are proposals until each owner confirms them.

## Why One8 goes first

One8 will give us a line of credit on a set of products. We hold that stock with a warehouse partner and ship it ourselves, so One8 can go live without any connection to One8's own systems. That makes it the fastest first brand, and it tests the store, payments, shipping, returns and support end to end.

The catch is that holding stock makes us the seller for those products. Week 1 settles whether and how we're allowed to do that.

## Week by week

| Week | What happens | Owner | Done when |
| --- | --- | --- | --- |
| **18 to 22 Dec** | **Decide.** Put backend ownership in writing (peakst8 owns; FTW helps build). Counsel advises on holding stock. One8 agrees the product list, quantities, credit terms and return of unsold stock. Choose the warehouse partner. Pick two more brands from the pipeline, SuperYou first. Set the commission rate card. | Arvind, Sameer, Sagar, counsel | Each item has a written yes, and the build owner is named |
| **23 Dec to 5 Jan** | **Build the core.** Catalogue, offers, orders, Razorpay payment and split, own-stock fulfilment with the warehouse partner, and the Shopify connector. Test that a Shopify order reduces stock. Load One8's products and photos. | Harsha, peakst8 platform team | A test order for a One8 product is paid, picked and shipped by the warehouse partner, and SuperYou's test store shows its products |
| **6 to 15 Jan** | **Close the loop.** Cancel, return, refund, RTO, tracking in the app, the ops console, GST invoices for our own stock, and commission invoices to brands. Seller details and the grievance officer on every product page. Consent step at checkout. | Harsha; accountant for tax | Every row of the checklist below passes in test mode |
| **16 to 22 Jan** | **Team pilot.** The store opens to the peakst8 and FTW teams. Team members place real orders for each of the three brands, and return some of them. Fix what breaks. | Arvind, Sagar, everyone | 50 real orders across three brands, none lost or duplicated |
| **23 to 29 Jan** | **Get ready for the Festival.** Set up the One8 finisher drop and member prices. Brief support. Write the member message. Name the on-call person for each day. | Arvind, Sagar | The launch post and support script are approved, and on-call is named |
| **30 Jan** | **Live** for a limited group of members at the Festival | Arvind | First member orders shipped |
| **February** | Review after two weeks. Open to all peakst8 members. Then the Brand API, the brand console, the price guard and the FTW storefront. | Arvind, Harsha | Go or no-go for scale |

**Fallback.** If the 15 Jan step slips, run the same offers as member-only codes on each brand's own website for 30 Jan. One8 can still sell from our stock through a simple order form and the warehouse partner.

## Go-live checklist

Every row must pass before members can buy.

**The order**

- [ ] A member sees the member price only when signed in
- [ ] Stock shown is never more than 15 minutes old and is checked again at payment
- [ ] Payment, the split between brand and us, and the held brand share match Razorpay to the rupee
- [ ] The order reaches the brand or the warehouse partner once, never twice, even when it's retried
- [ ] Tracking shows in the app within an hour of dispatch

**When something goes wrong**

- [ ] Cancel before dispatch refunds in full
- [ ] A return in the brand's window refunds once the item is received
- [ ] An undelivered parcel (RTO) refunds in full
- [ ] An order the brand hasn't accepted in 2 hours alerts ops, then refunds

**Money and law**

- [ ] The GST invoice for our own stock (One8) is issued by peakst8
- [ ] The commission invoice to each brand matches its settlement statement
- [ ] TCS and TDS handling is signed off by the accountant
- [ ] Seller name and address, return policy and country of origin show on every product
- [ ] The grievance officer's contact is published, with complaints acknowledged within 48 hours
- [ ] Members consent before their address is shared with a brand

**People**

- [ ] One named person at each brand, and one at peakst8, owns order problems
- [ ] Support has a script for order status, cancellations, refunds and damaged items
- [ ] On-call is named for launch week

## How we test

| Test | How | Pass |
| --- | --- | --- |
| End-to-end order per brand | One real order shipped, one returned, one cancelled | All three refunded correctly and reflected in the app |
| Duplicate safety | Send the same order and status message twice | One order, one status |
| Stock race | Sell the last unit on the brand's site during our checkout | We refund automatically and tell the member |
| Reconciliation | Compare orders, Razorpay and brand order numbers at the end of each pilot day | No mismatch, or a ticket for each |
| Load | 200 members open the store in the same minute (Festival moment) | Pages load in under 2 seconds and no order is lost |
