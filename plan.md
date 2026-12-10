# WSM — plan

_Version 1.3, 10 December 2026 (after research runs 1 and 2 and the red-team review). Decisions are in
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
| Terms | No binding period; 14 days to change your mind after launch; domain always in the customer's name (D-08, D-40, D-11) |
| Sales | Outbound: phone, email/DM, meetings after interest (D-04). Sole traders are called or visited first; cold email only to companies (D-25) |
| What sets WSM apart | Two named people from the same town, a design made before the owner decides anything, and written terms. Not price, not "no binding", not AI — competitors match all three ([offer](docs/business/offer-and-pricing.md)) |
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
(R12). The first 300 approaches exist to replace the guess with a number. The cash picture month
by month, start-up costs included, is in the finance model.

**Base is the target, not the forecast.** Plan personal money on the Low scenario: about 20
customers and about 15,000 kr a month in month 12 (D-05).

## Dates and lead times that the research fixed

| Date | What | Source |
|---|---|---|
| About 8 January 2027, or later | Organisation number, if the handelsbolag is filed and paid by Wednesday 16 December. Bolagsverket took about 12 working days in late November and warns that times rise around year-end. Every day the filing slips moves this a day | R13 Q4 |
| Late January to late February 2027 | F-skatt and moms number (2–6 weeks after that). **No invoice can be sent before this.** | R13 Q4, Q8 |
| Ask the bank; allow up to a month | Business bank account after registration (one comparison site says 5–15 banking days) | R06 §3, not fact-checked |
| 15 January 2027 | A government inquiry on telephone sales reports. It is framed around consumers; check whether it touches calls to businesses | R13 Q2 |

So December is for practice calls and building, not for selling. **No written offer goes out, and
no order is taken, before the organisation number exists and the Swedish customer terms have been
read by an adviser** (D-21, D-47). An order taken earlier would probably bind the two founders
personally (R13 Q18). The first invoice waits for F-skatt and the moms number (Q-38).

## Owners

"Both do both" (D-31), but every task has one name on it (D-32, proposed):

- **Sales lead** — the weekly outreach number, the pipeline, follow-ups, offers.
- **Tech lead** (the developer-founder) — repository, starter kits, quality, launches, security,
  and the invoices and payment checks.
- **Claude** — research, documents, and code in Claude Code sessions.

---

## Phase 0 — Decide, file, practise (10–22 December 2026)

Goal: the company is filed, and both founders have made real calls. Everything else waits. An
earlier version of this phase held about 35 tasks for ten working days; the red-team review showed
it could not be done, so it is cut to three blocks.

### Block 1 — Decide and file (by Wednesday 16 December)

- [ ] **Both:** answer the questions listed first in [`docs/open-questions.md`](docs/open-questions.md) — by Mon 14 Dec
- [ ] **Both:** each founder checks their own situation before anything is filed: student aid (CSN), unemployment support or a-kassa, another job, age under 18 (Q-08, R10 §6). If either of you gets support, do not file until the authority has answered in writing
- [ ] **Both:** answer Q-26 again on the new facts: an aktiebolag's 25,000 kr may be spent in the business, down to the half-capital line (D-29, R13 Q16)
- [ ] **Sales lead:** finish the [name check](docs/company/name-check-wsm.md) by hand; agree what WSM stands for and the longer name to register, with two alternatives (D-50) — by Mon 14 Dec
- [ ] **Both:** sign the five clauses of the partnership agreement that cannot wait — money in, who signs and the 500 kr rule, the tie-break, leaving, the promise to move to an aktiebolag ([outline](docs/company/founder-agreement-outline.md), D-30) — by Tue 15 Dec. The other clauses within a month
- [ ] **Sales lead:** file the handelsbolag in the verksamt.se e-service with a first financial year ending 31 December 2027 and, in the same flow, apply for F-skatt and moms registration (D-29, D-49, R13 Q17) — **by Wed 16 Dec**
- [ ] **Tech lead:** the day the application is filed, and not before: set `company.stage` to `'filed'` in `apps/web/src/config/facts.ts`, build, run `pnpm release-check`, deploy; the status line on the site changes with it (spec section 4)

### Block 2 — The least that must exist before a call (by Monday 14 December)

