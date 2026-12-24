# Phase 2: Embedded Ticketing as a growth engine

**Phase 1 sells the ticket on the organiser's site. Phase 2 helps people find it.** When a runner asks ChatGPT, Gemini or Google for a race, the organiser's event should be named, described correctly and linked, and we should be able to show how many bookings came from it.

**Status:** Draft · **Owner:** Arvind · **Engineering:** Jithin · **Updated:** 24 Dec 2026 · **For organisers:** [Growth playbook](GROWTH-PLAYBOOK.md)

## Action items

- [ ] **Take the baseline** for Cubbon Classic: 20 questions, 3 AI engines, 3 runs each
- [ ] **Fix the facts** on Cubbon's site first (list below). No build needed
- [ ] **Ship event pages with Event markup** on the organiser's domain. This was in V1 and has not shipped
- [ ] **Record the AI source** on every booking
- [ ] **Add a Growth tab** with five numbers
- [ ] **Suggest pages** the organiser should write, from questions where others get cited and they don't
- [ ] **Run the playbook** with Find Your Fit next, then Sisters in Sweat

## What we saw

"list the top 10 10K races in bangalore", asked once each on ChatGPT and Gemini, logged out, December 2026:

| | ChatGPT | Gemini |
| --- | --- | --- |
| Cubbon Classic 10K | **#2 of 10**, after TCS World 10K | **#2 of 10**, after TCS World 10K |
| Date shown | 21 March 2027, correct | 21 March 2027, correct |
| Watch out | Picture is an older poster (22.03) | The source shown is MySamay, not Cubbon's own site |

| ChatGPT | Gemini |
| --- | --- |
| ![Cubbon Classic 10K at number 2 on ChatGPT](screens/aeo-chatgpt-cubbon-dec-2026.png) | ![Cubbon Classic 10K at number 2 on Gemini](screens/aeo-gemini-cubbon-dec-2026.png) |

**Read this as a promising signal, not a result.** It is one question, asked once, with no "before" to compare against. Our ticket bar loads with JavaScript, so it is unlikely to be what the engines read. The baseline is what lets us prove the next improvement.

**Gaps on cubbonclassic10k.com (checked 24 Dec):**

| Gap | Why it matters | Who |
| --- | --- | --- |
| FAQ says registration dates "will be announced", but registration is open | An AI can tell runners they can't book yet | Nithin |
| No Event markup on any page checked, only Organization and WebPage | Date, venue and price aren't machine-readable, and Google's event listings need it | Jithin |
| Site opens on both `www` and without it, with no canonical tag | Credit can split across two addresses | Cubbon's developer |
| Sitemap lists `/404`, `/cart` and `/checkout` | Sends crawlers to empty pages | Cubbon's developer |
| No entry fee on the register page | AI answers fill the price from other sites | Nithin |

**Find Your Fit starts further ahead.** Their site already has a dated facts page, city pages with FAQs, `llms.txt` and event markup. For them we go straight to the baseline and AI bookings, not the basics.

## The five numbers

| Number | Plain meaning | How we count it |
| --- | --- | --- |
| **Visibility** | How often AI names the event | Answers naming it ÷ all answers |
| **Citations** | How often AI links to the organiser's own site | Answers linking to their domain ÷ all answers |
| **Position** | Where it sits in the list | Average rank when it is named |
| **Accuracy** | Are the facts right | Named answers with correct date, venue, price and registration status |
| **AI bookings** | What it earned | Paid bookings where the visit came from an AI assistant |

We also show **share of voice**: the event's mentions against rival events for the same questions. We report ranges over time, not single answers, because the same question can return a different list each time.

## What we build

1. **Site check.** Paste a website link and get a pass or fail list: readable without JavaScript, Event markup, correct dates, AI search crawlers allowed, canonical, sitemap.
2. **Visibility tracker.** Runs the organiser's 20 questions on a schedule and stores the answer, rank, links and date.
3. **Event pages on their domain.** Plain HTML, one address per event, with facts from peakst8 so price, sold-out and date changes update themselves.
4. **AI source on bookings.** Uses the [UTM tracking](../utm-links/) already in progress, plus a list of AI referrers.
5. **Growth tab.** The five numbers, the change since last month, and the next three things to do.
6. **Page ideas.** For each question where someone else is cited, a short brief: the question, who is cited now, and what the page should answer. The organiser approves before anything is published.

