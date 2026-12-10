# Technical architecture

_Status: v4, 10 December 2026, after research runs 1 and 2 and the red-team review. Items marked (unverified) are on the [verification backlog](../research/verification-backlog.md)._

## Purpose

How WSM builds, shows, launches and looks after websites: for the Tech lead and for Claude Code sessions. It carries out D-34 to D-39, D-41 and D-48 ([decision log](../decisions.md)), mostly still proposed. Platform figures come from [R04](../research/04-tech-stack-and-delivery.md), not yet fact-checked: re-check before relying on one. This is preparation material, not legal or tax advice.

## Start here

**Build order follows sales (D-35).** Nothing shows yet that this will sell, so nothing is built ahead of a sale.

1. Pilot: WSM's [one-page site](showcase-site-spec.md) and pictures made by hand. No kit, no tool.
2. Before the first written yes: one kit, a hand-made level-1 picture, a hand-deployed level-2 page. Shared layout first: proposal banner, indexing rule, identity footer.
3. Before any deploy tooling: read the terms in section 12.
4. From the first written yes: forms, export, DNS snapshot, paused page, CI gates — ready before that customer's site goes live.
5. Before the first launch: the launch test on WSM's own domain (D-48).

Milestones: section 14. Dates: the [plan](../../plan.md), and only there.

## 1. Goals in numbers

| Goal | Target | How the design meets it |
|---|---|---|
| Level-1 picture | 10 minutes (D-20) | One kit plus one data file per prospect; the picture is a phone-width screenshot of the draft, taken by hand |
| Level-2 live proposal | 45 minutes (D-20) | The same draft, facts checked, uploaded by hand to a private link |
| Written yes to ready | For the first five customers: ready within 10 working days of the yes (plan.md) | The proposal is the first version of the site; nothing is rebuilt |
| A change | Minutes: under 20 a site a month on average (plan.md) | Content in typed files; a preview per change; deploy on merge |
| Platform cost | About 20–30 kr a month per live site, nearly all of it the domain (R04 §11, not fact-checked) | Static files; no licence, database or login per site |

The time targets are untested. Log minutes from the first draft: the model breaks above 40 minutes per approach (R12, "What this means for us").

## 2. The stack (proposed, D-35)

| Layer | Choice | Reason | Limit to watch |
|---|---|---|---|
| Site generator | Astro 7, static output; TypeScript; plain CSS with design tokens; one schema for every site config | HTML and CSS out; a missing fact is a build error Claude Code can fix. Nothing in R04 forces a redesign (R04 §13) | Language routing and images in version 7 were not researched (unverified): prove both on WSM's site |
| Repository | One private GitHub repository, pnpm workspaces | Shared building blocks, one folder per customer | 2,000 free Actions minutes a month (R04 §8) |
| Customer sites | Cloudflare Pages, one project per site | Free, unmetered static requests; the documented route for `www` on outside DNS (R04 §1.3) | 100 projects per account: move to Workers before about 80 sites (R04 §13) |
| Deploy | GitHub Actions builds and uploads finished files | The gates run first; meant to stay clear of Cloudflare's 500 builds a month | Whether an upload from GitHub Actions counts against the 500 was not found (R04 §1.2). Cloudflare's agency terms are read before any deploy tooling is built (V-012) |
| Proposals | One Pages project for all, on WSM's own domain | WSM sets the no-index header itself (D-41) | 20,000 files per project (R04 §1.2) |
| Forms | One shared handler on the paid Workers plan, built from the first written yes | One function to secure; it may e-mail any address (R04 §13) | 5 USD a month (R04 §1.2) |

Not chosen: Vercel, whose free tier excludes commercial sites, and white-label builders at about 14 USD per extra site a month (R04 §3).

## 3. Repository layout and site config

