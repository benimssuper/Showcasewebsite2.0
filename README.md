# WSM

Websites for local small businesses in Tyresö and Stockholm — designed for one business, shown to
the owner before they decide, then built, hosted and looked after by WSM. Fixed price, no binding
period.

This repository holds WSM's plan and documentation, and WSM's own website in `apps/web` (one page,
built and waiting for the founders' details before it is published). The shared code for customer
sites comes later.

## Start here

| If you want to… | Read |
|---|---|
| See the whole plan on one page | [`plan.md`](plan.md) |
| Know what is done and what is next | [`progress.md`](progress.md) |
| See what has been decided and why | [`docs/decisions.md`](docs/decisions.md) |
| Answer the questions that are waiting for you | [`docs/open-questions.md`](docs/open-questions.md) |
| Know the prices and terms | [`docs/business/offer-and-pricing.md`](docs/business/offer-and-pricing.md) |
| Check whether the numbers work | [`docs/business/finance-model.md`](docs/business/finance-model.md) |
| Prepare and make the first calls | [`docs/sales/outbound-playbook.md`](docs/sales/outbound-playbook.md) and [`docs/sales/scripts-sv.md`](docs/sales/scripts-sv.md) |
| Register the company | [`docs/company/company-setup-sweden.md`](docs/company/company-setup-sweden.md) |
| Write the partnership agreement | [`docs/company/founder-agreement-outline.md`](docs/company/founder-agreement-outline.md) |
| Draft the customer agreement | [`docs/company/customer-terms-outline.md`](docs/company/customer-terms-outline.md) |
| Check a site before launch | [`docs/company/compliance-checklist.md`](docs/company/compliance-checklist.md) |
| Build the system | [`docs/tech/architecture.md`](docs/tech/architecture.md) and [`docs/tech/showcase-site-spec.md`](docs/tech/showcase-site-spec.md) |
| Deliver a site from yes to live | [`docs/operations/delivery-sop.md`](docs/operations/delivery-sop.md) |
| See what could go wrong | [`docs/risks.md`](docs/risks.md) |
| Read what the research found, on one page | [`docs/research/summary.md`](docs/research/summary.md) |
| See every report and what is still open | [`docs/research/README.md`](docs/research/README.md) |
| Look up a Swedish term | [`docs/glossary.md`](docs/glossary.md) |

## Important limits of this version

- Thirteen research reports are finished (R01–R04, R06–R14). R08–R14 have been independently
  fact-checked; R01–R04, R06 and R07 have not. See
  [`docs/research/README.md`](docs/research/README.md).
- Statements marked **(unverified)** have not been checked against a source. They are collected in
  [`docs/research/verification-backlog.md`](docs/research/verification-backlog.md). Do not act on a
  legal or tax statement from these documents without checking it first.
- Nothing here is legal or tax advice.

## WSM's website

```
pnpm install
pnpm dev             # local server
pnpm test            # texts word for word against the documents
pnpm build && pnpm release-check
```

The page's facts (names, photos, number, e-mail, address, domain) go in
`apps/web/src/config/facts.ts`. The other commands and the rules for changing the texts are in
[`CLAUDE.md`](CLAUDE.md).

## Finance model

```
python3 tools/finance_model.py
```

Prints the tables used in the finance document. Change the assumptions at the top of the file.

Working notes for Claude Code sessions are in [`CLAUDE.md`](CLAUDE.md).
