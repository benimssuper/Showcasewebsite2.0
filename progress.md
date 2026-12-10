# WSM — progress

_Updated at the end of every working session and every Friday. Newest entries first in the log._

## Where things stand (10 December 2026)

| Area | Status |
|---|---|
| Founder interview | **Done** — 32 questions in eight rounds, recorded as 27 answers ([record](docs/founder-interview.md)) |
| Decisions | **v1.3** — 51 decisions: 15 decided by the founders, 32 proposed, 4 partly proposed ([log](docs/decisions.md)). 18 proposals were revised on 10 December after the red-team review; no founder decision changed |
| Open questions | 54, of which **fifteen block the filing, the one-page site and the pilot** — listed first in [open questions](docs/open-questions.md) |
| Research | **13 reports done.** Fact-checked: R08–R14. Not yet fact-checked: R01–R04, R06, R07, and the four follow-up answers R13 Q16–Q19. One-page [summary](docs/research/summary.md); [index](docs/research/README.md); [what is still unverified](docs/research/verification-backlog.md) |
| Offer and price list | **v1.3** — same prices. New: the 14 days count from launch, a plain founding price, the buy-out formula fixed, the phone wording gives the real prices ([offer](docs/business/offer-and-pricing.md)) |
| Finance model | **v1.2** — now with a cash table from December to June and hours spent ([model](docs/business/finance-model.md)) |
| Working documents (playbook, scripts, company set-up, agreement outline, terms outline, compliance, architecture, site spec, delivery procedure, risks) | **v4** — cut to their word budgets, reviewed four ways, then corrected after the red-team review |
| Company | Not registered. First name screen done: a welding firm is already registered as WSM AB ([name check](docs/company/name-check-wsm.md)) |
| Code | **The one-page site is built, not published.** `apps/web`: Astro, no JavaScript, no cookies, nothing loaded from another domain. Its texts are tested word for word against the spec and S11. It is a draft (noindex, placeholders shown) until the founders' details are filled in |
| Customers | 0 approaches · 0 meetings · 0 customers |

## Blocked

| What | Blocked by | Unblocks when |
|---|---|---|
| Company registration | The founders' answers to Q-08 (personal situations), Q-26 (company form, on the new facts) and Q-28 (the name to register) | The founders answer; then file the same day |
| Written offers and orders | The company does not exist; the Swedish customer terms are not written or read by an adviser (D-21, D-47) | Organisation number (about 12 working days after filing, longer around year-end) and the terms read |
| First invoice | F-skatt and the moms number, 2–6 weeks after the organisation number (R13 Q4) | Realistically February 2027 |
| Written messages to sole traders | Whether a spoken yes counts as consent was not found (V-001) | A lawyer or Konsumentverket's guidance; until then the owner writes first (D-25) |
| Publishing the one-page site | Both full names and a real photo of each; the phone number and e-mail address (Q-11); the postal address (Q-43); the domain | The details are in `apps/web/src/config/facts.ts` and `pnpm release-check` passes; then a founder deploys by hand, with Cloudflare's Email Address Obfuscation off (V-053) |

## Next actions

Dates are in [`plan.md`](plan.md).

**Founders**

1. Answer the questions listed first in [`docs/open-questions.md`](docs/open-questions.md).
2. Each of you: check whether student aid, unemployment support, another job or your age affects starting a company (Q-08) — **before** filing anything.
3. Finish the name check by hand and choose the name to register.
4. Sign the five clauses of the partnership agreement that cannot wait; file the handelsbolag with F-skatt and moms registration.
5. Document the lead list; pick and tag 60 companies for the pilot; rehearse the call cards.
6. For the site, by Sunday 13 December: both full names, one real photo each (not stock, not AI), the number WSM calls from, the shared e-mail address, the postal address and the domain. Answer Q-54: keep or drop the one extra call six months after "not now", which the site now states.
7. Before publishing: read every sentence of the site aloud, turn off Email Address Obfuscation on the Cloudflare zone, deploy `apps/web/dist` by hand, run `pnpm release-check --url` (spec section 10).
8. Pilot calls: 30 reached owners, companies only, no offer or order.