```text
BEFORE THE FIRST WRITTEN YES
apps/web/            WSM's own site (one page first)
apps/proposals/      the one project for all proposals; pages uploaded by hand
packages/ui/         shared sections, layout, banner, identity footer, styles
packages/site-kit/   config schema, SEO, structured data, deductions.ts
kits/trades/         kit 1, the only kit
prospects/           NOT in git: one data file and picture per prospect (D-26)

ON A WRITTEN YES
sites/<slug>/        one folder per customer
tools/new-site/      prospect file becomes sites/<slug>/ (by hand the first time)

WHEN THE FIRST CUSTOMER HAS PAID
apps/forms/          shared form handler
tools/deploy/        the only code that knows the hosting product
tools/dns-snapshot/  copies a domain's records, compares after launch
tools/export-site/   hand-over package (D-12, D-47)
.github/workflows/   gates, deploy, nightly uptime and link checks

WHEN THE NUMBERS JUSTIFY IT
kits/salon/  kits/restaurant/  kits/onepage/     kits 2 to 4 (D-39)
tools/mockup/        level 1: screenshot of a draft, made locally
tools/demo/          level 2: publish, expire, delete
```

- A kit is a small Astro project. A prospect or a customer is data. A build is kit plus data.
- Every site builds against the latest shared code; a change in `packages/` rebuilds all sites.
- **One indexing rule, in the shared layout:** a page may be indexed only when `status` is `live` and the build is the production build. Everything else carries the no-index header and meta tag.
- Status values: `concept` (invented business on WSM's site), `demo`, `build`, `live`, `paused`, `closed`.

**Example prospect file**, with the fields from R03 §6:

```ts
// prospects/exempel-maleri.ts (outside git)
export default defineSite({
  status: 'demo',
  // PUBLIC FACTS
  kit: 'trades',
  name: 'Exempel Måleri',              // set in type, never a logo
  legalForm: 'EF',                     // AB, HB or EF: decides the channel (D-25)
  orgNumber: null,                     // companies only: a sole trader's is a personal identity number
  placeLine: 'Målare i Tyresö med omnejd',
  address: null, phone: '[telefonnummer]', openingHours: null,
  services: ['Invändig målning', 'Tapetsering'],
  prices: null,                        // never invented: null shows "price on request"
  links: { booking: null, ordering: [], tables: null },
  proof: { fSkatt: null, authorisations: [] },  // text, after a register check
  deduction: 'ROT',                    // ROT, RUT or none
  // A GUESS, shown as a guess
  areaServed: ['Tyresö', 'Haninge', 'Nacka'],
  // WSM CHOOSES
  theme: { brand: '#1f4e5f', fonts: 'plain' },
  // ONLY THE OWNER, after a yes
  photos: [], logo: null, reviews: null, about: null, staff: [], insurance: null, questions: [],
  // REQUIRED (D-42, D-41)
  sources: { name: ['Google-profil', '2027-01-12'] },  // source and date per field
  demo: { code: null, sentOn: null, expiresOn: null },
});
```

A written yes adds `plan`, `legal` (registered name, organisation number, moms number, licensing authority), `domain` and the owner's fields.

## 4. Starter kits (proposed, D-39)

| Order | Kit | The one action | Kit-specific sections (R03 §6) |
|---|---|---|---|
| 1, the only kit before the first written yes | Trades and local services; cleaning firms through the switch | Call, or ask for a quote | Trust strip (F-skatt, insurance, authorisation as text), deduction block, finished jobs, area served, quote form |
| 2–3, when a customer or the lead count justifies it | Salon and barber; restaurant and café | Book; read the menu, then order or book | Salon: treatments with price and time, the booking button on every screen. Restaurant: menu as text, lunch offer, allergen line, own ordering link above the delivery apps |
| 4, likewise | Plain one-page: consultants, accountants, one-person firms | Call or e-mail | What I do and for whom, the person, proof, contact |

In every kit:

- **Shared sections:** header with the one action, opening screen, services or menu, reviews (a placeholder until the owner agrees), find us, contact, footer.
- **Identity footer:** name, address, e-mail and, where the firm has them, organisation number, moms number and licensing authority (R13 Q11). A live build fails without the first three.
- **Facts block:** name, address, phone, hours, services, prices and area served as plain text, identical to the Google Business Profile (D-14, R07 §4.2).
- **Structured business data** from the config, with no ratings (R07 §4.2).
- **Three to five customer questions**, each answered in two lines from the intake (R07 §4.2).
- **ROT / RUT / none switch** (trades kit): one field per site. The levels sit in one file, `packages/site-kit/deductions.ts`, each with the date it was read at Skatteverket. The file ships empty. **A build fails if a customer page would print a ROT or RUT percentage or amount without a dated entry.** R03 §3 has figures, but they are not fact-checked (V-032) and are not copied in.
- Trade-specific legal content: [compliance checklist](../company/compliance-checklist.md), part A.

## 5. Proposals (proposed, D-20, D-41)

Levels, and who gets which: [playbook](../sales/outbound-playbook.md), sections 3 and 4. Until the numbers justify tooling, both levels are made by hand, on a laptop, never in CI: prospect files stay outside git (D-26).

- **Level 1:** build the draft locally from the prospect file and take a phone-width screenshot. Nothing is committed or deployed.
- **Level 2:** build the same draft and upload it by hand to the proposals project. The same day, set a calendar reminder to delete it on day 21.

| Rule | How it is kept |
|---|---|
| One project, on WSM's own domain | `https://utkast.<wsm-domän>/<kod>/` (working name). `<kod>` is 16 random characters, never the business name. No sitemap; nothing links to it |
| WSM's own no-index | `X-Robots-Tag: noindex, nofollow` from the project's `_headers` file, and the same meta tag from the layout: Cloudflare's default covers preview deployments only. No robots.txt block, or the no-index is never read (R04 §1.4) |
| Banner on every page and picture | Drawn by the layout when `status` is `demo`; it cannot be switched off. On a page it links to "Har du fått ett förslag från oss?" (_Have you received a proposal from us?_) on WSM's site ([spec](showcase-site-spec.md)) |
| Only allowed content | The `demo` schema has no field for a logo, a remote image or a review text. Authorisations are text with a check date, never a badge. Kit images are WSM's own or licensed, labelled, never AI-generated people, premises, finished work or food. Full list: D-41; the check per proposal: [compliance checklist](../company/compliance-checklist.md), B12 |
| Forms and buttons off | Shown, inactive, and saying so. The call button, to the business's own published number, is the only working action |
| Gone after 21 days | By hand: on day 21 delete page, data file and picture, and upload the expired page in its place. On a no: the same day. `expiresOn` in the prospect file holds the date |
| No open counting | Opens of a link are not counted until WSM has customers. A founder never mentions that a link was opened (D-41) |

- **After a written yes:** the prospect file moves into `sites/<slug>/` on a branch (`pnpm new-site <slug>`, once it exists) and the proposal is deleted. The customer approves the design on a preview of their own project, no-index by Cloudflare's default and by WSM's rule (R04 §1.4).

The texts on a proposal. The banner says what is true, never "not published" on a page that sits on a public address (D-41). On a picture it ends after the second sentence: a picture has no link.

| Where | Text | Gloss |
|---|---|---|
| Banner | Förslag från WSM till [Företag]. Inte företagets egen webbplats. Sidan visas inte i sökmotorer, och bara ni har länken. | _Proposal from WSM for [Company]. Not the company's own website. The page is not shown in search engines, and only you have the link._ |
| Labels | Utkast – kontrollera uppgifterna · Exempelbild · Här visas era Google-omdömen · Avstängt i utkastet | _Draft – check the details · Example picture · Your Google reviews go here · Switched off in the draft_ |
| Foot | Förslaget tillhör WSM och får inte användas utan överenskommelse med oss. | _The proposal belongs to WSM and may not be used without an agreement with us._ |
| Expired page | Det här förslaget har gått ut och är borttaget. Vill du se det igen? Ring [telefonnummer] eller mejla [e-postadress]. | _This proposal has expired and been removed. Want to see it again? Call or e-mail._ |

## 6. Going live (proposed, D-48)

**The launch checklist is in the [delivery SOP](../operations/delivery-sop.md), section 6, and only there.** This section holds the commands and the technical notes behind it.

| SOP step | Command or note |
|---|---|
| 2 and 11, the DNS copy | `dns-snapshot` saves a full copy of the records; `dns-snapshot --diff` after the change must show only `www` and the bare domain's web record. Until the tool exists: export or screenshot every record by hand |
| 5, publish | Merge with `status: 'live'`; the deploy uploads the production build to the customer's Pages project |
| 6 and 7, `www` | Add `www.[domän]` to the project in Cloudflare Pages before the CNAME exists: a CNAME created first gives error 522. The CNAME points to `<project>.pages.dev` (R04 §1.3) |
| 8, the bare domain | Only a subdomain such as `www` can be pointed at Cloudflare from outside DNS, so the bare domain is redirected at the customer's DNS host (R04 §1.3) |

**Name servers at Cloudflare** (the SOP's second route). A name-server change starts from an empty zone: MX, SPF, DKIM, DMARC and verification records are recreated by hand (R12 §2.6). Afterwards `[domän]` and `www.[domän]` both work (R04 §1.3).

**The test before the first launch (D-48; the date is in the [plan](../../plan.md)).** WSM's own .se domain, with a mailbox, its DNS at Loopia unless the lead list shows another host is more common. Run the SOP's checklist and write down:

- Does the redirect need a paid product? Loopia sells record editing as LoopiaDNS: 9.99 kr a month excl. moms, 10.99 kr from 29 December 2026 (R04 §1.3).
- Does `https://[domän]` redirect, or show a certificate warning? The research did not find out (V-008).
- Did mail work before and after? How many minutes did it take?

**New domains.** The rules are in the SOP, section 6. DNS sits at Cloudflare from the start.

Registrars (R04 §6): Loopia charges 329 kr a year excl. moms at renewal from 29 December 2026, and its reseller API can order a domain into the customer's own account. Inleed 223 kr and Hostup 211 kr (low confidence); no reseller route was found. Cloudflare's own registrar is reported not to sell .se (low confidence). Default: register by hand at Loopia, and ask for its reseller prices (section 15).

**Pausing and closing (D-10).** `paused`, 30 days after the due date: one neutral page, with the text in the SOP, section 10. `closed`, after 60 days or a cancellation: remove the deployment and the custom domain, and tell the customer in writing which record to delete: a record left pointing at a removed site can be claimed by someone else (general knowledge, unverified). Never touch the domain or the mail.

## 7. Forms, spam check, e-mail, analytics, cookies

Built from the first written yes (D-35).

| Part | Choice | Limit or condition |
|---|---|---|
| Form | Plain HTML that posts to the shared Worker; works without JavaScript | Workers Paid from the first live site (R04 §13) |
| Recipient | Looked up on the server, never taken from the request | An unpublished address is a Worker secret, not in git |
| E-mail sending | From WSM's own sending domain, visitor as reply-to, so a customer's mail records are never touched. Candidates: Cloudflare's e-mail service (3,000 a month on Workers Paid; beta status unclear) or Resend's free tier (3,000 a month, 100 a day) (R04 §4) | Enough to about 300 sites. Where either processes data was not found: read the terms first |
| Storage | None. The message is forwarded; logs hold time, site and outcome | The customer needs a data-processing agreement with WSM (R10 §9): compliance checklist, A7 |
| Spam check | Hidden field, minimum time and rate limit from day one. Cloudflare Turnstile on top, loaded when the visitor opens the form | Turnstile free: 20 widgets of 10 hostnames, so 200 sites (R04 §4). What it stores on the device is (unverified): settle it before the first live form |
| Analytics | None by default. On request: Cloudflare Web Analytics, named in the privacy text, no banner (R04) | Cloudflare says it uses no cookies (R04 §5). PTS has said nothing on a script that only sends a count (unverified) |
| Cookies | No non-essential cookie on any site, so no banner. Maps, video and widgets load on a click (R13 Q12) | A CI test fails the build if a page sets a cookie or calls another domain before a click |

## 8. Booking, ordering, shops (proposed, D-37, D-17)

Link by default. Embed only on request, and loaded on a click: the cookies each booking widget sets were not found (R04 §10).

| Need | Default | Never |
|---|---|---|
| Booking, tables | A button to the business's existing booking page. On request: Bokadirekt's or BokaMera's widget; Bokadirekt's button costs the salon nothing extra (R04 §10) | A calendar or reservation system of our own |
| Food ordering | The restaurant's own ordering link first, then Foodora and Wolt (R03 §6) | A cart or an order flow |
| A few products | Stripe payment links: 1.5 % + 1.80 kr per EEA card, no monthly fee (R04 §9) | Card fields; stored payment data |
| Webshop with a cart | Separate quote, on Shopify or Quickbutik (D-17) | Custom checkout code |
| Map, video, reviews | The address as text; links to the map and to the Google reviews | Self-loading embeds; copied review texts |

## 9. Deploying and quality gates

The CI gates are built from the first written yes (D-35). Until then the checks are made by hand; the ignore rules and the secret scan (section 12) apply from the first commit.

- Production deploys come only from `main`, only through GitHub Actions: build, run the gates, upload finished files with `tools/deploy`.
- Every branch gets a preview deployment; previews are unlimited and no-index by default (R04 §1).
- One pinned Astro version for the whole repository (R04 §2).

| Gate | Limit (WSM's own targets) |
|---|---|
| Performance | Lighthouse on mobile settings: 90 or more in performance, accessibility, best practices and SEO. First view at most 500 KB; no JavaScript by default |
| Accessibility | No serious automated violation. A quality point, never a sales argument: small firms are exempt from the 2025 law (R13 Q13) |
| WSM's rules | The indexing rule; banner on every draft; no `demo` data in git; no placeholder or `[[KOLLA]]` marker in a live build; identity footer complete; no cookie before a click; no broken link; no ROT or RUT percentage or amount without a dated Skatteverket entry (section 4) |
| Secrets and personal data | Secret scan; nothing shaped like a personal identity number; no spreadsheet or CSV |
| By hand, before launch | [Compliance checklist](../company/compliance-checklist.md), part A. On the Cloudflare zone, turn **Email Address Obfuscation** off: it is said to be on by default and to rewrite every e-mail address and `mailto:` link into a Cloudflare script, which the sites' Content-Security-Policy blocks, so visitors would see "[email protected]" (unverified, V-053). It applies to WSM's own zone and every customer zone with an e-mail address on the page. After the first deploy, and after any change to zone settings, run `pnpm release-check --url https://<domain>/`: it fails if the live page carries Cloudflare's rewrite or lacks the CSP |

## 10. Change requests (D-13, D-36)

1. **Message.** The customer e-mails or texts. Whoever sees it takes it.
2. **Size.** Logged and classified as in the [delivery SOP](../operations/delivery-sop.md), section 9. Beyond the 60 included minutes: quote first.
3. **Branch.** `change/<slug>/<date>`. Claude Code makes the change from the customer's own words.
4. **Preview link.** CI runs the gates and uploads a preview.
5. **Founder check, every time.** The diff shows only what was asked for; the facts match the message; the phone view is right.
6. **Deploy.** Merge; CI deploys; open the live page.
7. **Reply and log.** Tell the customer; add the minutes to the site's time log.

- Target: 10 minutes of founder time for a small change.
- Facts come from the customer's message or the intake, never from the model. An unknown fact is written `[[KOLLA: …]]`.
- A monthly report lists minutes per site and the sites over 60 minutes. It replaces the finance model's guesses.
- **Never from a Claude Code session:** sending anything to a business, publishing a proposal, registering a domain, changing DNS, deploying to a customer's domain, deleting data ([CLAUDE.md](../../CLAUDE.md), rule 7).

## 11. Limits

One platform limit matters at the first customer: a bare domain cannot be pointed at Cloudflare from outside DNS (section 6). The rest are in the appendix.

## 12. Security and data

| Rule | Detail |
|---|---|
| Nothing private in git | Never: the lead list, prospect files, the do-not-contact list, call notes, signed contracts, tokens, a sole trader's personal identity number (D-26, CLAUDE.md rule 5). Ignore rules plus a scan before every commit from the first commit, and in CI once it exists |
| Nothing private in a Claude Code session | A prospect file of public facts is the only prospect data a session sees |
| Two-factor everywhere | Passkey or authenticator app; recovery codes printed and stored apart |
| Both founders on every account | Each is an administrator at GitHub, Cloudflare, the registrar and the mail service. Accounts use an address on WSM's domain, never a private mailbox |
| Narrow tokens | The CI token can upload sites and nothing else. DNS is changed by a person, logged in |
| Hand-over | `export-site` gives the finished files plus content and images, with the written transfer and licence in D-47. Export or repository: open, Q-31 |

Terms to read ([plan](../../plan.md), Phase 1):

- **Cloudflare's agency agreement (D-35, V-012).** Read it before any deploy tooling is built. Reported to bar "white label" use; the general agreement is reported to bar taking card data on free services. Low confidence, from truncated extracts: read both in full (R04 §1.5).
- **The Claude plan (D-34).** Pro and Max fall under consumer terms worded for individual use; Team under commercial terms. If in doubt, take Team (R04 §8).
- **The e-mail sender's terms**, before the form handler is built. EU data location was not found (R04 §4).

## 13. Cost per site

See section 1 and the appendix. The tool subscriptions are in the start budget in the [plan](../../plan.md).

## 14. Milestones

Each milestone starts on an event in sales, not on a date (D-35). Dates: the [plan](../../plan.md).

| Milestone | Starts | Deliverables | Done when |
|---|---|---|---|
| **M0** One kit and a hand-made picture | After the pilot | Repository skeleton with the ignore rules; shared layout with banner, indexing rule and identity footer; the schema with the D-41 rules; the trades kit | A founder goes from a lead's row to a phone screenshot of the draft, by hand, three times, timed against the 10-minute target |
| **M1** Level 2 by hand | The first owner who wants to see more | The proposals project with its `_headers` file and the expired page; the draft uploaded by hand; a calendar reminder to delete it on day 21. No open counting | A draft is live on a private link, timed against the 45-minute target, and gone on day 21 |
| **M2** The first site | The first written yes | `sites/<slug>/` from the prospect file; the customer's own preview; the SOP's definition of done, checked by hand | Ready within 10 working days of the yes, the target for the first five customers |
| **M3** Launch tooling | The first written yes | `apps/forms`; `dns-snapshot`; `export-site`; the paused page; the CI gates in section 9; `tools/deploy` | A form message reaches a test mailbox. A placeholder in a live build fails CI. The SOP's launch checklist is complete |
| **M4** Changes and monitoring | The first live site | Previews per change, time log and monthly report, uptime and certificate checks | Ten real changes with a median under 10 minutes. A test outage alerts both founders |
| **Later** | When the numbers justify it | `mockup` and `demo` tools; kits two to four; the full version of WSM's site, English after Q-51 is answered (default: after the checkpoint) | — |

- M3 starts when the money arrives, and the launch checklist needs a working form: give the first customer a launch day that leaves room for it.
- In the pilot no level-2 link is sent. An owner who wants more gets further pictures.
- To the checkpoint the Tech lead brings: minutes per level, days from yes to ready and to live, hours per build, support minutes per site.

## 15. Open technical questions

For the founders. The questions only research or a test can answer are on the [verification backlog](../research/verification-backlog.md): the bare-domain redirect (V-008), the cookie rule (V-009), where the e-mail sender processes data (V-010), the platform limits (V-034).

| Question | Answer from |
|---|---|
| 1. Registrar: a Loopia reseller account now, or by hand until about 20 customers? | Loopia's reseller prices; the founders |
| 2. Claude: two individual plans or one Team plan (D-34)? | The terms; the founders, before registration |
| 3. Hand-over as an export or as the repository (Q-31)? Who holds the logins to the domain and the Google profile (Q-47)? | The founders |

## Appendix: limits and costs at scale

Not needed before the first customers. From R04 §1.2, §8, §11 and §12, not fact-checked (V-034, V-036); the site counts are R04's estimates.

| Limit | Bites at | Fix |
|---|---|---|
| 500 Cloudflare builds a month | About 25–50 sites, if Cloudflare built them | Build in GitHub Actions; whether an upload counts was not found |
| 50 free uptime monitors (UptimeRobot) | 50 sites | WSM's own scheduled check; the free plan's terms on commercial use are unclear |
| 100 Pages projects per account | About 90–100 sites | All proposals in one project; customer sites move to Workers before about 80 |
| Turnstile: 200 hostnames | 200 sites | The hidden-field and timing check alone |
| 2,000 GitHub Actions minutes a month | About 150–250 sites at 2 minutes a build | Rebuild only what changed, or GitHub Team at 4 USD per user a month |

Cost per live site and month, if WSM pays every domain: 24.10–32.90 kr at 10 sites, 19.70–28.50 kr at 50, 18.90–28.10 kr at 200. Domains cost 223–329 kr a year each; Cloudflare's paid Workers plan 55 kr a month; GitHub 0–88 kr a month at 200 sites (at an assumed 11 kr per USD). Under D-14 WSM pays only new domains, so the real figure is lower.
