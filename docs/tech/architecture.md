# Technical architecture

_Status: v3, 9 December 2026, after research runs 1 and 2. Items marked (unverified) are on the verification backlog._

## Purpose

How WSM builds, shows, launches and looks after websites: for the Tech lead and for Claude Code sessions. It carries out D-34 to D-39, D-41 and D-48 ([decision log](../decisions.md)), mostly still proposed. Platform figures come from [R04](../research/04-tech-stack-and-delivery.md), not yet fact-checked: re-check before relying on one. This is preparation material, not legal or tax advice.

## Start here

1. By 15 December: repository skeleton, WSM's domain, shared mailbox and phone number ([plan](../../plan.md)).
2. By 18 December: the launch test with a real .se domain (section 6).
3. By 22 December: the trades kit makes a phone-width picture from one prospect file in 10 minutes, and WSM's [one-page site](showcase-site-spec.md) is live.
4. Build the shared layout first: proposal banner, indexing rule, identity footer.
5. Before the company is registered: read the terms in section 12.
6. No customer site goes live before its first invoice is paid (D-09), so not before late January or February 2027 (D-29).

## 1. Goals in numbers

| Goal | Target | How the design meets it |
|---|---|---|
| Level-1 picture | 10 minutes (D-20) | One kit plus one data file per prospect; the picture is a phone-width screenshot of the draft |
| Level-2 live proposal | 45 minutes (D-20) | The same draft, facts checked, on a private link |
| Written yes to ready | 5 working days (plan.md) | The proposal is the first version of the site; nothing is rebuilt |
| A change | Minutes: under 20 a site a month on average (plan.md) | Content in typed files; a preview per change; deploy on merge |
| Platform cost | About 20–30 kr a month per live site, nearly all of it the domain (R04 §11, not fact-checked) | Static files; no licence, database or login per site |

The time targets are untested. Log minutes from the first draft: the model breaks above 40 minutes per approach (R12, "What this means for us").

## 2. The stack (proposed, D-35)

| Layer | Choice | Reason | Limit to watch |
|---|---|---|---|
| Site generator | Astro 7, static output; TypeScript; plain CSS with design tokens; one schema for every site config | HTML and CSS out; a missing fact is a build error Claude Code can fix. Nothing in R04 forces a redesign (R04 §13) | Language routing and images in version 7 were not researched (unverified): prove both on WSM's site |
| Repository | One private GitHub repository, pnpm workspaces | Shared building blocks, one folder per customer | 2,000 free Actions minutes a month (R04 §8) |
| Customer sites | Cloudflare Pages, one project per site | Free, unmetered static requests; the documented route for `www` on outside DNS (R04 §1.3) | 100 projects per account: move to Workers before about 80 sites (R04 §13) |
| Deploy | GitHub Actions builds and uploads finished files | Stays clear of Cloudflare's 500 builds a month; the gates run first | Whether an upload counts as a build was not found (R04 §1.2) |
| Proposals | One Pages project for all, on WSM's own domain | WSM sets the no-index header itself (D-41) | 20,000 files per project (R04 §1.2) |
| Forms | One shared handler on the paid Workers plan | One function to secure; it may e-mail any address (R04 §13) | 5 USD a month (R04 §1.2) |

Not chosen: Vercel, whose free tier excludes commercial sites, and white-label builders at about 14 USD per extra site a month (R04 §3).

## 3. Repository layout and site config

