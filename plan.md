# WSM — plan

_Version 1.2, 9 December 2026 (after research runs 1 and 2). Decisions are in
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
| Sales | Outbound: phone, email/DM, meetings after interest (D-04). Sole traders are called or visited first; cold email only to companies (D-25) |
| What sets WSM apart | The design is already made, by two named people from the same town, on written terms. Not price, not "no binding", not AI — competitors match all three ([offer](docs/business/offer-and-pricing.md)) |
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
(R12). The first 300 approaches exist to replace the guess with a number.

**Base is the target, not the forecast.** Plan personal money on the Low scenario: about 20
customers and about 15,000 kr a month in month 12 (D-05).

## Dates and lead times that the research fixed

| Date | What | Source |
|---|---|---|
| Around the turn of the year | Organisation number, if the handelsbolag is filed and paid by 11 December. Bolagsverket took about 12 working days in late November and warns that times rise around year-end: filed on 10 December that is about 30 December, a day later the first week of January | R13 Q4 |
| Mid-January to late February 2027 | F-skatt and moms number (2–6 weeks after that). **No invoice can be sent before this.** | R13 Q4, Q8 |
| 5–15 banking days after registration | Business bank account at a large bank (comparison-site figure) | R06 §3, not fact-checked |
| 15 January 2027 | A government inquiry on telephone sales reports. It is framed around consumers; check whether it touches calls to businesses | R13 Q2 |

So WSM can sell and take a written yes in December and January. The order confirmation in the
company's name waits for the organisation number, and the invoice for all three numbers (Q-38).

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
- [ ] **Both:** answer [`docs/open-questions.md`](docs/open-questions.md) — Q-01 to Q-08 and Q-24 to Q-30 by 11 Dec
- [ ] **Both:** decide who is Sales lead and who is Tech lead (D-32) — by 11 Dec
- [x] **Claude:** research run 1 — Swedish company, tax and legal (R10), outreach rules and payments (R11), the demo-first model (R12), fifteen checked legal facts (R13) — done 9 Dec
- [x] **Claude:** research run 2 — what each trade needs (R03), tech stack (R04), operations and tools (R06), AI builders (R07), the local market (R14), fact-check of R08, R09 and R14, completeness review — done 9 Dec
- [ ] **Claude:** research run 3 — fact-check R01, R02 and the run-2 reports; the open items the completeness review listed ([backlog](docs/research/verification-backlog.md))
- [ ] **Both:** half a day on what competitors actually deliver: ask one for its free sketch, read the examples of the three that sit on WSM's prices, and run one Tyresö business through a free AI site builder. Then finish this sentence without the word "local": a Tyresö owner gets from us what they do not get there, namely … (R07, completeness review)

### Company

- [ ] **Both:** before anything is filed, each founder checks their own situation: student aid (CSN), unemployment support or a-kassa, another job, age under 18 (R10 §6) — by 10 Dec
- [ ] **Sales lead:** finish the [name check](docs/company/name-check-wsm.md) by hand (a welding firm is already registered as WSM AB); agree what WSM stands for and the longer name to register, with alternatives (D-50) — by 10 Dec
- [ ] **Both:** write and sign the partnership agreement from [the outline](docs/company/founder-agreement-outline.md) — by 11 Dec, before filing (D-30)
- [ ] **Sales lead:** file the handelsbolag in the verksamt.se e-service and, in the same flow, apply for F-skatt and moms registration (D-29, D-49) — **by 11 Dec**
- [ ] **Sales lead:** file the beneficial-owner registration within four weeks of the company being registered (R10 §2; the deadline was not re-checked in R13)
- [ ] **Sales lead:** book a free advice session with NyföretagarCentrum — the nearest offices are Nynäshamn-Haninge and Botkyrka-Huddinge; none was found in Tyresö (R14); email Företagarna Tyresö to ask about the fee and the next meeting
- [ ] **Sales lead:** start the business bank account application the day the organisation number arrives
- [ ] **Sales lead:** try two invoicing programs and choose the one that does recurring invoices in advance for a handelsbolag (D-45)
- [ ] **Sales lead:** ask for three insurance quotes with the four written questions in D-46; ask two banks about opening time and start fee
- [ ] **Tech lead:** read the terms of the AI coding subscription for business use, and Cloudflare's agency terms, before the company is registered (D-34, D-35)
- [ ] **Both:** customer terms v1 from [the outline](docs/company/customer-terms-outline.md), including the four clauses in D-47; have them read by Företagarna's legal phone line, a lawyer or a start-up adviser before the first customer signs

