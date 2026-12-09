# WSM — plan

_Version 1.1, 9 December 2026 (after research run 1). Decisions are in
[`docs/decisions.md`](docs/decisions.md) (D-xx); status and the session log are in
[`progress.md`](progress.md). Tick tasks here as they are done._

## What WSM is

Two founders in Tyresö build websites for local small businesses and sell them by contacting the
business with a design already made for it. WSM hosts and maintains the site and makes changes when
the owner sends a message. Fixed price, three ways to pay, no binding period.

| | |
|---|---|
| Market | Sweden only; Tyresö and nearby first, then Stockholm (D-01) |
| Customer | Any small business with 0–9 employees (D-02) |
| Offer | A: 4,900 kr + 595 kr/month · B: 995 kr/month · C: 12,900 kr one-off — excl. moms (D-07) |
| Terms | No binding period; 14 days to change your mind; domain always in the customer's name (D-08, D-40, D-11) |
| Sales | Outbound: phone, email/DM, meetings after interest (D-04). Sole traders are called first; cold email only to companies (D-25) |
| Build | AI-assisted coded static sites; changes made by WSM (D-34 to D-36) |
| Company | Handelsbolag now, aktiebolag later — proposed (D-29) |
| Goal | 30,000–40,000 kr/month profit after 12 months (D-05) |
| Checkpoint | Friday 9 April 2027: fewer than 5 paying customers → change offer, price or target (D-06) |

## The numbers the plan rests on

From the [finance model](docs/business/finance-model.md), Base scenario:

| | Month 1 | Month 2 | Month 3 | Month 6 | Month 12 |
|---|---|---|---|---|---|
| New customers that month | 1 | 2 | 3 | 4 | 4 |
| Customers signed in total | 1 | 3 | 6 | 18 | 42 |
| Profit that month (kr) | 2,141 | 7,824 | 14,029 | 24,737 | 34,940 |

At a 3 % close rate this takes about **31 personalised approaches a week** between the two founders
and about half of their working time. The close rate is a guess: nobody publishes one for this way
of selling, and the one Swedish first-hand account found ended with two customers at 600 kr a month
(R12). The first 100 approaches exist to replace the guess with a number.

## Three dates that the research fixed

| Date | What | Source |
|---|---|---|
| About 30 December 2026 | Organisation number, if the handelsbolag is filed and paid by 11 December (about 12 working days at Bolagsverket) | R13 Q4 |
| Mid-January to mid-February 2027 | F-skatt and moms number (2–6 weeks after that). **No invoice can be sent before this.** | R13 Q4, Q8 |
| 15 January 2027 | A government inquiry on telephone sales reports. It is framed around consumers; check whether it touches calls to businesses | R13 Q2 |

So WSM can sell and sign in December and January, and invoices when the numbers exist.

## Owners

"Both do both" (D-31), but every task has one name on it (D-32, proposed):

- **Sales lead** — the weekly outreach number, the pipeline, follow-ups, offers, invoices.
- **Tech lead** (the developer-founder) — repository, starter kits, quality, launches, security.
- **Claude** — research, documents, and code in Claude Code sessions.

---

## Phase 0 — Foundations (9–22 December 2026)

Goal: be able to contact the first businesses honestly and show them something good.

### Decisions and research

- [ ] **Both:** read [`docs/decisions.md`](docs/decisions.md) and confirm or change every row marked *Proposed* — by 11 Dec
- [ ] **Both:** answer [`docs/open-questions.md`](docs/open-questions.md) — Q-01 to Q-08 and Q-24 to Q-27 by 11 Dec
- [ ] **Both:** decide who is Sales lead and who is Tech lead (D-32) — by 11 Dec
- [x] **Claude:** research run 1 — Swedish company, tax and legal (R10), outreach rules and payments (R11), the demo-first model (R12), fifteen checked legal facts (R13) — done 9 Dec
- [ ] **Claude:** research run 2 — customers and trades (R03), tech stack (R04), operations and tools (R06), AI builders (R07), the local market (new), and a fact-check of the prices in R08 and R09
- [ ] **Claude:** research run 3 — fact-check R01 and R02; completeness review; update decisions and documents

### Company