```text
apps/web/            WSM's own site
apps/forms/          shared form handler
apps/proposals/      the one project for all proposals
packages/ui/         shared sections, layout, banner, identity footer, styles
packages/site-kit/   config schema, SEO, structured data, deductions.ts
kits/trades/         kit 1
kits/salon/          kit 2
kits/restaurant/     kit 3
kits/onepage/        kit 4
sites/<slug>/        one folder per customer, created on a written yes
prospects/           NOT in git: one data file and picture per prospect (D-26)
tools/mockup/        level 1: screenshot of a draft, made locally
tools/demo/          level 2: publish, expire, delete, list opens
tools/new-site/      written yes: prospect file becomes sites/<slug>/
tools/deploy/        the only code that knows the hosting product
tools/dns-snapshot/  copies a domain's records, compares after launch
tools/export-site/   hand-over package (D-12, D-47)
.github/workflows/   gates, deploy, nightly uptime and link checks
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
| 1, by 22 December | Trades and local services; cleaning firms through the switch | Call, or ask for a quote | Trust strip (F-skatt, insurance, authorisation as text), deduction block, finished jobs, area served, quote form |
| 2–3, in Phase 1, as far as the lead count justifies | Salon and barber; restaurant and café | Book; read the menu, then order or book | Salon: treatments with price and time, the booking button on every screen. Restaurant: menu as text, lunch offer, allergen line, own ordering link above the delivery apps |
| 4 | Plain one-page: consultants, accountants, one-person firms | Call or e-mail | What I do and for whom, the person, proof, contact |

In every kit:

- **Shared sections:** header with the one action, opening screen, services or menu, reviews (a placeholder until the owner agrees), find us, contact, footer.
- **Identity footer:** name, address, e-mail and, where the firm has them, organisation number, moms number and licensing authority (R13 Q11). A live build fails without the first three.
- **Facts block:** name, address, phone, hours, services, prices and area served as plain text, identical to the Google Business Profile (D-14, R07 §4.2).
- **Structured business data** from the config, with no ratings (R07 §4.2).
- **Three to five customer questions**, each answered in two lines from the intake (R07 §4.2).
- **ROT / RUT / none switch** (trades kit): one field per site. The percentages sit in one file, `packages/site-kit/deductions.ts`: ROT 30 % of labour cost, RUT 50 % (R03 §3, not fact-checked). The 2027 levels are not confirmed (unverified): check Skatteverket before a site shows them.
- Trade-specific legal content: [compliance checklist](../company/compliance-checklist.md), part A.

## 5. Proposals (proposed, D-20, D-41)

Levels, and who gets which: [playbook](../sales/outbound-playbook.md), sections 3 and 4. `pnpm mockup <slug>` makes the level-1 picture on a laptop; nothing is committed or deployed. `pnpm demo:publish <slug>` puts the same draft on a private link. It too runs on a laptop, never in CI: prospect files stay outside git (D-26). It rebuilds every live draft and uploads the whole set.

| Rule | How the code enforces it |
|---|---|
| One project, on WSM's own domain | `https://utkast.<wsm-domän>/<kod>/` (working name). `<kod>` is 16 random characters, never the business name. No sitemap; nothing links to it |
| WSM's own no-index | `X-Robots-Tag: noindex, nofollow` from the project's `_headers` file, and the same meta tag from the layout: Cloudflare's default covers preview deployments only. No robots.txt block, or the no-index is never read (R04 §1.4) |
| Banner on every page and picture | Drawn by the layout when `status` is `demo`; it cannot be switched off. It links to "Har du fått ett förslag från oss?" (_Have you received a proposal from us?_) on WSM's site ([spec](showcase-site-spec.md)) |
| Only allowed content | The `demo` schema has no field for a logo, a remote image or a review text. Authorisations are text with a check date, never a badge. Kit images are WSM's own or licensed, labelled, never AI-generated people, premises, finished work or food. Full list: [compliance checklist](../company/compliance-checklist.md), B12 |
| Forms and buttons off | Shown, inactive, and saying so. The call button, to the business's own published number, is the only working action |
| Gone after 21 days | `expiresOn` is the day sent plus 21. After it the address shows the expired page, and `demo:expire` deletes page, data file and picture. On a no: `demo:delete` the same day |
| Opens counted without cookies | On the server: the code and the time, nothing else (R12 §2.4). That this falls outside the cookie rule is R12's reading, not an authority's (unverified). WSM's privacy text says opens are counted |

- **Expiry and counting:** one small function in the project checks the date and writes the log line. Prove it in M1; where the log is kept was not researched (unverified). Fallback: static files, `demo:expire` every working day, no counts.
- Founders view drafts locally, so an open means the owner.
- **After a written yes:** `pnpm new-site <slug>` moves the file into `sites/<slug>/` on a branch and the proposal is deleted. The customer approves the design on a preview of their own project, no-index by Cloudflare's default and by WSM's rule (R04 §1.4).