### Product and tech (milestone M0)

- [ ] **Tech lead:** repository skeleton as in [architecture](docs/tech/architecture.md): Astro, one repository, deploys from GitHub Actions to Cloudflare Pages, all proposals in one project (D-35) — by 15 Dec
- [ ] **Tech lead:** test the launch path once with a real .se domain: www pointed with one record, the bare domain redirected at the DNS host, https on both, a test email before and after (D-48) — by 18 Dec
- [ ] **Tech lead:** register the WSM domain; shared email address; one shared phone number — by 15 Dec
- [ ] **Tech lead + Claude:** WSM one-page website, Swedish first: who the founders are, prices excl. and incl. moms, the seven plain-language terms, and the page "you received a proposal from us" ([spec](docs/tech/showcase-site-spec.md)) — live by 22 Dec
- [ ] **Tech lead + Claude:** first starter kit — trades and local services with the ROT/RUT switch, unless the lead count says otherwise (D-39, [R03](docs/research/03-what-each-trade-needs.md)) — built so that a level-1 picture is a phone screenshot of a draft made from one small data file per prospect (target 10 minutes) — by 22 Dec
- [ ] **Tech lead:** proposal rules built in (D-41): banner, WSM's own no-index header, forms off, no photos or logos from the business, no AI-generated people or premises, deleted after 21 days

### Sales

- [ ] **Sales lead:** document the lead list (how many, which fields, where it came from, how old); move it out of any git repository (D-26) — by 14 Dec
- [ ] **Sales lead:** tag every lead with its company form and source; complete the list from the free Bolagsverket and SCB data; start the do-not-contact list (D-42) — by 16 Dec
- [ ] **Sales lead:** one-page legitimate-interest assessment and a privacy notice (D-42) — by 16 Dec
- [ ] **Sales lead:** pipeline spreadsheet with the stages from the [playbook](docs/sales/outbound-playbook.md) — by 14 Dec
- [ ] **Both:** one day on the lead list: count the Tyresö rows and classify 100 of them by hand — trading or dormant, sells to the public or not, no site / weak site / fine, company form. Fewer than about 400 usable rows means the low case in R14 and Haninge is needed before April — by 16 Dec
- [ ] **Both:** qualify and score the first 60 leads — by 16 Dec
- [ ] **Both:** rehearse the [Swedish scripts](docs/sales/scripts-sv.md) on each other, ten calls each — by 16 Dec
- [ ] **Both:** written offer and order-confirmation emails ready to send — by 18 Dec
- [ ] **Both:** **pilot batch — 30 approaches (15 each) by 23 Dec** (D-21): phone calls only, to businesses WSM can afford to lose rather than the best prospects, alternating between offering the level-1 picture and not (D-44), saying openly that the company is newly started

## Phase 1 — Build while it is quiet (23 December 2026 – 10 January 2027)

Goal: turn what the pilot taught into better tools before full-pace outreach.

- [ ] **Both:** review the pilot: answers, objections heard, minutes per approach; rewrite the opener
- [ ] **Tech lead + Claude:** starter kits two and three, as far as the lead count justifies (D-39); contact form; quality checks in CI (milestones M1–M2)
- [ ] **Tech lead + Claude:** WSM website v1: all pages in Swedish and English, three concept designs labelled as concepts, organisation number added when it arrives
- [ ] **Sales lead:** 150 qualified, tagged leads ready for January; start the Haninge list (D-51)
- [ ] **Both:** intake questionnaire, launch checklist and handover message ready ([delivery SOP](docs/operations/delivery-sop.md))
- [ ] **Sales lead:** bank account open, bookkeeping set up, invoice template with every required field, insurance decided on the three quotes (D-46)
- [ ] **Both:** follow up every pilot contact who showed interest (first working week of January)
- [ ] **Sales lead:** if F-skatt has not arrived when the first customer is ready to pay, decide between waiting and one invoice through an invoicing company (about 4–6 % of the amount, R13 Q8)