**Claude (next sessions)**

1. When the founders send their details: fill in `facts.ts`, add the photos, run every check, and hand the build to a founder to publish. Change the status line the day the company is filed (plan.md).
2. Draft the working papers that only exist as outlines: Swedish customer terms and data-processing appendix, the legitimate-interest assessment, the privacy notice.
3. Research run 3: the four High rows the backlog marks for the pilot, an independent check of R13 Q16–Q19, then the fact-check of R01–R04, R06 and R07.
4. Turn the pilot calls into numbers with the founders.
5. After 15 January 2027: check what the telephone-sales inquiry proposed.

## Weekly numbers

Fill in every Friday from the pipeline sheet ([template](tools/pipeline-template.csv)). Month 1 starts Monday 11 January 2027.

| Week starting | Call attempts | Approaches | Yes to send | Meetings | Offers sent | Customers signed | Customers paid | Live sites | Monthly recurring (kr) | Cancellations | Hours per customer won | Notes |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 14 Dec 2026 (pilot) | | | | | | | | | | | | |
| 11 Jan 2027 | | | | | | | | | | | | |
| 18 Jan 2027 | | | | | | | | | | | | |
| 25 Jan 2027 | | | | | | | | | | | | |
| 1 Feb 2027 | | | | | | | | | | | | |

Targets (Base scenario): 31 approaches a week; 1 / 3 / 6 customers signed by 5 February / 5 March /
9 April 2027; at least 5 paid by 9 April.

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

### 10 December 2026 — session 3: the one-page site restyled

- **The van now covers the first screen.** WSM, the number, the headline and both founders' photos sit on one pine-green panel that ends in the yellow pinstripe; before, the panel was a thin strip above a white page. The photos carry a white keyline, like decals on the van. The footer is unchanged in idea (the back doors).
- **Lettering:** "WSM" gets a signal-yellow drop shade, as a sign-maker letters a van door. It is drawn as a hidden copy of the letters, not a text-shadow, so the contrast test can still measure the white letters. The plan letters A, B and C wear the same lettering as the term numbers, because both are cited by letter or number.
- **Type and layout:** a clearer type scale; the two short answers (price, what you are tied to) are now the largest text after the headline; each headline sentence starts on its own line; section headings take one third of the width, the text two thirds.
- **No word changed.** Unit tests (50), type check and browser tests (29 on phone and desktop, including axe and the ten-second test) pass on the draft. Also checked by screenshot with temporary sample names, number and grey stand-in photos (not committed), and at 320, 820, 1024 and 1440 px: no sideways scroll.
- Taken from the branch of session 2 (`claude/tender-bohr-8gklbe`), which held the site; this branch was fast-forwarded to it first.

### 10 December 2026 — session 2: the one-page site

- **Built WSM's one-page site** in `apps/web` (Astro 7, TypeScript, pnpm workspace), following spec section 9 and the proposed stack in D-35 to D-39. Swedish only; no JavaScript, cookies or third-party requests; a Content-Security-Policy in `public/_headers`.
- **One source for every text.** The Swedish texts are in `src/content/copy.ts`, the prices in `src/content/prices.ts`; amounts incl. moms are computed. Unit tests compare them block by block with the spec, S11 and the offer, and the browser tests compare the built page with S11.
- **Nothing invented.** Names, photos, number, e-mail, address and domain are empty in `src/config/facts.ts`. The page shows the documents' placeholders, is marked noindex, and `pnpm release-check` refuses it until all are filled in. A fact of the wrong shape stops the build.
- **Design:** three directions were made and judged by three judges (owner, director, compliance); the winner letters the header like a tradesperson's van: WSM and the number on a pine-green panel with a yellow pinstripe, the rest plain.
- **Review:** five reviewers (content, Swedish, accessibility, visual, technical) with an adversarial check on each finding: 39 confirmed, 16 rejected, all 39 dealt with. After the fixes, Lighthouse on a sample build with stand-in photos and the production headers: 100 in performance, accessibility, best practices and SEO; 112 KB in all, largest paint 0.8 s on simulated mobile.
- **"Har vi ringt er?" now matches D-43.** It promised "Sedan slutar vi" (then we stop), but D-43 allows one more attempt six months after "not now" and excepts booked meetings. Decisions win: the spec and the site now say both. New Q-54 asks whether to keep that second attempt.
- **Cloudflare:** Email Address Obfuscation would turn every e-mail address on the page into "[email protected]", because the CSP blocks Cloudflare's script (unverified, V-053). Added to the launch checks in architecture section 9; `pnpm release-check --url` detects it on the live page.
- **Documents:** spec section 9 records the page's order, extra items and site-only texts, and section 10 adds two checks; S11 records the date the terms last changed; plan.md has tasks to change the status line on filing and registration; CLAUDE.md and the README list the commands.
- **Deferred to version 1:** a 404 page (Cloudflare Pages serves the home page for an unknown path), English, the FAQ, `/forslag/` and the privacy page.
- Not ticked in plan.md: the site task in Block 2 is done only when the site is live.