- [ ] **Both:** before anything is filed, each founder checks their own situation: student aid (CSN), unemployment support or a-kassa, another job, age under 18 (R10 §6) — by 10 Dec
- [ ] **Sales lead:** finish the [name check](docs/company/name-check-wsm.md) by hand (a welding firm is already registered as WSM AB); agree what WSM stands for and the longer name to register, with alternatives (D-50) — by 10 Dec
- [ ] **Both:** write and sign the partnership agreement from [the outline](docs/company/founder-agreement-outline.md) — by 11 Dec, before filing (D-30)
- [ ] **Sales lead:** file the handelsbolag in the verksamt.se e-service and, in the same flow, apply for F-skatt and moms registration (D-29, D-49) — **by 11 Dec**
- [ ] **Sales lead:** file the beneficial-owner registration within four weeks of the company being registered
- [ ] **Sales lead:** book a free advice session with NyföretagarCentrum / Start-Up Stockholm; email Företagarna Tyresö to ask about the fee and the next meeting (R14)
- [ ] **Sales lead:** start the business bank account application the day the organisation number arrives
- [ ] **Sales lead:** choose bookkeeping and invoicing software; get three quotes for professional-indemnity insurance (D-46)
- [ ] **Both:** customer terms v1 from [the outline](docs/company/customer-terms-outline.md), including the three clauses in D-47; have them read by a lawyer or a start-up adviser before the first customer signs

### Product and tech (milestone M0)

- [ ] **Tech lead:** repository skeleton as in [architecture](docs/tech/architecture.md) — by 15 Dec
- [ ] **Tech lead:** register the WSM domain; shared email address; one shared phone number — by 15 Dec
- [ ] **Tech lead + Claude:** WSM one-page website, Swedish first: who the founders are, prices excl. and incl. moms, the seven plain-language terms, and the page "you received a proposal from us" ([spec](docs/tech/showcase-site-spec.md)) — live by 22 Dec
- [ ] **Tech lead + Claude:** first starter kit, chosen from what the lead list contains most of, built so that a level-1 image is a phone screenshot of a draft made from one small data file per prospect (target 10 minutes) — by 22 Dec
- [ ] **Tech lead:** proposal rules built in (D-41): banner, no indexing, forms off, no photos or logos from the business, deleted after 21 days

### Sales

- [ ] **Sales lead:** document the lead list (how many, which fields, where it came from, how old); move it out of any git repository (D-26) — by 14 Dec
- [ ] **Sales lead:** tag every lead with its company form and source; complete the list from the free Bolagsverket and SCB data; start the do-not-contact list (D-42) — by 16 Dec
- [ ] **Sales lead:** one-page legitimate-interest assessment and a privacy notice (D-42) — by 16 Dec
- [ ] **Sales lead:** pipeline spreadsheet with the stages from the [playbook](docs/sales/outbound-playbook.md) — by 14 Dec
- [ ] **Both:** count the Tyresö rows in the lead list and tag each with trade and "no site / weak site / has a site"; fewer than about 400 usable rows means the low case in R14 — by 16 Dec
- [ ] **Both:** qualify and score the first 60 leads — by 16 Dec
- [ ] **Both:** rehearse the [Swedish scripts](docs/sales/scripts-sv.md) on each other, ten calls each — by 16 Dec
- [ ] **Both:** written offer and order-confirmation emails ready to send — by 18 Dec
- [ ] **Both:** **pilot batch — 30 approaches (15 each) by 23 Dec** (D-21): phone calls only, half with a level-1 image offered and half without (D-44), saying openly that the company is newly started

## Phase 1 — Build while it is quiet (23 December 2026 – 10 January 2027)

Goal: turn what the pilot taught into better tools before full-pace outreach.

- [ ] **Both:** review the pilot: answers, objections heard, minutes per approach; rewrite the opener
- [ ] **Tech lead + Claude:** starter kits two and three (D-39); contact form; quality checks in CI (milestones M1–M2)
- [ ] **Tech lead + Claude:** WSM website v1: all pages in Swedish and English, three concept designs labelled as concepts, organisation number added when it arrives
- [ ] **Sales lead:** 150 qualified, tagged leads ready for January
- [ ] **Both:** intake questionnaire, launch checklist and handover message ready ([delivery SOP](docs/operations/delivery-sop.md))
- [ ] **Sales lead:** bank account open, bookkeeping set up, invoice template with every required field, insurance bought
- [ ] **Both:** follow up every pilot contact who showed interest (first working week of January)
- [ ] **Sales lead:** if F-skatt has not arrived when the first customer is ready to pay, decide between waiting and one invoice through an invoicing company (about 4–6 % of the amount, R13 Q8)

