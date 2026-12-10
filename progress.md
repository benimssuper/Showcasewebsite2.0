# WSM — progress

_Updated at the end of every working session and every Friday. Newest entries first in the log._

## Where things stand (9 December 2026)

| Area | Status |
|---|---|
| Founder interview | **Done** — 32 questions in eight rounds, recorded as 27 answers ([record](docs/founder-interview.md)) |
| Decisions | **v1.2** — 51 decisions: 15 decided by the founders, 32 proposed, 4 partly proposed ([log](docs/decisions.md)) |
| Research | **13 reports done.** Fact-checked: R08–R14. Not yet fact-checked: R01–R04, R06, R07. One-page [summary](docs/research/summary.md); [index](docs/research/README.md) |
| Offer and price list | **v1.2** — same prices; the reasoning was corrected after the fact-check: the prices are mid-market and matched by competitors, not a gap ([offer](docs/business/offer-and-pricing.md)) |
| Finance model | **v1.1** — all inputs are assumptions; Base is the target, Low is what to plan personal money on ([model](docs/business/finance-model.md)) |
| Sales playbook and Swedish scripts | **Draft v3** — rebuilt on the checked outreach rules (R11, R13), with research run 2 applied |
| Company set-up, partnership agreement outline | **Draft v3** — on checked fees, lead times and tax facts (R10, R13) |
| Customer terms outline, compliance checklist | **Draft v3** — still needs a lawyer or adviser to read it |
| Tech architecture, website spec | **Draft v3** — platform figures come from R04, which is not yet fact-checked |
| Delivery procedure, risk register | **Draft v3** |
| Company | Not registered. First name screen done: a welding firm is already registered as WSM AB ([name check](docs/company/name-check-wsm.md)) |
| Code | None yet |
| Customers | 0 approaches · 0 meetings · 0 customers |

## Blocked

| What | Blocked by | Unblocks when |
|---|---|---|
| First invoice | The company does not exist until registered: about 12 working days at Bolagsverket, then 2–6 weeks for F-skatt (R13 Q4) | Late January or February 2027, if the handelsbolag is filed by 11 December |
| Company registration | The founders' answers to Q-08 (personal situations) and Q-26 to Q-28 | The founders answer; then file the same day |

## Next actions

**Founders**

1. Read [`docs/decisions.md`](docs/decisions.md); confirm or change the proposals — especially D-40 to D-49, which are new.
2. Answer Q-01 to Q-08, Q-24 to Q-30 and Q-36 to Q-50 in [`docs/open-questions.md`](docs/open-questions.md).
   The ones that block everything else: Q-08 (personal situations), Q-26 (company form, once more), Q-28 (the name to register), Q-36 (what the checkpoint counts).
3. Each of you: check whether student aid, unemployment support, another job or your age affects starting a company (Q-08) — **before** filing anything.
4. Check that "WSM" is free as a company name, a .se domain and a trademark, and is not close to a name on Svensk Handel's warning list.
5. Sign the partnership agreement ([outline](docs/company/founder-agreement-outline.md)), then file the handelsbolag with F-skatt and moms registration — by 11 December if the first invoice is to go out in late January.
6. Document the lead list, tag each lead with company form and source, and move it out of any git repository.

**Claude (next sessions)**

1. Research run 3: fact-check R03, R04, R06 and R07; the researchable gaps listed in the [research index](docs/research/README.md).
2. Help the founders turn the first 30 pilot calls into numbers (answer rate, conversations, objections word for word).
3. After 15 January 2027: check what the telephone-sales inquiry proposed and whether it touches calls to businesses.
4. Start milestone M0 with the Tech lead: repository skeleton and WSM's one-page site.

## Weekly numbers

Fill in every Friday from the pipeline spreadsheet. Month 1 starts Monday 11 January 2027.

| Week starting | Approaches | Replies | Meetings | Offers sent | New customers | Live sites | Monthly recurring (kr) | Cancellations | Hours per customer won | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 14 Dec 2026 (pilot) | | | | | | | | | | |
| 21 Dec 2026 (pilot) | | | | | | | | | | |
| 11 Jan 2027 | | | | | | | | | | |
| 18 Jan 2027 | | | | | | | | | | |
| 25 Jan 2027 | | | | | | | | | | |
| 1 Feb 2027 | | | | | | | | | | |

Targets (Base scenario): 31 approaches a week; 1 / 3 / 6 customers signed by 7 February / 7 March /
9 April 2027.

## Assumptions still to be replaced by real numbers