- [ ] **Sales lead:** document the lead list (how many, which fields, where it came from, how old) and keep it outside every git repository (D-26, Q-03)
- [ ] **Sales lead:** pick 60 companies (AB or HB, not the best-scored) and note for each the company form, where it was checked and the date; re-read each phone number on the business's own page the day before the call and record that as the source (D-21, D-42). How to check is in the [playbook](docs/sales/outbound-playbook.md)
- [ ] **Sales lead:** start the do-not-contact list and the pipeline sheet from [`tools/pipeline-template.csv`](tools/pipeline-template.csv)
- [ ] **Tech lead:** register the WSM domain; one shared mailbox; one mobile number that is printed on the site (Q-11); read the business-use terms of the AI coding subscription before paying for it (D-34)
- [ ] **Tech lead + Claude:** a minimal one-page site, Swedish only: who the two founders are, with photos; the number WSM calls from; prices excl. and incl. moms; the seven terms; "you were called by us" with how to be removed and the short block on proposals that D-41 requires; a true line about the company's status ([spec](docs/tech/showcase-site-spec.md)) — live by Mon 14 Dec. _Built on 10 December in `apps/web` as a draft; it waits for both names and photos, the number, the e-mail address, the postal address and the domain (Q-11, Q-43), which go in `apps/web/src/config/facts.ts` and `apps/web/src/assets/founders/`. Then a founder deploys it by hand once `pnpm release-check` passes, with Email Address Obfuscation off on the Cloudflare zone, and runs `pnpm release-check --url` on the live page (architecture section 9)._
- [ ] **Both:** make the first ten level-1 pictures by hand; no kit or tool is needed for the pilot. A call card may say "jag har gjort ett förslag" only when the picture exists; otherwise use the "not made yet" wording in the scripts
- [ ] **Both:** if you know any business owners (Q-13), show five of them a picture and ask whether it would make them take the call
- [ ] **Both:** rehearse the three call cards in the [Swedish scripts](docs/sales/scripts-sv.md) on each other, ten calls each — Mon 14 Dec

### Block 3 — Pilot calls (Tuesday 15 – Friday 18 December)

- [ ] **Both:** **30 reached owners (15 each), about 90 call attempts** (D-21): phone only, companies only, saying openly that WSM is newly started. Alternate between offering the picture and the level-0 call (D-44)
- [ ] **Both:** **no offer, no order, no invoice.** An owner who wants to buy gets the holding message in the scripts and a meeting in the week of 11 January
- [ ] **Both:** after every call, the outcome code and the owner's own words into the pipeline sheet
- [ ] **Both:** Mon 21 – Tue 22 Dec: review the pilot — dials per reached owner, share who let you send something, objections word for word, minutes per approach; rewrite the call cards

## Phase 1 — Build while it is quiet (23 December 2026 – 10 January 2027)

Goal: turn what the pilot taught into tools and papers. **No outreach contact from 23 December to
8 January.**

- [ ] **Tech lead + Claude:** repository skeleton and the first starter kit — trades and local services with the ROT/RUT switch, unless the lead count says otherwise (D-39, [R03](docs/research/03-what-each-trade-needs.md)) — so that a level-1 picture is a phone screenshot of a draft made from one small data file (target 10 minutes). The proposal rules are built in (D-41). Nothing more is built before the first written yes (D-35)
- [ ] **Tech lead:** read Cloudflare's agency terms **before** any deploy tooling is built (D-35, V-012)
- [ ] **Tech lead + Claude:** version 1 of WSM's site, Swedish only: the page "you received a proposal from us" (D-41) and the privacy notice (D-42) live before the first email to a company and the first contact with a sole trader — by Fri 8 Jan
- [ ] **Claude, then both, then an adviser:** the working papers that only exist as English outlines — Swedish customer terms and data-processing appendix (D-47), a one-page legitimate-interest assessment and a privacy notice (D-42). Företagarna's legal phone line can read them once the company exists
- [ ] **Both:** set up or review one Google Business Profile from start to finish — WSM's own or a friend's business — and time it (D-14, V-019)
- [ ] **Both:** one day on the lead list: count the Tyresö rows and classify 100 by hand — trading or dormant, sells to the public or not, no site / weak site / fine, company form. Fewer than about 400 usable rows means the low case in R14
- [ ] **Sales lead:** 150 qualified, tagged leads ready for January; build the Haninge list (D-51)
- [ ] **Sales lead:** the day the organisation number arrives, apply for the business bank account; ask two banks about time and start fee; ask for three insurance quotes with the four questions in D-46
- [ ] **Tech lead:** the same day the organisation number arrives: in `apps/web/src/config/facts.ts` set `company.stage` to `'registered'`, with `registeredName` and `orgNumber`; build, `pnpm release-check`, deploy, `pnpm release-check --url`. Add `vatNumber` and `fSkatt` only when Skatteverket confirms them (spec section 4)
- [ ] **Tech lead:** try two invoicing programs and choose the one that does recurring invoices in advance for a handelsbolag (D-45); invoice template with every required field
- [ ] **Sales lead:** file the beneficial-owner registration within four weeks of the company being registered (R10 §2; the deadline was not re-checked in R13); book a free session with NyföretagarCentrum (nearest offices Nynäshamn-Haninge and Botkyrka-Huddinge, R14)
- [ ] **Both:** half a day on what competitors actually deliver: ask one for its free sketch, read the examples of the three that sit on WSM's prices, run one Tyresö business through a free AI site builder — then answer Q-50
- [ ] **Both:** confirm or change the rows marked *Proposed* in [`docs/decisions.md`](docs/decisions.md); answer the remaining open questions
- [ ] **Claude:** research run 3 — the four High rows the [backlog](docs/research/verification-backlog.md) marks for the pilot, then the fact-check of R01–R04, R06 and R07

