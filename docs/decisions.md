# Decision log

_Last updated: 9 December 2026. This file is the single source of truth. If another document
disagrees with it, this file wins and the other document is wrong._

**Status key**

- **Decided** — the founders chose this in the [founder interview](founder-interview.md).
- **Proposed** — recommended by the plan, not yet confirmed by the founders. Treat as the working
  default until someone says otherwise.
- **Open** — needs an answer; listed in [`open-questions.md`](open-questions.md).

**Evidence key** — _R08_ etc. point to reports in [`research/`](research/README.md).
"Unverified" means the statement comes from general knowledge, not from a checked source, and is on
the [verification backlog](research/verification-backlog.md).

---

## Business

| ID | Decision | Status | Why / evidence |
|---|---|---|---|
| D-01 | **Sweden only.** Start in **Tyresö and neighbouring areas**, then the rest of Stockholm. | Decided | Founders live here; local presence is the strongest trust signal against the phone-sales reputation problem (R09 §6). |
| D-02 | **Customer = any small business (0–9 employees) in the home area.** Focus is by place, not by industry, for the first 3 months. | Decided | Founder choice. R09 recommends firms with 0–9 employees only: larger firms already have sites and buy from agencies. |
| D-03 | **Product = a website designed for one specific business and proposed to it. No template catalogue.** Done-for-you: WSM builds, hosts and maintains. | Decided | Founder choice. Matches the finding that owners without a site doubt it will pay off (62–82 %) rather than finding it too expensive (4 %), so showing the result first matters (R09 §4). |
| D-04 | **Sales motion = outbound**: phone calls and email/DM, with meetings (in person or video) once an owner is interested. | Decided | Founder choice. Only 18 % of owners without a site plan to get one, so inbound demand is weak (R09). |
| D-05 | **12-month goal: 30,000–40,000 kr/month in profit** (before the founders' own tax), with a rising trend. | Decided | Equals the Base scenario in the [finance model](business/finance-model.md): about 42 customers signed and 36 live sites in month 12. |
| D-06 | **Checkpoint after 3 months of real outreach: fewer than 5 paying customers means the offer, price or target changes.** Proposed date: **Friday 9 April 2027**. | Decided (rule) / Proposed (date) | Founder choice. Date assumes full-pace outreach from Monday 11 January 2027. |

## Offer and price

| ID | Decision | Status | Why / evidence |
|---|---|---|---|
| D-07 | **Price list v1, all prices excl. moms.** Three ways to pay, the hybrid is the lead offer:<br>**A. Start + månad** — 4,900 kr start + 595 kr/month<br>**B. Bara månad** — 0 kr start, 995 kr/month<br>**C. Engångspris** — 12,900 kr, including 12 months of hosting and support; after that an optional care plan at 295 kr/month | Decided | Founders chose "all three, lead with hybrid". Each option costs the customer about 12,000 kr in year 1. This sits above the saturated 299–399 kr/month band and below agency prices of 15,000–50,000 kr; the one-off sits in the nearly empty 10,000–20,000 kr band (R08). |
| D-08 | **No binding period.** A customer can cancel at any time. If a customer stops paying, the site is closed. WSM accepts losing the build cost on customers who leave early. | Decided | Founder choice. It is the opposite of the 12–36 month auto-renewing contracts that Swedish owners have been burned by (R08 §B, R09 §6). |
| D-09 | **Billing mechanics:** monthly fee invoiced in advance; cancellation by email takes effect at the end of the paid month; start fee (A) and one-off price (C) are invoiced when the customer approves the design, **before** the site goes live on their domain. | Proposed | Protects cash and limits the loss from D-08. Legal wording to be checked — see backlog. |
| D-10 | **Non-payment:** reminder after the due date → written warning → site replaced by a neutral "temporarily unavailable" page 30 days after the due date → closed after 60 days. The customer's domain and email are never held hostage. | Proposed | Founders said "if they stop paying, we close the website". The steps and the fees that may be charged need legal checking (unverified). |
| D-11 | **Ownership.** The domain is always registered in the **customer's** name. Text and photos the customer supplies stay theirs. Plans A and B: WSM owns design and code while the subscription runs. Plan C: the customer owns the finished site. | Proposed | Ownership and exit terms are what buyer guides warn about most; stating them openly is a cheap differentiator (R01, R08). |
| D-12 | **Buy-out for plans A and B:** the customer can take over the site at any time for 12,900 kr minus the start fee already paid (A: 8,000 kr; B: 12,900 kr). After 24 paid months the site is handed over free on request. | Proposed | Answers the "rented website" objection (R01, R02 §2.3). Numbers are a first suggestion. |
| D-13 | **Changes after launch: the customer messages WSM and WSM makes the change.** Included: up to **60 minutes of changes per month**, not saved up. More than that is quoted at an hourly rate. | Decided (model) / Proposed (limit) | Founder choice. "One hour or 1–10 changes a month" is the normal allowance in Swedish offers (R08). Support time per site is the variable that decides how many customers two people can carry (R02 §3.5). |
| D-14 | **Included in every plan:** design and build of the site (up to about 5 pages or one long page), hosting, SSL, backups, connection of a .se domain, booking link or embed, menu or price list, contact form, click-to-call, map, Google Business Profile set-up or clean-up, basic local SEO, Swedish text written from a short intake, support in Swedish and English. | Proposed | This is what Swedish buyers expect one price to cover (R08). Booking and menu links are the founders' day-one must-haves. |
| D-15 | **Paid extras (first suggestion, excl. moms):** on-site photo session 1,900 kr · English (or other) language version 1,900 kr · extra page 900 kr · business email set-up 900 kr + the mailbox cost · extra change time 750 kr/hour · webshop by quote. | Proposed | The founders can deliver all four extras themselves. Prices are WSM's own starting points, **not** researched market prices. |
| D-16 | **Scope: take every kind of business, including restaurants and webshops.** | Decided | Founder choice. |
| D-17 | **Guardrails for D-16:** (1) a real webshop (cart + checkout) is always a separate quote and is built on a hosted shop platform, never custom checkout code; (2) restaurants and cafés pay the start fee or first month before launch like everyone else — no exceptions for "pay when we open". | Proposed | Restaurants have the highest bankruptcy rate (about 3.3 % a year); a small webshop is a different, heavier product (R08, R09). |
| D-18 | **Founding-customer offer:** the first 5 customers get the start fee halved (A: 2,450 kr) in return for permission to show their site as an example and an honest Google review. Never say "we need reference customers" on a cold call. | Proposed | WSM has no portfolio yet. The phrase "we need reference customers" is the textbook opening of the website phone scam described by Internetstiftelsen (R09 §6). |
| D-19 | **Prices are published** on WSM's website. | Proposed | Hidden prices are what the phone sellers do; productized competitors publish theirs (R08). |

## Sales

| ID | Decision | Status | Why / evidence |
|---|---|---|---|
| D-20 | **First-contact asset: a "demo ladder".** Level 1 — a personalised mock-up image (their name, trade, colours) for every approach. Level 2 — a live one-page demo on a private preview link for owners who reply or for the most promising prospects. Level 3 — the full site, only after a yes. | Proposed | Founders are undecided. A free sketch before purchase is already used by Swedish competitors, so it is expected, not unique (R08). Effort per approach must stay near 40 minutes for the numbers to work ([finance model](business/finance-model.md)). The dedicated research on this (R12) is not finished. |
| D-21 | **Outreach starts within two weeks** (by 23 December 2026) as a small pilot batch; full pace from Monday 11 January 2027. | Decided (start) / Proposed (pilot + full pace) | Founder choice. The weeks around Christmas and New Year are slow for reaching owners; use them to build. |
| D-22 | **Channels in use:** phone, email/DM, meetings after interest. Walk-ins were not chosen. | Decided | Founder choice. |
| D-23 | **Test walk-ins as an experiment:** one afternoon a week in Tyresö for the first month, compared against calls on the same metrics. | Proposed | Being a visible local is the hardest thing for a phone scammer to fake. Decide with data. |
| D-24 | **Trust kit on every contact:** real names, a written offer by email after every call, no decision demanded on the phone, organisation number once registered, published prices and terms. | Proposed | Mirrors the official warnings about website phone sales point by point (R09 §6). |
| D-25 | **Email rule until the law is checked:** cold email only to companies (AB, HB) at company addresses, with a clear sender and an easy opt-out; sole traders (*enskild firma*) are approached by phone, not by cold email. | Proposed | Swedish marketing law treats unsolicited email to natural persons differently from email to companies (unverified — top item on the backlog). |
| D-26 | **Leads:** the existing scraped list is the starting pool. It is kept **outside this repository**. | Decided (list exists) / Proposed (handling) | The list contains personal data for sole traders (GDPR). Size, fields and source still need documenting. |

## Company and team

| ID | Decision | Status | Why / evidence |
|---|---|---|---|
| D-27 | **Name: WSM.** No domain, logo or accounts yet. | Decided | Founder answer. Name and domain availability not yet checked. |
| D-28 | **No aktiebolag at the start** (less than 25,000 kr available). | Decided | Founder answer. |
| D-29 | **Register a handelsbolag (HB) now; move to an AB when the business has 25,000 kr of its own cash, at the latest when it is reviewed at month 6.** | Proposed | Two people cannot share one *enskild firma*. An HB is cheap and quick but both partners are personally liable for all its debts (unverified — the Swedish company research, R10, is not finished). |
| D-30 | **50/50 ownership, written down before the first invoice** in a partnership agreement (*kompanjonsavtal*). | Decided | Founder answer. |
| D-31 | **Both founders sell and build.** | Decided | Founder answer. |
| D-32 | **Named owners inside "both do both":** the developer-founder is **Tech lead** (stack, quality, security, customer sites); the other founder is **Sales lead** (weekly outreach number, CRM, follow-ups). Each still does both kinds of work. | Proposed | With no sales experience and shared duties, nobody owns the outreach number unless a name is on it. |
| D-33 | **Money:** total start budget 5,000–25,000 kr; no salaries until the business can pay them; all spending above 500 kr agreed by both. | Proposed | Founder budget answer; the rest is a starting rule for the partnership agreement. |

## Product and technology

| ID | Decision | Status | Why / evidence |
|---|---|---|---|
| D-34 | **Sites are coded with AI assistance** (Claude Code), not built in Wix or WordPress. | Decided | Founder answer; one founder is a developer. |
| D-35 | **Stack: static sites built with Astro, hosted on Cloudflare, one repository with shared building blocks and one folder per customer.** | Proposed | Static hosting keeps cost per site near zero and support time low (R02 §3). Platform prices and terms not yet verified (R04 not finished). |
| D-36 | **Customers do not get a CMS.** Content lives in files in the repository; changes are made by WSM. | Proposed | Follows from D-13. Removes a whole class of build and support work. |
| D-37 | **Booking, ordering and payments are linked or embedded, never built:** Bokadirekt and similar for booking, Foodora/Wolt/own ordering links for food, hosted checkout for shops. | Proposed | A salon already pays its booking platform; the site must plug into it, not replace it (R08 §F, R09 §7). |
| D-38 | **WSM's own website is in Swedish and English**, Swedish first. | Decided | Founder answer. |
| D-39 | **Three internal starter kits** are built first — salon/barber, restaurant/café, trades/local services — even though nothing is sold as a template. | Proposed | "Any business in Tyresö" means every site is otherwise a new kind of build. Trades rank highest for an outbound team; salons are the fastest, most visual builds (R09 §8). |

---

## Changes to this log

| Date | Change |
|---|---|
| 2026-12-09 | First version, from the founder interview and research reports R01, R02, R08, R09. |