| Assumption | Model value | Real value | Measured on |
|---|---|---|---|
| Close rate | 3 % | | |
| Minutes per approach | 40 | | |
| Delivery hours per customer | 10 | | |
| Support minutes per site per month | 20 | | |
| Plan mix A / B / C | 60 / 25 / 15 % | | |
| Monthly cancellations (A and B) | 4 % | | |
| Fixed costs per month | 3,000 kr | | |

## Log

### 9 December 2026 — session 1, continued: research run 1 and reconciliation

- Ran research run 1 with a hard search cap per agent: R10 (Swedish company forms, tax, contracts,
  compliance), R11 (outreach law, the reputation problem, getting paid), R12 (the demo-first
  method), and R13, where a separate fact-checker answered fifteen legal and tax questions from the
  authorities' own pages and corrected the three reports.
- What the check changed: a business buyer, sole traders included, has **no** statutory right of
  withdrawal (one report had said they appear to); registration takes about 12 working days plus
  2–6 weeks for F-skatt, so the first invoice is late January or February 2027; cold email to sole
  traders needs prior consent according to the preparatory works, not only according to blogs.
- Updated the decision log: evidence on nine decisions, D-25 rewritten as "channel by company form",
  ten new proposed decisions D-40 to D-49 (14-day right, what an unsolicited design may contain,
  lead data rules, follow-up rhythm, the first-100 experiment, payment handling, insurance, three
  contract clauses, the DNS launch rule, prices excl. and incl. moms). No founder decision changed.
  (Run 2, below, widened the experiment in D-44 to 300 approaches and added a fourth clause to
  D-47.)
- Updated the offer (seven plain-language terms, prices incl. moms), the plan (three dates fixed by
  the research; file the handelsbolag by 11 December), the open questions (Q-24 to Q-34) and the
  research index and summary.
- Every drafted document was then brought in line with R10–R13 by an editing agent and reviewed
  again (consistency, Swedish language, red team, unverified-claims audit).
- Local-market report (R14): Tyresö has about 4,300 active companies and an estimated 630 reachable
  prospects — about 20 weeks of outreach. Haninge is the proposed second area (D-51).
- Name screen: no Swedish web agency called WSM was found, but a welding firm is registered as
  WSM AB and Bolagsverket has refused a bare three-letter name before. Proposal: register a longer
  name and keep WSM as the brand (D-50). The official register checks are still to do by hand.
- Research run 2: R03 (what each trade needs), R04 (tech stack), R06 (operations and tools), R07 (AI
  builders), a fact-check of R08, R09 and R14, and a completeness review of all thirteen reports.
- **What run 2 corrected.** The claim that WSM's prices sat in nearly empty price bands was refuted:
  competitors publish 595 kr a month, 995 kr with no start fee and no binding, and 12,900 kr one-off,
  and an AI-built offer sits at 5,000 kr + 500 kr a month. The prices stay as a level to test; the
  offer now says plainly what does and does not set WSM apart. The "4 % too expensive" figure was
  from 2016 (2019: 18 %, and 46 % said nobody had time). The launch rule D-48 could not work for
  bare domains on Cloudflare and was rewritten around www.
- Revised 21 proposed decisions and corrected the evidence on 10 more; added 15 questions for the
  founders (Q-36 to Q-50). No founder decision was changed.
- The finance model gained a cancellation sensitivity table and a clear statement that Base is a
  target, not a forecast.

### 9 December 2026 — session 1: interview, research start, documentation v1

- Interviewed the founders in eight rounds (32 questions). Key answers: Sweden only, Tyresö first;
  outbound sales with a design proposed to each business, no template catalogue; AI-assisted coding
  with one developer-founder; both full-time, both sell and build; 5,000–25,000 kr to start;
  6–12 months of runway; all three payment options with the hybrid as lead offer; **no binding
  period**; no aktiebolag at the start; take every kind of business; outreach to start within two
  weeks using an existing scraped lead list; checkpoint after three months.
- Started two research runs (7 general topics, 5 Swedish topics). Four reports were completed and
  saved: R01, R02, R08, R09. The shared web-search allowance (200 per turn) then ran out; the
  remaining agents were stopped so that no report would be written without sources. No independent
  fact-check has run yet.
- Wrote the decision log, offer and price list, finance model (with `tools/finance_model.py`), plan,
  this progress file, `CLAUDE.md`, `README.md`, the research index and the open questions.
- Drafted, with parallel writing agents followed by four reviewers (consistency, Swedish language,
  red team, unverified-claims audit): sales playbook, Swedish scripts, company set-up, partnership
  agreement outline, customer terms outline, compliance checklist, architecture, website
  specification, delivery procedure, risk register, verification backlog.
- Not done: research topics R03–R07 and R10–R12; all fact-checking; name check for "WSM" (the
  search allowance ran out before it could be run).