## Phase 2 — Full-pace outreach (11 January – 9 April 2027)

Goal: 6 customers signed (Base scenario). The pass mark at the checkpoint is **5 paying customers**:
first invoice paid by 9 April and the 14 days not used — the working default until the founders
answer Q-36.

Before the first written offer (D-47): the organisation number exists; the Swedish terms and the
data-processing appendix have been read by an adviser and go out with the offer.

Every week:

- [ ] 31 or more personalised approaches in total; more from February if the founders say yes to Q-52
- [ ] Two call blocks every working day for both founders, with call attempts counted
- [ ] Every reply answered the same day; every meeting ends with a day and a time for the next call, and the written offer follows within 24 hours
- [ ] The cap in D-43: four contacts, six call attempts, at most one unanswered attempt a day and one voicemail per business in 14 days, then stop
- [ ] One afternoon of visits to sole traders with premises in Tyresö, measured like calls (D-23, if the founders agree)
- [ ] Friday, 30 minutes: numbers into [`progress.md`](progress.md), one thing to change next week

Milestones:

- [ ] **Week of 11 Jan:** one follow-up call to every pilot owner who showed interest; meetings with those who wanted to buy
- [ ] **By Fri 29 Jan:** the launch path tested once on WSM's own .se domain: www pointed with one record, the bare domain redirected at the DNS host, https on both, a test email before and after (D-48)
- [ ] **By Fri 5 Feb:** the first 100 approaches done and read for direction (D-44); first written yes; that site ready within 10 working days of the yes — the target for the first five customers; the finance model's assumptions replaced with real numbers for the first time; check the outcome of the telephone-sales inquiry
- [ ] **By Fri 5 Mar:** 250 approaches made — the ones that can still become a paid invoice by 9 April; 3 customers signed; change requests and uptime monitoring in use (M4); the first real example on the WSM site, with the customer's permission; Haninge opened as the main area if fewer than about 125 uncontacted Tyresö prospects remain (D-51)
- [ ] **By Fri 9 Apr:** 400 approaches made; 6 customers signed and at least 5 paid; the experiment decided on 300 approaches (D-44)

### Checkpoint — Friday 9 April 2027 (D-06)

Look at: paying customers, close rate on approaches made up to 5 March, hours per customer won,
plan mix, cancellations, cash. Five is far from certain even if the guessed 3 % is right (D-06).

| Result | Decision |
|---|---|
| 5 or more paying customers | Continue; go to Phase 3. If the close rate is under 1.5 % or a customer costs more than about 45 founder hours, also decide what changes |
| 2–4 paying customers | Change one of offer, price or target for the next 6 weeks, then check again |
| 0–1 paying customers after 300+ approaches | Stop the current model; decide together whether to try a different one — the prepared alternative is the smaller "found and correct" product for firms that already have a site ([offer](docs/business/offer-and-pricing.md)) |

## Phase 3 — Make it repeatable (April – June 2027)

- [ ] Referral offer for existing customers; every customer is asked for a Google review three to four weeks after launch (D-18)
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
| Business bank account: possible start fee | 0–2,500 (unconfirmed) | When the organisation number arrives | Choose the bank on this |
| Bookkeeping and invoicing program | about 350–400 a month | From the first invoice | Until the first invoice |
| Mail on WSM's own domain and one company mobile subscription | about 200–330 a month (R06) | December | No |
| AI coding subscription(s) | about 220–2,200 a month | December | Start on the cheapest plan whose terms allow business use |
| Paid hosting plan for the form handler | about 55 a month | First live site | Until the first live site |
| Företagarna membership (legal phone line, templates) | about 1,850 a year | When the company exists | Only until the first written offer, if its legal line is the adviser who reads the terms (D-47) |
| Professional-indemnity insurance | not published — get quotes | Before the first site goes live | Decide on the quotes (D-46) |
| Reserve: three months of running costs with no revenue | 3,000–9,000 | — | — |

If money is short, decide the order of cuts now (Q-40). For comparison, starting as an aktiebolag
would need about 2,650 kr in fees and 25,000 kr paid in as share capital, which may then be spent
in the business down to the half-capital line (R13 Q5, Q16).

## How this plan is kept alive

- A founder decision changes [`docs/decisions.md`](docs/decisions.md) first, then the documents that depend on it.
- [`progress.md`](progress.md) gets a dated entry at the end of every working session and the weekly numbers every Friday.
- This file changes only when a milestone, date or target changes. **Dated tasks live here and nowhere else.**