## Phase 2 — Full-pace outreach (11 January – 9 April 2027)

Goal: 6 customers signed (Base scenario); 5 is the pass mark at the checkpoint. "Signed" means a written yes and an invoice sent as soon as WSM can invoice — the working default until the founders answer Q-36.

Every week:

- [ ] 31 or more personalised approaches in total (about 6 a day)
- [ ] Every reply answered the same day; every meeting followed by a written offer within 24 hours
- [ ] At most four contacts per business in 14 days, then stop (D-43)
- [ ] Friday, 30 minutes: numbers into [`progress.md`](progress.md), one thing to change next week

Milestones:

- [ ] **By 5 Feb:** the first 100 approaches are done and read for direction — answer rate, conversations, the picture against no picture (D-44); check the outcome of the telephone-sales inquiry
- [ ] **Every week:** one afternoon of visits to sole traders with premises in Tyresö, measured like calls (D-23, if the founders agree)
- [ ] **By 7 Feb (month 1):** 125 approaches made; first written yes; that site ready within 5 working days of the yes, and live as soon as the first invoice can be sent and is paid (D-09, M3)
- [ ] **By 7 Feb:** assumptions in the finance model replaced with real numbers for the first time
- [ ] **By 7 Mar (month 2):** 3 customers signed; change-request flow and uptime monitoring in use (M4)
- [ ] **By 7 Mar:** first Google reviews from founding customers; first real example on the WSM site
- [ ] **By 7 Mar:** open Haninge if fewer than about 125 uncontacted Tyresö prospects remain (D-51)
- [ ] **By 9 Apr (month 3):** 6 customers signed; 400 approaches made in total; the picture-versus-no-picture experiment decided on 300 approaches (D-44)

### Checkpoint — Friday 9 April 2027 (D-06)

Look at: customers signed, close rate, hours per customer won, plan mix, cancellations, cash.

| Result | Decision |
|---|---|
| 5 or more customers | Continue; go to Phase 3. If the close rate is under 1.5 % or a customer costs more than about 45 founder hours, also decide what changes |
| 2–4 customers | Change one of offer, price or target for the next 6 weeks, then check again |
| 0–1 customers after 300+ approaches | Stop the current model; decide together whether to try a different one — the prepared alternative is the smaller "found and correct" product for firms that already have a site ([offer](docs/business/offer-and-pricing.md)) |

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

The founders have 5,000–25,000 kr (D-33). Added up from the reports' own figures (R10 and R13;
R04 and R06, which are not fact-checked), the money needed before the first customer pays is roughly **8,000–26,000 kr**. Most figures
were read from comparison sites; the registration e-service, the bank and the insurers give the
real ones.

| Item | Estimate (kr) | When | Can it wait? |
|---|---|---|---|
| Handelsbolag registration, e-service | about 1,800 | December | No |
| Beneficial-owner filing | 250 | Within four weeks of registration | No |
| Partnership agreement: free Almi guide, or an online document | 0–1,500 | December | No |
| Domain for WSM | about 220–330 a year | December | No |
| Business bank account: possible start fee | 0–2,500 (unconfirmed) | January | Choose the bank on this |
| Bookkeeping and invoicing program | about 350–400 a month | From the first invoice | Until the first invoice |
| Mail on WSM's own domain and one company mobile subscription | about 200–450 a month | December | No |
| AI coding subscription(s) | about 220–2,200 a month | December | Start on the cheapest plan whose terms allow business use |
| Paid hosting plan for the form handler | about 55 a month | First live site | Until the first live site |
| Företagarna membership (legal phone line, templates) | about 1,850 a year | When the company exists | Yes, a month or two |
| Professional-indemnity insurance | not published — get quotes | Before the first site goes live | Decide on the quotes (D-46) |
| Reserve: three months of running costs with no revenue | 3,000–9,000 | — | — |

If money is short, decide the order of cuts now (Q-40). For comparison, starting as an aktiebolag
would need about 2,650 kr in fees and 25,000 kr paid in as share capital (R13 Q5).

## How this plan is kept alive

- A founder decision changes [`docs/decisions.md`](docs/decisions.md) first, then the documents that depend on it.
- [`progress.md`](progress.md) gets a dated entry at the end of every working session and the weekly numbers every Friday.
- This file changes only when a milestone, date or target changes.