### 10 December 2026 — session 1, final part: budgets, reviews, red team

- The ten working documents were rewritten to hard word budgets (from about 150,000 words in total
  to about 40,000) and reviewed four ways: consistency, Swedish language, unverified claims, red
  team. The first three fixed what they found. The
  [verification backlog](docs/research/verification-backlog.md) now exists: 52 rows, 20 of them
  High.
- **The red-team review found 38 gaps, nine of them serious.** Its verdict: the documents are honest
  about what is unknown, but did not yet make two first-time sellers able to call, and the plan was
  tighter than it admitted. Every finding has a ruling in
  [`tools/research/red-team-2026-12-10-findings.md`](tools/research/red-team-2026-12-10-findings.md).
- What changed because of it (all proposals; no founder decision was changed):
  - **No offer or order in the pilot.** An order taken before the company exists would probably
    bind the founders personally, on terms nobody has checked (D-21, R13 Q18).
  - **Phase 0 was cut from about 35 tasks to three blocks:** decide and file; the least that must
    exist before a call; pilot calls on 15–18 December to companies only. No outreach contact from
    23 December to 8 January.
  - **The company form question was reopened with checked facts:** an aktiebolag's 25,000 kr is not
    locked, but duties start once half of it is used up (R13 Q16); a handelsbolag's first financial
    year may run to 31 December 2027 (R13 Q17). Filing target moved to 16 December at the latest.
  - **The checkpoint counts paid invoices,** as the founders' own word "paying" says, and five by
    9 April is far from certain even at the guessed 3 % (D-06).
  - The 14 days now count from launch (D-40); the founding price is a plain price with nothing
    asked in return (D-18); the buy-out formula no longer takes the founding discount back (D-12);
    customers get their site if WSM stops (D-11); a hard cap on call attempts and a definition of a
    "no" (D-43); the experiment stays off the best leads (D-44); nothing is built ahead of a sale
    beyond one kit (D-35); written terms go out with the offer (D-47).
  - The finance model no longer says cash is not a problem: the cash table shows a low point of
    about 6,000–7,000 kr below zero on the cheapest tools and 17,000–20,000 kr on the full cost
    level, before insurance.
- The scripts gained three complete call cards, six missing objection replies, a holding message
  for the pilot, a letter for sole traders and a separate review request; the playbook gained a
  funnel table, outcome codes and a daily call rhythm; the delivery procedure gained the missing
  steps between a yes and money in the bank and now holds the only launch checklist.
- A closing check went through all 38 findings: 36 closed, one deferred (the Swedish terms and
  privacy papers, a January task), and one settled by a ruling — sales texts live in the scripts,
  texts sent during delivery in the delivery procedure, website copy in the site specification.
  The check found no broken links, and the finance document matches the script's output.
- Not done, and next: the minimal one-page site; the Swedish customer terms, data-processing
  appendix, legitimate-interest assessment and privacy notice; research run 3.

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
