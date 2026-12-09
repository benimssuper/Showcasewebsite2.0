# Research — index and status

_Last updated: 9 December 2026._

## Status at a glance

| # | Topic | Scope | Status |
|---|---|---|---|
| R01 | [Competitor landscape and pricing](01-competitor-landscape-and-pricing.md) | US / UK / EU | **Done**, sourced; independent fact-check not yet run |
| R02 | [Business model and unit economics](02-business-model-and-unit-economics.md) | US / UK / EU | **Done**, sourced; independent fact-check not yet run |
| R03 | Customers and verticals | General | **Not done** — stopped when the search budget ran out |
| R04 | Tech stack and delivery | General | **Not done** — stopped when the search budget ran out |
| R05 | Sales and customer acquisition | General | Not started |
| R06 | Legal, operations and risk | General | Not started |
| R07 | AI website builders and differentiation | General | Not started |
| R08 | [Sweden: competitors and pricing in SEK](08-sweden-competitors-and-pricing.md) | Sweden | **Done**, sourced; independent fact-check not yet run |
| R09 | [Sweden: market and customers](09-sweden-market-and-customers.md) | Sweden | **Done**, sourced; independent fact-check not yet run |
| R10 | Sweden: company forms, tax, contracts, compliance | Sweden | **Not done** — stopped when the search budget ran out |
| R11 | Sweden: outreach rules, reputation, payments | Sweden | **Not done** — stopped when the search budget ran out |
| R12 | The demo-first outbound model | Sweden + general | Not started |

A one-page summary of the findings so far is in [`summary.md`](summary.md).

Also open: the [verification backlog](verification-backlog.md) — every statement in the other
documents that is marked "(unverified)".

## What the four finished reports cover

- **R08** — more than 60 real Swedish price points: do-it-yourself builders, the directory companies
  that sell by phone, 25 done-for-you subscription providers, 13 fixed-price providers, agency and
  freelancer rates, and the booking and delivery platforms. It ends with a map of crowded and empty
  price bands. WSM's price list (D-07) comes from this report.
- **R09** — how many Swedish small businesses there are per trade, how many lack a website, why
  (most doubt it would bring sales; very few say price), the warnings Swedish authorities publish
  about phone-sold websites, a ranking of trades for an outbound team, and rough market-size
  arithmetic.
- **R01** — the same price mapping for the US, UK, Germany and the Netherlands, for comparison.
- **R02** — one-off versus subscription versus hybrid models, published contract terms and
  cancellation benchmarks, and a unit-economics model.

## How the research was done, and its limits

- Each report was written by a separate research agent using web search only. **Direct page loading
  is blocked in this environment**, so every figure was read from a search-result extract of the
  cited page, not from the page itself. Re-check a figure on the live page before quoting it to a
  customer or relying on it in a contract.
- Each report labels confidence: high (the vendor's or authority's own page), medium (reputable
  independent source), low (vendor blog, forum, single source).
- Web search is capped at **200 searches per turn across all agents**. The first four reports used
  the whole allowance (37–73 searches each). The other agents were stopped on purpose so that no
  report would be written from memory.
- The planned second step — an independent sceptic re-checking the most important claims in each
  report — has **not** run for any report yet.

## Plan for the remaining research

Each run fits inside one turn's search allowance. Swedish topics go first because they decide
company form, outreach rules and the sales method.

| Run | Content | Search allowance |
|---|---|---|
| 1 | R10, R11, R12 (about 35 searches each) and the High-priority items on the verification backlog | about 165 |
| 2 | R03, R04, R05, R06, R07 (about 22 searches each) and a fact-check of the key prices in R08 and R09 | about 170 |
| 3 | Fact-check of R01 and R02, a completeness review across all twelve reports, then an update of decisions and documents | about 120 |

The research briefs are saved in [`../../tools/research/`](../../tools/research/) as workflow
scripts:

- `run1-sweden-pass2.workflow.js` — run 1, ready to launch: R10, R11 and R12 with a hard cap of
  35 searches each, then one sceptic (55 searches) who fact-checks them and works through the
  High-priority backlog.
- `global-research.workflow.js` and `sweden-research.workflow.js` — the original, uncapped scripts
  with all twelve briefs. For runs 2 and 3, copy the briefs that are still open, add the same hard
  search cap, and remove the topics that are already done.

## Using the research

- Cite a report as R08, R09 and so on, with the section where useful.
- A decision that rests on a report names it in the "Why / evidence" column of
  [`../decisions.md`](../decisions.md).
- When a later run corrects a figure, fix the report, add a line to its verification log, and update
  every document that used the figure.