**Not doing**

- Hundreds of near-identical landing pages. Google treats pages made mainly to manipulate AI answers as [scaled content abuse](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide). We aim for 5 to 8 useful pages per event.
- Selling `llms.txt` or special markup as the answer. Google says it ignores `llms.txt` and that AI features need no special markup. We add Event markup for event listings and clean facts.
- Promising a rank. Nobody controls it.

## Research for Jithin

One page of findings in total. Timebox: 3 days. Each point ends in a decision.

| # | Find out | Decide |
| --- | --- | --- |
| R1 | Do API answers from ChatGPT, Gemini and Perplexity match what people see in the apps? Compare 10 questions both ways | Track by API, buy a tool, or check by hand |
| R2 | Cost per organiser for 20 questions × 3 engines × 3 runs, weekly and monthly. Compare with Otterly, Peec, Semrush and Ahrefs | Build or buy, and how often we run it |
| R3 | How do we serve event pages on the organiser's domain: `events.theirsite.com`, a proxy, or HTML they paste? Test on Cubbon's setup | The one install path we support first |
| R4 | What does KonfHub do? It names 11 AI crawlers in `robots.txt`, publishes `llms.txt` and offers event sites on custom domains. Check a live event page for markup and who gets the credit | What we match and what we skip |
| R5 | Google's Event markup: name, start date and location are required. Which other fields can we fill from peakst8 data? Test in the Rich Results Test | The final field list |
| R6 | What do ChatGPT, Gemini, Perplexity and Copilot send as the referrer or UTM? GA4 now has an AI Assistant channel, but reports differ on whether it includes Perplexity | Our own list of AI sources |
| R7 | What can Search Console's generative AI report and Bing Webmaster Tools' AI Performance report give us free, and is there an API? | What we pull in, and what we ask organisers to connect |
| R8 | Which sites do the AI answers cite for Bangalore races? Start with IndiaRunning, MarathonMitra, RunRadar, AllEvents and MySamay | Where every event must be listed correctly |

## How we'll know it works

Targets are **assumptions** until the baseline is in.

| Metric | Baseline | Target |
| --- | --- | --- |
| Visibility, Cubbon's 20 questions | To measure | +20 points by race day, 21 Mar 2027 |
| Citations to Cubbon's own site | To measure | Double by race day |
| Accuracy | To measure | 100% on date, venue, price and registration status |
| AI bookings | Not tracked | Every booking carries a source |
| **Guardrail:** checkout conversion | Current rate | Does not drop |

## Timeline (proposed)

Cubbon's training backend is due in the first week of January and comes first.

| When | What | Done when |
| --- | --- | --- |
| By 31 Dec | Baseline taken by hand, facts fixed on Cubbon's site | Sheet filled, FAQ corrected |
| 5–9 Jan | Research R1–R8 | Findings page shared, decisions made |
| 15 Jan | Go / no-go, with the existing Embedded Ticketing review | Scope and build-or-buy agreed |
| 19 Jan – 6 Feb | Event pages with markup, AI source on bookings | Live on Cubbon, passes the Rich Results Test |
| 9–20 Feb | Growth tab, page ideas | Cubbon and Find Your Fit can see their numbers |
| From 23 Feb | Playbook in every new organiser's onboarding | Baseline taken before go-live |

## Open questions

- Is Growth free with Embedded Ticketing, or a paid add-on?
- Who writes the pages: the organiser, us, or AI drafts the organiser approves?
- If the organiser's page gets the credit, are we fine with our own event listing ranking lower? (Open since V1)

## Sources

[Google: optimising for generative AI](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Google: Event markup](https://developers.google.com/search/docs/appearance/structured-data/event) · [OpenAI crawlers](https://developers.openai.com/api/docs/bots) · [Bing AI Performance](https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare) · [GA4 AI Assistant channel](https://searchengineland.com/google-analytics-ai-assistant-477544) · [IAB: measuring AI visibility](https://www.iab.com/wp-content/uploads/2026/07/IAB_Measuring_Visibility_in_the_AI_Era_August_2026-1.pdf)