| Where | Text | Gloss |
|---|---|---|
| Banner | Förslag från WSM till [Företag]. Inte publicerat. Inte [Företag]s officiella webbplats. | _Proposal from WSM for [Company]. Not published. Not [Company]'s official website._ |
| Labels | Utkast – kontrollera uppgifterna · Exempelbild · Här visas era Google-omdömen · Avstängt i utkastet | _Draft – check the details · Example picture · Your Google reviews go here · Switched off in the draft_ |
| Foot | Förslaget tillhör WSM och får inte användas utan överenskommelse med oss. | _The proposal belongs to WSM and may not be used without an agreement with us._ |
| Expired page | Det här förslaget har gått ut och är borttaget. Vill du se det igen? Ring [telefonnummer] eller mejla [e-postadress]. | _This proposal has expired and been removed. Want to see it again? Call or e-mail._ |

## 6. Going live (proposed, D-48)

Gates: design approved in writing, first invoice paid (D-09), part A of the [compliance checklist](../company/compliance-checklist.md) done.

**Route A: the customer keeps their DNS. This is the rule.**

1. Find out who hosts the DNS and where the mail lives. Until then, never tell a customer to cancel old hosting.
2. `dns-snapshot`: save a full copy of the records.
3. If an MX record points at the bare domain itself, stop: redirecting the bare domain would move the mail too.
4. Send a test e-mail to the customer's address and get a reply.
5. Merge with `status: 'live'`; CI uploads the production build to the customer's project.
6. In Cloudflare Pages, add `www.foretag.se` to that project. Do it before step 7: a CNAME created first gives error 522 (R04 §1.3).
7. At the customer's DNS host, point `www` with one CNAME record to `<project>.pages.dev`.
8. At the same host, redirect the bare domain to `https://www.foretag.se`.
9. Touch nothing else: MX, SPF, DKIM, DMARC, name servers, registrar.
10. `dns-snapshot --diff`: only `www` and the bare domain's web record differ. Send and receive a test e-mail again.
11. Open four addresses: http and https, with and without `www`. All end at `https://www.foretag.se` with no certificate warning.
12. Google Business Profile: the website link is the new address and the facts match the site (D-14). The customer owns the profile; WSM is a manager (default, Q-47).
13. Add the uptime check; send the handover message (S14 in the [scripts](../sales/scripts-sv.md)); log the minutes. Re-check certificate, mail and redirects on day 2 and day 7.

**Route B: name servers at Cloudflare.** Only for a new domain, or with the customer's written yes and a full copy of the records first. A name-server change starts from an empty zone: recreate MX, SPF, DKIM, DMARC and verification records, let both founders compare zone and copy line by line, and allow up to 48 hours (R12 §2.6). Then `foretag.se` and `www` both work (R04 §1.3).

**The test before the pilot, by 18 December.** One real .se domain with a mailbox, at Loopia unless the lead list shows another host is more common. Run route A and write down:

- Does the redirect need a paid product? Loopia sells record editing as LoopiaDNS: 9.99 kr a month excl. moms, 10.99 kr from 29 December 2026 (R04 §1.3).
- Does `https://foretag.se` redirect, or show a certificate warning? The research did not find out.
- Did mail work before and after? How many minutes did it take?

**When the customer's DNS host cannot redirect the bare domain: open.** No report answers it. Working default: offer route B; if the customer says no, do not launch and promise no date.

**New domains.** Registered only after the written yes, in the customer's name, organisation number and e-mail address; WSM pays the yearly fee (D-11, D-14, R13 Q14). A person types a sole trader's organisation number at the registrar: it is a personal identity number (R13 Q3). DNS sits at Cloudflare from the start.

| Registrar (R04 §6) | .se per year | For WSM |
|---|---|---|
| Loopia | 329 kr excl. moms at renewal from 29 December 2026 | Reseller API can order a domain into the customer's own account |
| Inleed, Hostup | 223 kr and 211 kr (low confidence) | Reseller route not found |

Cloudflare's own registrar is reported not to sell .se (R04 §6, low confidence). Default: register by hand at Loopia, and ask for its reseller prices (question 6).