## Phase 2 — Full-pace outreach (11 January – 9 April 2027)

Goal: 6 paying customers (Base scenario); 5 is the pass mark at the checkpoint.

Every week:

- [ ] 31 or more personalised approaches in total (about 6 a day)
- [ ] Every reply answered the same day; every meeting followed by a written offer within 24 hours
- [ ] At most four contacts per business in 14 days, then stop (D-43)
- [ ] Friday, 30 minutes: numbers into [`progress.md`](progress.md), one thing to change next week

Milestones:

- [ ] **By 22 Jan:** the first 100 approaches are done and the image-versus-no-image experiment is read (D-44); check the outcome of the telephone-sales inquiry
- [ ] **By 7 Feb (month 1):** 125 approaches made; first paying customer; first site live within 5 working days of the written yes (M3)
- [ ] **By 7 Feb:** walk-in experiment done for four weeks and compared with calls (D-23)
- [ ] **By 7 Feb:** assumptions in the finance model replaced with real numbers for the first time
- [ ] **By 7 Mar (month 2):** 3 paying customers; change-request flow and uptime monitoring in use (M4)
- [ ] **By 7 Mar:** first Google reviews from founding customers; first real example on the WSM site
- [ ] **By 15 Feb:** start building the Haninge list; open Haninge when fewer than about 125 uncontacted Tyresö prospects remain (D-51)
- [ ] **By 9 Apr (month 3):** 6 paying customers; 400 approaches made in total

### Checkpoint — Friday 9 April 2027 (D-06)

Look at: paying customers, close rate, hours per customer won, plan mix, cancellations, cash.

| Result | Decision |
|---|---|
| 5 or more paying customers and close rate at or above 2 % | Continue; go to Phase 3 |
| 2–4 paying customers | Change one of offer, price or target for the next 6 weeks, then check again |
| 0–1 paying customers after 300+ approaches | Stop the current model; decide together whether to try a different one |

## Phase 3 — Make it repeatable (April – June 2027)

- [ ] Referral offer for existing customers; ask every happy customer for a Google review
- [ ] Case studies with real numbers on the WSM site; pages per trade and per area for inbound search, only where there is something real to show
- [ ] Direct debit for monthly fees once there are 15–20 customers (D-45); minutes of support per site tracked monthly
- [ ] Price list review against the triggers in [offer and pricing](docs/business/offer-and-pricing.md)
- [ ] Move to an aktiebolag when a trigger in D-29 is met — decide at the latest at the month-6 review in July 2027
- [ ] Decide whether "both do both" still works or roles should split

Target by end of June: 18 customers signed, about 17 live sites, about 25,000 kr/month profit.

## Phase 4 — Grow to the goal (July – December 2027)

- [ ] Hold 4 new customers a month while support stays under 20 minutes per site per month
- [ ] Whole of Stockholm; second channel working alongside calls
- [ ] Review the no-binding rule with six months of cancellation data (D-08)
- [ ] 12-month review in January 2028: goal met (D-05)? What does year two look like?

Target by end of December: 42 customers signed, about 36 live sites, about 35,000 kr/month profit.

---

## Start budget

The founders have 5,000–25,000 kr (D-33). Figures from R10 and R13; all are indications read from
search extracts, and the registration e-service shows the exact fee before payment.

| Item | Estimate (kr) | When |
|---|---|---|
| Handelsbolag registration, e-service | about 1,800 | December |
| Beneficial-owner filing | 250 | Within four weeks of registration |
| Partnership agreement: free Almi guide, or an online document | 0–1,500 | December |
| Domain for WSM | 100–300 a year (unverified) | December |
| Professional-indemnity insurance | 2,000–8,000 a year (weak sources — get quotes) | Before the first site goes live |
| Bookkeeping and invoicing software | about 200–360 a month | From January |
| AI tools, phones and other running costs | to about 3,000 a month in total with the row above (finance-model assumption) | From January |
| Reserve for three months of running costs with no revenue | 9,000 | — |
| **Needed to start safely** | **about 13,000–21,000** | |

For comparison, starting as an aktiebolag would need about 2,650 kr in fees and 25,000 kr paid in as
share capital, which stays in the company (R13 Q5).

## How this plan is kept alive

- A founder decision changes [`docs/decisions.md`](docs/decisions.md) first, then the documents that depend on it.
- [`progress.md`](progress.md) gets a dated entry at the end of every working session and the weekly numbers every Friday.
- This file changes only when a milestone, date or target changes.
