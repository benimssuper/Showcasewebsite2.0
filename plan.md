# WSM — plan

_Version 1, 9 December 2026. Decisions are in [`docs/decisions.md`](docs/decisions.md) (D-xx); status
and the session log are in [`progress.md`](progress.md). Tick tasks here as they are done._

## What WSM is

Two founders in Tyresö build websites for local small businesses and sell them by contacting the
business with a design already made for it. WSM hosts and maintains the site and makes changes when
the owner sends a message. Fixed price, three ways to pay, no binding period.

| | |
|---|---|
| Market | Sweden only; Tyresö and nearby first, then Stockholm (D-01) |
| Customer | Any small business with 0–9 employees (D-02) |
| Offer | A: 4,900 kr + 595 kr/month · B: 995 kr/month · C: 12,900 kr one-off — excl. moms (D-07) |
| Terms | No binding period; domain always in the customer's name (D-08, D-11) |
| Sales | Outbound: phone, email/DM, meetings after interest (D-04) |
| Build | AI-assisted coded static sites; changes made by WSM (D-34 to D-36) |
| Company | Handelsbolag now, aktiebolag later — proposed, not yet verified (D-29) |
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
and about half of their working time. The close rate is a guess until the first 100 approaches are
done.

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
- [ ] **Both:** answer [`docs/open-questions.md`](docs/open-questions.md) — by 11 Dec
- [ ] **Both:** decide who is Sales lead and who is Tech lead (D-32) — by 11 Dec
- [ ] **Claude:** research pass 2 — the eight unfinished topics (R03–R07, R10–R12) — next session
- [ ] **Claude:** verification pass on the four finished reports and on the
      [verification backlog](docs/research/verification-backlog.md) — following session
- [ ] **Claude:** update decisions and documents with what pass 2 finds

### Company

- [ ] **Sales lead:** check that "WSM" is free as a company name, as a .se domain and as a trademark; agree what WSM stands for — by 11 Dec
- [ ] **Both:** write and sign the partnership agreement from [the outline](docs/company/founder-agreement-outline.md) — by 18 Dec
- [ ] **Sales lead:** register the company, F-skatt and moms following [company set-up](docs/company/company-setup-sweden.md) — **only after the High-priority items on the verification backlog that concern company form are checked** — submit by 18 Dec
- [ ] **Sales lead:** start the business bank account application the day the organisation number arrives
- [ ] **Sales lead:** choose bookkeeping and invoicing software; get one business-insurance quote
- [ ] **Both:** have the [customer terms outline](docs/company/customer-terms-outline.md) reviewed by a lawyer or a start-up adviser before the first customer signs

### Product and tech (milestone M0)

- [ ] **Tech lead:** repository skeleton as in [architecture](docs/tech/architecture.md) — by 15 Dec
- [ ] **Tech lead:** register the WSM domain; shared email address; one shared phone number — by 15 Dec
- [ ] **Tech lead + Claude:** WSM one-page website, Swedish first, with prices and the six plain-language terms ([spec](docs/tech/showcase-site-spec.md)) — live by 22 Dec
- [ ] **Tech lead + Claude:** level-1 mock-up maker: business name, trade and colours in, image out, in under 10 minutes — by 22 Dec
- [ ] **Tech lead:** first starter kit, chosen from what the lead list contains most of — by 22 Dec

### Sales

- [ ] **Sales lead:** document the lead list (how many, which fields, where it came from, how old); move it out of any git repository (D-26) — by 14 Dec
- [ ] **Sales lead:** pipeline spreadsheet with the stages from the [playbook](docs/sales/outbound-playbook.md) — by 14 Dec
- [ ] **Both:** qualify and score the first 60 leads — by 16 Dec
- [ ] **Both:** rehearse the [Swedish scripts](docs/sales/scripts-sv.md) on each other, ten calls each — by 16 Dec
- [ ] **Both:** written offer and order-confirmation emails ready to send — by 18 Dec
- [ ] **Both:** **pilot batch — 30 approaches (15 each) — by 23 Dec** (D-21)

## Phase 1 — Build while it is quiet (23 December 2026 – 10 January 2027)

Goal: turn what the pilot taught into better tools before full-pace outreach.

- [ ] **Both:** review the pilot: replies, objections heard, minutes per approach; rewrite the opener
- [ ] **Tech lead + Claude:** starter kits two and three (D-39); contact form; quality checks in CI (milestones M1–M2)
- [ ] **Tech lead + Claude:** WSM website v1: all pages in Swedish and English, three concept designs labelled as concepts
- [ ] **Sales lead:** 150 qualified leads with level-1 mock-ups ready for January
- [ ] **Both:** intake questionnaire, launch checklist and handover message ready ([delivery SOP](docs/operations/delivery-sop.md))
- [ ] **Sales lead:** company registered, bank account open, first test invoice created — or a dated fallback if registration is late
- [ ] **Both:** follow up every pilot contact who showed interest (first working week of January)

## Phase 2 — Full-pace outreach (11 January – 9 April 2027)

Goal: 6 paying customers (Base scenario); 5 is the pass mark at the checkpoint.

Every week:

- [ ] 31 or more personalised approaches in total (about 6 a day)
- [ ] Every reply answered the same day; every meeting followed by a written offer within 24 hours
- [ ] Friday, 30 minutes: numbers into [`progress.md`](progress.md), one thing to change next week

Milestones:

- [ ] **By 7 Feb (month 1):** 125 approaches made; first paying customer; first site live within 5 working days of the written yes (M3)
- [ ] **By 7 Feb:** walk-in experiment done for four weeks and compared with calls (D-23)
- [ ] **By 7 Feb:** assumptions in the finance model replaced with real numbers for the first time
- [ ] **By 7 Mar (month 2):** 3 paying customers; change-request flow and uptime monitoring in use (M4)
- [ ] **By 7 Mar:** first Google reviews from founding customers; first real example on the WSM site
- [ ] **By 7 Mar:** Tyresö list running low? Open the next area (Haninge, Nacka, southern Stockholm)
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
- [ ] Case studies with real numbers on the WSM site; pages per trade and per area for inbound search
- [ ] Invoicing and reminders automated; minutes of support per site tracked monthly
- [ ] Price list review against the triggers in [offer and pricing](docs/business/offer-and-pricing.md)
- [ ] Decide on the move to an aktiebolag (D-29) — at the latest at the month-6 review in July 2027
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

The founders have 5,000–25,000 kr (D-33). Proposed split, to be corrected when real prices are
known (all amounts unverified estimates):

| Item | Estimate (kr) | When |
|---|---|---|
| Company registration | 1,000–1,500 | December |
| Domain for WSM | 100–300 a year | December |
| Partnership agreement (template plus one review) | 0–3,000 | December |
| Running costs: AI tools, bookkeeping software, phones, insurance | about 3,000 a month | From January |
| Reserve for three months of running costs with no revenue | 9,000 | — |
| **Needed to start safely** | **about 11,000–14,000** | |

## How this plan is kept alive

- A founder decision changes [`docs/decisions.md`](docs/decisions.md) first, then the documents that depend on it.
- [`progress.md`](progress.md) gets a dated entry at the end of every working session and the weekly numbers every Friday.
- This file changes only when a milestone, date or target changes.