**Pausing and closing (D-10).** `paused`, 30 days after the due date: one neutral page, "Sidan är tillfälligt otillgänglig." (_The site is temporarily unavailable._). `closed`, after 60 days or a cancellation: remove the deployment and the custom domain, and tell the customer in writing which record to delete: a record left pointing at a removed site can be claimed by someone else (general knowledge, unverified). Never touch the domain or the mail.

## 7. Forms, spam check, e-mail, analytics, cookies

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

- Production deploys come only from `main`, only through GitHub Actions: build, run the gates, upload finished files with `tools/deploy`.
- Every branch gets a preview deployment; previews are unlimited and no-index by default (R04 §1).
- One pinned Astro version for the whole repository (R04 §2).

| Gate | Limit (WSM's own targets) |
|---|---|
| Performance | Lighthouse on mobile settings: 90 or more in performance, accessibility, best practices and SEO. First view at most 500 KB; no JavaScript by default |
| Accessibility | No serious automated violation. A quality point, never a sales argument: small firms are exempt from the 2025 law (R13 Q13) |
| WSM's rules | The indexing rule; banner on every draft; no `demo` data in git; no placeholder or `[[KOLLA]]` marker in a live build; identity footer complete; no cookie before a click; no broken link |
| Secrets and personal data | Secret scan; nothing shaped like a personal identity number; no spreadsheet or CSV |
| By hand, before launch | [Compliance checklist](../company/compliance-checklist.md), part A |

## 10. Change requests (D-13, D-36)

1. **Message.** The customer e-mails or texts. Whoever sees it takes it.
2. **Size.** Small: text, hours, prices, a picture. Beyond the 60 included minutes, or a new page: quote first, excl. and incl. moms (D-13, D-15, D-49).
3. **Branch.** `change/<slug>/<date>`. Claude Code makes the change from the customer's own words.
4. **Preview link.** CI runs the gates and uploads a preview.
5. **Founder check, every time.** The diff shows only what was asked for; the facts match the message; the phone view is right.
6. **Deploy.** Merge; CI deploys; open the live page.
7. **Reply and log.** Tell the customer (texts: [delivery SOP](../operations/delivery-sop.md)); add the minutes to the site's time log.

- Target: 10 minutes of founder time for a small change.
- Facts come from the customer's message or the intake, never from the model. An unknown fact is written `[[KOLLA: …]]`.
- A monthly report lists minutes per site and the sites over 60 minutes. It replaces the finance model's guesses.
- **Never from a Claude Code session:** sending anything to a business, publishing a proposal, registering a domain, changing DNS, deploying to a customer's domain, deleting data ([CLAUDE.md](../../CLAUDE.md), rule 7).

## 11. Limits and when they bite

From R04 §1.2, §8 and §12. The site counts are R04's estimates.

| Limit | Bites at | Fix |
|---|---|---|
| A bare domain cannot be pointed at Cloudflare from outside DNS | The first customer with their own domain | Route A or B (section 6) |
| 500 Cloudflare builds a month | About 25–50 sites, if Cloudflare built them | Build in GitHub Actions |
| 50 free uptime monitors (UptimeRobot) | 50 sites | WSM's own scheduled check; the free plan's terms on commercial use are unclear |
| 100 Pages projects per account | About 90–100 sites | All proposals in one project; customer sites move to Workers before about 80 |
| Turnstile: 200 hostnames | 200 sites | The hidden-field and timing check alone |
| 2,000 GitHub Actions minutes a month | About 150–250 sites at 2 minutes a build | Rebuild only what changed, or GitHub Team at 4 USD per user a month |

## 12. Security and data

| Rule | Detail |
|---|---|
| Nothing private in git | Never: the lead list, prospect files, the do-not-contact list, call notes, signed contracts, tokens, a sole trader's personal identity number (D-26, CLAUDE.md rule 5). Ignore rules plus a scan before every commit and in CI |
| Nothing private in a Claude Code session | A prospect file of public facts is the only prospect data a session sees |
| Two-factor everywhere | Passkey or authenticator app; recovery codes printed and stored apart |
| Both founders on every account | Each is an administrator at GitHub, Cloudflare, the registrar and the mail service. Accounts use an address on WSM's domain, never a private mailbox |
| Narrow tokens | The CI token can upload sites and nothing else. DNS is changed by a person, logged in |
| Hand-over | `export-site` gives the finished files plus content and images, with the written transfer and licence in D-47. Export or repository: open, Q-31 |

Terms to read, the first two before the company is registered ([plan](../../plan.md)):

- **The Claude plan (D-34).** Pro and Max fall under consumer terms worded for individual use; Team under commercial terms. If in doubt, take Team (R04 §8).
- **Cloudflare's agency agreement (D-35).** Reported to bar "white label" use; the general agreement is reported to bar taking card data on free services. Low confidence, from truncated extracts: read both in full (R04 §1.5).
- **The e-mail sender's terms.** EU data location was not found (R04 §4).

## 13. Cost per site

| kr per month | 10 sites | 50 sites | 200 sites |
|---|---|---|---|
| Domains, 223–329 kr a year each | 186–274 | 929–1,371 | 3,717–5,483 |
| Cloudflare, Workers Paid | 55 | 55 | 55 |
| GitHub | 0 | 0 | 0–88 |
| **Total** | **241–329** | **984–1,426** | **3,772–5,626** |
| **Per site** | **24.10–32.90** | **19.70–28.50** | **18.90–28.10** |

- From R04 §11, at an assumed 11 kr per USD. Form e-mail, spam check and monitoring cost nothing.
- WSM pays every domain in the table. Under D-14 it pays only new ones, so the real figure is lower.
- Fixed, and the largest cost: the Claude subscriptions, 440 kr a month for two Pro plans or 2,200 kr for two Max plans.

## 14. Milestones

Dates from [plan.md](../../plan.md). It dates M1 and M2 together as Phase 1; the split is a working proposal.

| Milestone | Deliverables | Done when |
|---|---|---|
| **M0** Foundations. 15 December: skeleton and WSM's domain. 18 December: launch test. 22 December: trades kit, level-1 picture, WSM's one page | Shared layout; the schema with the D-41 rules; `mockup`; CI with the secret scan | A founder goes from a lead's row to a picture in 10 minutes, three times, timed. The one-pager is live |
| **M1** Private links. Phase 1, 23 December – 10 January | The proposals project: publish, expire, delete, opens, the expired page. Kit two | A draft is live in 45 minutes. An expired code shows the expired page |
| **M2** Forms and gates. 10 January, before full pace on Monday 11 January | Kit three; `apps/forms`; every gate in section 9 in CI; English routing proven on WSM's site | A form message from a preview reaches a test mailbox. A placeholder in a live build fails CI |
| **M3** First customer live. 7 February 2027 | `new-site`, `dns-snapshot`, route A for real, `export-site`, the paused page | Ready within 5 working days of the written yes; live when the first invoice is paid |
| **M4** Changes and monitoring. 7 March 2027 | Previews per change, time log and monthly report, uptime and certificate checks | Ten real changes with a median under 10 minutes. A test outage alerts both founders |

- Until M1 no level-2 link is sent. A pilot owner who wants more gets further pictures.
- To the checkpoint on Friday 9 April 2027 the Tech lead brings: minutes per level, links opened, days from yes to live, support minutes per site.

## 15. Open technical questions

| Question | Answer from |
|---|---|
| 1. Does a bare-domain redirect at a typical Swedish DNS host answer on https, and does it need a paid product? What is the rule when a host cannot redirect? (D-48) | The test by 18 December; the founders |
| 2. Do uploads from GitHub Actions count against the 500 builds? Can the 100-project limit be raised? | Cloudflare's documentation |
| 3. Which e-mail sender for forms, and where does it process data? | The providers' terms |
| 4. Do Turnstile, a count-only analytics script, or counting opens on the server fall under the cookie rule? | PTS; R13 lists it as unchecked |
| 5. How does the proposals project enforce expiry and log opens, and how long is the log kept? | A test in M1 |
| 6. Registrar: a Loopia reseller account now, or by hand until about 20 customers? | Loopia's reseller prices; the founders |
| 7. Claude: two individual plans or one Team plan (D-34)? | The terms; the founders, before registration |
| 8. Hand-over as an export or as the repository (Q-31)? Who holds the logins to the domain and the Google profile (Q-47)? | The founders |
