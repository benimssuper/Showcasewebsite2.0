# WSM — progress

_Updated at the end of every working session and every Friday. Newest entries first in the log._

## Where things stand (9 December 2026)

| Area | Status |
|---|---|
| Founder interview | **Done** — 32 questions answered ([record](docs/founder-interview.md)) |
| Decisions | **v1 written** — 39 decisions: 15 decided by the founders, 20 proposed, 4 partly proposed ([log](docs/decisions.md)) |
| Research | **4 of 12 topics done** (R01, R02, R08, R09). 8 topics and all fact-checking still to run ([index](docs/research/README.md)) |
| Offer and price list | **v1 written** — three plans, no binding ([offer](docs/business/offer-and-pricing.md)) |
| Finance model | **v1 written**, all inputs are assumptions ([model](docs/business/finance-model.md)) |
| Sales playbook and Swedish scripts | **Draft v1** — outreach-law section is preliminary |
| Company set-up, partnership agreement outline | **Draft v1** — built on unverified legal and tax facts |
| Customer terms outline, compliance checklist | **Draft v1** — needs legal review |
| Tech architecture, website spec | **Draft v1** — platform prices and terms unverified |
| Delivery procedure, risk register | **Draft v1** |
| Company | Not registered. Name "WSM" not yet checked for availability |
| Code | None yet |
| Customers | 0 approaches · 0 meetings · 0 customers |

## Blocked

| What | Blocked by | Unblocks when |
|---|---|---|
| Research topics R03–R07, R10–R12 | Web search allowance (200 searches per turn across all agents) was used up by the first four reports | A new turn starts: reply "continue" in the session, or raise the search limit |
| Independent fact-check of R01, R02, R08, R09 | Same | Same |
| Company registration | Unverified facts about company forms, fees and tax (R10) | Research run 1 is done, or the founders confirm the facts with Verksamt / Skatteverket themselves |
| Cold email to sole traders | Unverified marketing-law rule (D-25) | Research run 1 (R11) |

## Next actions

**Founders**

1. Read [`docs/decisions.md`](docs/decisions.md); confirm or change the proposals.
2. Answer Q-01 to Q-08 in [`docs/open-questions.md`](docs/open-questions.md).
3. Check that "WSM" is free as a company name and as a .se domain.
4. Document the lead list and move it out of any git repository.
5. Start reading the [partnership agreement outline](docs/company/founder-agreement-outline.md) together.

**Claude (next sessions)**

1. Research run 1: R10 (Swedish company, tax, legal), R11 (outreach rules, reputation, payments), R12 (demo-first model), plus the High-priority items on the [verification backlog](docs/research/verification-backlog.md).
2. Research run 2: R03–R07 and a fact-check of the key prices in R08 and R09.
3. Research run 3: fact-check R01 and R02; completeness review; update decisions and documents.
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
