# Technical architecture

_Status: Draft v2, 9 December 2026, updated after research run 1 (R10-R13). Items still marked (unverified) are on the verification backlog._

## Purpose

How WSM builds, previews, launches and maintains websites, written for the Tech lead and for the
Claude Code sessions that implement it. It turns D-34 to D-39, the proposal rules in D-41 and the
launch rule in D-48 in the [decision log](../decisions.md) into a stack, a repository layout,
working flows and a build order (M0 to M4). Legal points come from the checked facts in
[R13](../research/13-sweden-verified-facts.md) and are worked out in the
[compliance checklist](../company/compliance-checklist.md). This is preparation material, not legal or tax advice.

> **Start here — the Tech lead's first steps, in this order**
>
> 1. Pick the Cloudflare product from Cloudflare's current guidance and write the choice down (section 2). Repository skeleton by 15 December 2026.
> 2. Build the shared layout first: the proposal banner, the one indexing rule and the identity footer (sections 3, 4 and 6). Every page WSM ever shows depends on them.
> 3. Build one starter kit so that one small data file per prospect renders a one-page draft, and time a level 1 image at 10 minutes (section 4). The pilot's 30 calls need it by 22 December.
> 4. Put WSM's own one-page site live by 22 December, from the [showcase spec](showcase-site-spec.md).
> 5. Private-link host, 21-day expiry and open counting by 3 January 2027; kits two and three and the forms function by 10 January (section 12).
> 6. Nothing goes live on a customer's domain before the first invoice is paid, and WSM cannot invoice before it has F-skatt and a moms number: mid-January to mid-February 2027 (section 5).
> 7. At every launch: change the website records only, and send a test email before and after (D-48, section 5).

**How to read the labels**

- D-xx points to a row in the decision log. D-35 to D-37, D-39, D-41 and D-48 are themselves
  *Proposed*.
- Where this document makes a choice the decision log does not make, it is marked
  **Proposed (new)** with a T-number and collected in
  [section 14](#14-new-proposals-in-this-document).
- Research is cited as (R12 section 2.3) or (R13 Q11). R13 holds the fifteen legal and tax
  questions that were checked against the authorities' own pages.
- **Platform facts.** Three figures for the free plan of Cloudflare Pages come from R12 section 2.3
  (HIGH: read from an extract of Cloudflare's own limits page, not re-checked in the fact-check):
  500 builds a month, unlimited preview deployments, 100 custom domains per project. **Every other
  platform price, limit and term below is (unverified)** until the tech-stack research (R04) is
  finished and fact-checked, and is checked on the vendor's own pages before anyone relies on it.

---

## 1. Goals and constraints

| # | Goal | Target | What it demands of the architecture | Source |
|---|---|---|---|---|
| G1 | Cost per site near zero | Under 20 kr per live site per month in platform cost, domain fee included | Static files on free or flat-rate hosting; no licence per site; no database | D-35, R02 section 3 |
| G2 | A personalised design inside 40 minutes of total effort per approach | Level 1 image in 10 minutes; level 2 live demo in 45 minutes, for owners who reply and for the best-scored tenth | One artefact shown in steps: a starter kit plus one small data file per prospect renders a one-page draft; a phone-width screenshot of it is level 1; deploying it after a fact check is level 2 | D-20, D-39, R12 section 2.3, [finance model](../business/finance-model.md), [playbook section 3](../sales/outbound-playbook.md#3-the-demo-ladder-d-20) |
| G3 | Written yes to live in 5 working days | WSM's own work fits in the 10 delivery hours of the finance model | The level 2 demo is the first version of the real site; nothing is rebuilt; launch is a checklist | [plan](../../plan.md) M3, R12 section 2.6 |
| G4 | Changes handled in minutes | A simple change takes at most 10 minutes of founder time from message to live; the average stays at or under 20 minutes per site per month | Content in typed files; a preview for every change; deploy on merge | D-13, R02 section 3.5 |
| G5 | Two people maintain 50–200 sites | One upgrade path; no site drifts away from the shared code | Shared packages used at their latest version by every site; CI builds every site; monitoring | R02 section 3.5 |
| G6 | No customer CMS | — | No admin panel, no logins, no plugin updates, no database | D-36 |
| G7 | Link or embed, never build | — | Booking, ordering and payment are URLs in the site's config | D-37 |
| G8 | Honest by construction | A proposal cannot be indexed or mistaken for a published site; it holds no photo, logo or review text taken from the business; nothing invented goes live | Rules live in the shared layout, the schema and the tools, not in people's memory | D-41, [CLAUDE.md](../../CLAUDE.md) rule 6 |
| G9 | The customer can leave | The domain is theirs; the site can be handed over as files | Each site is an independent static output; an export tool | D-11, D-12, D-47, R13 Q14 |
| G10 | Compliant by default | Every site shows who is behind it, sets no non-essential cookie and loads nothing from a third party before a click | One identity footer component; click-to-load embeds; a CI test for both | R13 Q11, Q12; R10 section 9 |

Why G4 matters most: at 200 live sites, 20 minutes per site per month is 67 hours a month, almost
half of one founder's 140 productive hours (finance model assumption). At 40 minutes it is 133
hours. R02 section 3.5 reaches the same conclusion: support time per site, not hosting cost,
decides how many customers two people can carry.

Why G2 is measured from day one: the cash cost of a demo is close to nothing, so the cost is time.
At 250 kr an hour a level 1 image is about 40 kr, a level 2 demo about 190 kr and a full site about
2,500 kr, and the model breaks above 40 minutes per approach (R12 section 2.3; R12's own
arithmetic and untested targets).

---

## 2. Recommended stack (Proposed, D-35)

| Layer | Choice | Why | Status |
|---|---|---|---|
| Site generator | **Astro**, static output only | Plain HTML and CSS out, no client-side JavaScript unless a component asks for it; components; built-in image optimisation and language routing | D-35 Proposed. Pin the exact version in the lockfile. Which major version is current, and a January 2026 report that Astro's company is joining Cloudflare, are (unverified); neither changes this plan |
| Language | **TypeScript**, strict mode | A site's config is typed, so a missing phone number or a misspelt field is a build error that Claude Code can read and fix | Proposed (planned in CLAUDE.md) |
| Config validation | A **Zod schema** in `packages/site-kit` | The build fails when a business fact is missing or malformed | Proposed (new) T-2 |
| Styling | **Plain CSS with design tokens** (CSS custom properties) and Astro's scoped styles | See "Plain CSS or Tailwind" below | Proposed (new) T-1 |
| Hosting | **Cloudflare**: Pages or Workers static assets | Static files from a global network at no cost per site (R02 section 3.1 assumes the free tier); custom domains with certificates | D-35 Proposed. See "Which Cloudflare product" below |
| Serverless | **Two small Cloudflare Workers**: one for all contact forms (`apps/forms`), one that serves the private proposal links (`apps/proposals`) | Two small functions to secure and monitor instead of one per site | Proposed (new) T-9, T-5 |
| Repository | **One private GitHub repository** in a GitHub organisation that both founders administer | Shared building blocks plus one folder per customer (D-35) | Proposed |
| Package manager | **pnpm workspaces** | One lockfile and one install for apps, packages and kits | Proposed (planned in CLAUDE.md) |
| CI and deploy | **GitHub Actions** builds and uploads finished files to Cloudflare | Builds do not depend on the host's build quota; the quality gates run before anything is deployed | Proposed (new) T-7 |
| Quality gates | Lighthouse CI, axe-core through Playwright, an HTML validator, a link checker, WSM's own rule tests | Section 6 | Proposed (new) T-11 |

### Plain CSS or Tailwind: plain CSS with tokens — Proposed (new) T-1

| Question | Plain CSS + tokens | Tailwind |
|---|---|---|
| How does one site differ from another? | A site sets about a dozen variables (colours, font pair, corner radius). No markup changes | The same is possible, through a theme layer on top of the utility classes |
| What does a customer receive at hand-over (D-12, plan C)? | HTML and CSS any web developer can read and edit | Markup full of utility classes that needs the Tailwind toolchain to change properly |
| What must be upgraded over the years? | Nothing | A framework with breaking major versions, across every site at once |
| Speed of one-off layout work with Claude Code | Slower: a new section needs its own CSS | Faster: styles sit in the markup |
| Risk of drift across 200 sites | Low: components accept tokens only | Higher: one-off classes creep into site folders |

The sections are few (about ten), written once and reused. What changes per business is colour,
type and content, which is exactly what tokens are for. Plain CSS also keeps the hand-over promise
honest and the output small. The cost is slower one-off layout work, which is accepted because
one-off layouts are what the model must avoid.

Rules that make it work:

- Tokens are defined once in `packages/ui/styles/tokens.css`: `--color-bg`, `--color-surface`,
  `--color-text`, `--color-muted`, `--color-brand`, `--color-on-brand`, `--color-accent`,
  `--font-heading`, `--font-body`, `--radius`, `--space` (one spacing scale), `--measure` (line
  length).
- Components use tokens only. A raw colour value or pixel size in a component fails a lint rule.
- A site's `theme` block is turned into token values by `packages/site-kit`. The build fails if
  text on the brand colour has a contrast ratio under 4.5 to 1, so a colour picked in a hurry
  cannot ship unreadable.
- Revisit trigger: if site-specific styling takes more than 30 minutes on three sites in a row,
  re-open this choice.

### Which Cloudflare product — Proposed (new) T-7

Cloudflare serves static sites through two products: **Pages**, and **Workers with static assets**.
Cloudflare's documentation has pointed new projects towards Workers since 2025, while Pages
continues to work (unverified).

What is known for the Pages free plan (R12 section 2.3, HIGH), and what it means here:

| Figure | What it means for WSM |
|---|---|
| 500 builds a month | At 36 live sites (finance model, month 12): two changes per site a month, each with one preview and one production deployment, is 144; a weekly rebuild of every site is about 155; two roll-outs of a shared change are 72. About 370 in all (our arithmetic). The quota holds through year one and not far beyond, if an upload of ready-built files from CI counts as a build at all (unverified) |
| Unlimited preview deployments | Every change request can have its own preview (section 8) at no cost |
| 100 custom domains per project | One project per customer site needs two (the bare domain and `www`). It rules out one shared project for every customer |

Still to check on Cloudflare's own pages before M0, all (unverified):

| What to check | Why it matters here |
|---|---|
| Requests to static files are free and unmetered on the plan used | G1. R02 section 3.1 reports this for Pages from third-party summaries |
| How many projects (Pages) or Workers one account may hold: figures of about 100 on the free plan and 500 on the paid plan are from memory | One deployment per site means 200 customers need more than 200 |
| Price of the paid plan: about 5 USD a month, from memory | Section 10 |
| Whether an upload of ready-built files from CI counts against the 500 builds | The row above |
| Whether a `_headers` file and a `_redirects` file work on the product chosen, and how many redirect rules are allowed | Sections 4 and 5 |
| How a custom domain is attached when its DNS is not hosted at Cloudflare, for the bare domain and for `www` | Section 5: under D-48 this is the normal case |
| Whether Cloudflare adds noindex to preview addresses, and whether previews can be locked on the free plan. R12 section 2.4 searched and did not find it | Section 8. WSM's own indexing rule does not depend on the answer |
| Which storage, logging and scheduling the proposals function can use on the free plan, and for how long request data is kept | Section 4 |
| Whether a hostname two levels deep, such as `<namn>.koncept.<wsm-domain>`, gets a certificate automatically | The concept sites in the [showcase spec](showcase-site-spec.md) |

Default: on the day M0 starts, the Tech lead reads Cloudflare's current guidance and picks the
product it recommends for new static sites. All deploy logic sits behind one script
(`tools/deploy`), so switching product later is a change in one place. Production deployments are
made only by CI, only from the `main` branch.

---

## 3. Repository layout

```text
Showcasewebsite2.0/
├── apps/
│   ├── web/                 WSM's own site (Astro) – see showcase-site-spec.md
│   ├── forms/               serverless function: contact and quote forms for all customer sites
│   └── proposals/           serverless function: serves the private proposal links (section 4)
├── packages/
│   ├── ui/                  shared visual building blocks (Astro components and CSS)
│   │   ├── sections/        Hero, Services, PriceList, Menu, Gallery, Reviews, Booking, Map,
│   │   │                    Contact, Footer
│   │   ├── primitives/      Button, CallButton, Picture, OpeningHours, Ribbon, LanguageSwitch,
│   │   │                    ClickToLoad
│   │   ├── legal/           IdentityFooter, PrivacyPage (section 6)
│   │   ├── layouts/         BaseLayout: head, indexing rule, ribbon or banner, identity footer
│   │   ├── styles/          tokens.css, base.css, font presets
│   │   └── i18n/            sv.ts, en.ts – interface strings ("Boka tid", "Öppettider")
│   └── site-kit/            data and rules, no visual code
│       ├── schema.ts        the typed schema for prospect files and site.config.ts; defineSite()
│       ├── theme.ts         config → token values, contrast check
│       ├── seo.ts           titles, descriptions, canonical, hreflang, sitemap rules
│       ├── structured-data.ts   LocalBusiness data from the config
│       └── loader.ts        gives a kit access to the site selected for this build
├── kits/
│   ├── salon/               Astro project: pages and section order for salons, barbers, beauty
│   ├── restaurant/          restaurants and cafés: menu, ordering links, table-booking link
│   └── trades/              trades and local services: services, area served, ROT/RUT, quote form
├── sites/
│   └── <slug>/              one folder per customer, created on a written yes
│       ├── site.config.ts   every fact about the business and every choice about the site
│       ├── content/         longer texts as Markdown: sv/*.md, and en/*.md if bought
│       ├── images/          web-ready pictures (section 6)
│       ├── overrides/       optional custom section – last resort
│       ├── redirects.txt    old address → new address, when the site replaces an old one
│       ├── dns-before.txt   DNS snapshot taken before launch (section 5)
│       └── timelog.csv      minutes per task (section 8)
├── prospects/               ignored by git; points at shared storage next to the CRM (D-26)
│   ├── <slug>.ts            one small data file per prospect (section 4)
│   ├── <slug>.png           the level 1 image
│   └── log.csv              minutes per level 1 and level 2
├── tools/
│   ├── mockup/              level 1: phone-width screenshot of a prospect's draft
│   ├── demo/                level 2: publish, extend, expire, delete, count opens
│   ├── new-site/            on a written yes: prospect file → branch and site folder
│   ├── build-site/          builds one site, or every site a change affects
│   ├── deploy/              wrapper around the hosting command line
│   ├── dns-snapshot/        records and compares DNS before and after a launch
│   ├── export-site/         standalone package for hand-over (D-12, plan C)
│   ├── time-report/         minutes per site per month
│   ├── finance_model.py     exists today
│   ├── research/            exists today
│   └── site-audit/          later: checks a list of existing sites (R09 "What this means", point 9)
├── docs/
├── .github/workflows/       ci.yml, deploy.yml, nightly.yml
├── CLAUDE.md
├── pnpm-workspace.yaml      apps/*, packages/*, kits/*
└── package.json
```

### How the parts fit — Proposed (new) T-2

- **A kit is a small Astro project.** It owns the pages for one kind of business, the default
  order of sections, default texts, a default theme, its own example pictures and the intake
  questions for that trade. It is never sold as a template (D-39).
- **A prospect or a site is data.** A prospect is one file in `prospects/`. A customer is a folder
  in `sites/<slug>/` with a config file, texts and pictures. Neither has a build set-up of its own.
- **A build is "kit + data".** `tools/build-site <slug>` reads the file, starts the kit it names
  and writes finished files to `dist/<slug>/`. Each customer site is then deployed on its own.
- **Reuse happens at build time, not at run time.** There is no shared running application. If one
  site's deployment breaks, the others are untouched, and any site can be exported as a standalone
  folder of files.
- **Every site builds against the latest shared code.** No per-site version pinning. A change in
  `packages/ui` rebuilds every site in CI; section 12 (M4) adds a staged roll-out with screenshot
  comparison so that two people can review such a change.
- **The escape hatch is narrow.** A site may switch sections on and off, reorder them and choose
  variants in its config. A custom section in `overrides/` needs the Tech lead's approval in the
  pull request. If the same override appears on three sites it moves into `packages/ui`.

The mechanics (how a kit reads the selected file, how pictures in the site folder reach Astro's
image pipeline) are proven with the first kit in M1 before anything else is built on them.

### Site status — Proposed (new) T-3

| `status` | Meaning | Where the data lives | Indexable | Ribbon or banner |
|---|---|---|---|---|
| `concept` | Invented business for WSM's own examples ([showcase spec](showcase-site-spec.md)) | `sites/`, in git | No | "Konceptdesign – påhittat företag" |
| `demo` | Proposal for a prospect, level 1 or 2 | `prospects/`, never in git | No | The proposal banner (section 4) |
| `build` | Written yes received; site being finished and approved | `sites/`, on a branch | No | "Förhandsvisning – inte publicerad än" |
| `live` | On the customer's domain | `sites/`, on `main` | Yes, in a production build only | None |
| `paused` | Neutral holding page (D-10) | `sites/` | — | — |
| `closed` | Deployment removed; folder archived or exported | Archive | — | — |

_Ribbon texts: "Concept design – invented business"; "Preview – not published yet"._

One rule decides indexing everywhere: a page may be indexed only when `status` is `live` **and** the
build target is production. Everything else carries noindex. No config field can override this.

### Example: the prospect file `prospects/salong-exempel.ts`

An invented salon. This is the "one small data file per prospect": everything a level 1 image and a
level 2 demo need. The kit supplies the rest. Field names are a first proposal; the schema in
`packages/site-kit` is the authority once it exists.

```ts
import { defineSite } from '@wsm/site-kit';

export default defineSite({
  slug: 'salong-exempel',
  kit: 'salon',                       // 'salon' | 'restaurant' | 'trades'
  status: 'demo',

  demo: {
    source: 'er företagsprofil på Google',   // where the facts were found (D-42); printed on the draft
    factsCheckedOn: '2027-01-12',     // level 2 only: the day a founder compared them with the listing
    sentOn: '2027-01-12',
    expiresOn: '2027-02-02',          // sentOn + 21 days (D-41); set by the tool
    code: 'k7f3q9m2x8b4t6wz',         // random, set by the tool; the path of the private link
  },

  business: {
    name: 'Salong Exempel',           // shown as text in the kit's typeface; never a logo file (D-41)
    trade: 'hair-salon',              // decides the structured-data type and default texts
    tagline: 'Frisör i Tyresö centrum',
    address: { street: 'Exempelvägen 1', postalCode: '135 00', city: 'Tyresö', country: 'SE' },
    phone: '+46846500412',            // invented; see the note on fictional numbers below
  },

  openingHours: [
    { days: ['mon', 'tue', 'wed', 'thu', 'fri'], open: '09:00', close: '18:00' },
    { days: ['sat'], open: '10:00', close: '15:00' },
    { days: ['sun'], closed: true },
  ],

  services: [                         // three to six, in our own words; prices are examples
    { group: 'Klippning', items: [{ name: 'Damklippning', price: 595 }, { name: 'Herrklippning', price: 395 }] },
    { group: 'Färg', items: [{ name: 'Slingor', price: 1495, from: true }] },
  ],
  prices: { includeVat: true, note: 'Exempelpriser – stäms av med er.' },

  booking: { provider: 'bokadirekt', mode: 'link', url: 'https://example.com/boka', label: 'Boka tid' },
  theme: { brand: '#2f4f4f', accent: '#d9a441' },
});
```

In a `demo` the schema has no field for a logo, a remote picture or a review text. Pictures can
come only from the kit's own example set.

### Example: what a written yes adds, `sites/salong-exempel/site.config.ts`

On a written yes `pnpm new-site` copies the prospect file here. The `demo` block goes, the fields
of the prospect file stay, and these are added:

```ts
  status: 'build',                    // 'concept' | 'demo' | 'build' | 'live' | 'paused' | 'closed'
  plan: 'A',                          // 'A' | 'B' | 'C', from the written yes (D-07)

  business: {
    // name, trade, tagline, address and phone as before, plus:
    description: 'Klippning, färg och styling för dam och herr. Drop-in i mån av tid.',
    geo: { lat: 59.244, lng: 18.229 },
    email: 'info@example.com',        // only an address the business itself publishes
    areaServed: ['Tyresö', 'Haninge', 'Nacka'],
    legal: {                          // the identity footer (section 6); complete before 'live'
      companyName: null,
      orgNumber: null,
      vatNumber: null,
      licensingAuthority: null,       // only where the trade has one
    },
  },
  openingHoursNote: 'Stängt röda dagar.',

  services: [                         // the full list, confirmed by the customer, with times
    {
      group: 'Klippning',
      items: [
        { name: 'Damklippning', price: 595, minutes: 45 },
        { name: 'Herrklippning', price: 395, minutes: 30 },
        { name: 'Barnklippning (upp till 12 år)', price: 295, minutes: 30 },
      ],
    },
    { group: 'Färg', items: [{ name: 'Slingor', price: 1495, from: true, minutes: 150 }] },
  ],
  prices: { includeVat: true, note: null },

  menu: null,                         // restaurant kit, see below
  ordering: [],                       // restaurant kit: [{ provider: 'foodora', url: '…' }]

  theme: { brand: '#2f4f4f', accent: '#d9a441', surface: 'warm', fonts: 'serif-warm', radius: 'soft' },
  languages: { default: 'sv', other: [] },          // ['en'] when the English version is bought (D-15)

  sections: ['hero', 'services', 'booking', 'gallery', 'reviews', 'map', 'contact'],
  hero: { variant: 'photo-left', image: './images/salongen.jpg', placeholder: false, cta: 'booking' },
  gallery: { images: [], placeholders: 0 },
  reviews: { mode: 'link', profileUrl: 'https://example.com/google-profil' },
  social: { instagram: 'https://example.com/instagram', facebook: null },

  forms: { contact: { enabled: true, recipient: 'published-email' } },   // or 'private': kept outside git
  seo: {
    title: 'Salong Exempel – frisör i Tyresö',
    description: 'Frisör i Tyresö centrum. Se priser och öppettider och boka tid direkt.',
  },

  domain: { primary: null, alsoRedirect: [], dns: 'external' },   // 'external' is the rule (D-48)
  analytics: { enabled: false },
  launch: { liveOn: null, searchConsole: false, monitor: false },
```

The restaurant kit uses the same file with a `menu` instead of `services`:

```ts
  menu: [
    {
      section: 'Lunch',
      note: 'Måndag–fredag 11–14. Sallad, bröd och kaffe ingår.',
      items: [
        { name: 'Dagens husman', description: 'Se veckans meny', price: 135 },
        { name: 'Vegetarisk gryta', description: 'Med ris och yoghurt', price: 129, tags: ['veg'] },
      ],
    },
  ],
  ordering: [
    { provider: 'foodora', url: 'https://example.com/foodora', label: 'Beställ via Foodora' },
    { provider: 'own', url: 'https://example.com/bestall', label: 'Beställ direkt hos oss' },
  ],
```

Notes on the examples:

- **Only what the page shows goes in the file.** No owner's name unless it is the business name,
  no private phone numbers, no notes from calls, no CRM fields (section 9).
- **`demo.source`** is required. A draft with no recorded source is not built, in the same way
  that a lead with no source is not called (D-42).
- **Fictional numbers.** Concept sites and examples use phone numbers from the series that PTS
  reserves for fiction (unverified — confirm the series with PTS before the concept sites go up).
- **`legal`.** *E-handelslagen* 8 § requires a business website to show the firm's name, address
  and e-mail address and, where the firm has them, its organisation number, VAT number and
  licensing authority (R13 Q11). A sole trader's organisation number is the owner's personal
  identity number (R13 Q3); how a sole trader should show it is not checked (unverified), so that
  customer decides in writing and the compliance checklist owns the question.
- **`prices.includeVat`.** Prices aimed at consumers are normally shown including moms (unverified;
  price-information rules have not been researched, R10 section 9).
- **Structured data** is generated from this file: business type, name, address, phone, opening
  hours, area served, and the menu or service list. R09 section 5 notes that clean, structured
  business facts now matter for AI-assistant search as well as for Google.
- **ROT and RUT** in the trades kit: the percentage and the yearly cap live in one place in
  `packages/site-kit`, so a rule change is one edit for every site (R09 section 7 gives 30 % of
  labour cost for ROT from 1 January 2026 and 50 % for RUT, from secondary sources — confirm with
  Skatteverket before a site shows them).

### Planned commands

To be added to [CLAUDE.md](../../CLAUDE.md) when they exist.

| Command | What it does |
|---|---|
| `pnpm install` | Installs everything |
| `pnpm dev:web` / `pnpm dev:site <slug>` | Local preview of WSM's site / of one prospect or site |
| `pnpm mockup <slug>` | Level 1: phone-width screenshot of the prospect's draft; nothing is committed or deployed |
| `pnpm demo:publish <slug>` | Level 2: runs the proposal checks, uploads the draft to its private link, sets the 21-day expiry |
| `pnpm demo:extend <slug> --to <date>` | Moves the expiry when the owner has replied |
| `pnpm demo:opens` | Opens per private link, for the morning call list |
| `pnpm demo:expire` / `pnpm demo:delete <slug>` | Removes expired proposals / one proposal on request: link, data file and image |
| `pnpm new-site <slug>` | On a written yes: creates the branch and `sites/<slug>/` from the prospect file |
| `pnpm check:site <slug>` | Schema, build, rule tests, Lighthouse, accessibility, links |
| `pnpm deploy:preview <slug>` | Preview deployment of a customer site; production is deployed by CI only |
| `pnpm log <slug> <type> <minutes> "<note>"` | Adds a row to the time log |
| `pnpm time-report --month 2027-01` | Minutes per site; flags sites over the 60 included minutes (D-13) |
| `pnpm export-site <slug>` | Standalone package for hand-over |

---

## 4. Proposals: one draft, shown in steps

The demo ladder (D-20, Proposed) is one artefact shown in steps (R12 section 2.3). The sales rules
are in [playbook section 3](../sales/outbound-playbook.md#3-the-demo-ladder-d-20); this section is
how the system enforces D-41.

| Level | What it is technically | Target time | Who gets it |
|---|---|---|---|
| 0 | Nothing is built. The owner is sent the address of WSM's own site | 0 minutes | The control half of the first 100 approaches (D-44) |
| 1 | A phone-width screenshot of the draft, rendered on a founder's laptop | 10 minutes | Every other approach |
| 2 | The same draft, fact-checked, with real text, on a private link | 45 minutes | Owners who reply or had a good call; before any reply only the best-scored tenth (D-20) |
| 3 | The full site: the prospect file becomes `sites/<slug>/` | About 10 hours ([finance model](../business/finance-model.md)) | Only after a written yes |

The targets are untested (R12 section 2.3). Three rules from R12 section 2.7 decide what happens to
the pipeline:

- 20 level 2 demos that average more than 60 minutes: fix the kit before building more.
- 20 level 2 links sent and fewer than half opened: send screenshots and video instead of links.
- The first 100 approaches (D-44), read about 22 January 2027: if the image gives fewer than 1.5
  times as many conversations, it is dropped for cold approaches. Drafts are still built for owners
  who show interest, so the pipeline is needed either way.

### What a proposal may contain (D-41)

| Material | In a proposal? | How the system enforces it |
|---|---|---|
| The business's name | Yes, as text in the kit's typeface | The schema has a `name` field and no logo field |
| Address, phone number, opening hours and services, as published | Yes, under the line _"Utkast – kontrollera uppgifterna"_ and _"Uppgifterna är hämtade från [källa]."_ | `demo.source` is required; level 2 also needs `factsCheckedOn` |
| Prices | As labelled examples only: _"Exempelpriser – stäms av med er"_ | The note is fixed while the status is `demo` |
| Photos, a logo file or review texts from the business's own profiles | **No** | No field accepts them. A `demo` build fails if it holds a picture from outside the kit's example set or loads a remote picture |
| Kit pictures | Yes, labelled _"Exempelbild"_ | The label is drawn by the component |
| Reviews | A placeholder: _"Här visas era Google-omdömen"_ | No review field in a `demo` |
| Invented services, awards, years or staff | **No** | Human check (section 8) |

_Texts: "Draft – please check the details"; "The details were taken from [source]."; "Example
prices – to be confirmed with you"; "Example picture"; "Your Google reviews are shown here"._

Why: photographs may not be used without the rights holder's permission, and a Swedish court fined
a man for publishing a photo taken from Instagram; a logo is a trademark; names, addresses and
opening hours are facts (R13 Q15, R12 section 2.2). No source covers a proposal shown only to the
business itself, so WSM uses nothing that needs permission. That names and facts are free to use
is general knowledge, not a checked fact (unverified).

Every proposal, image or link, carries the banner:

> Förslag från WSM till [Företag]. Inte publicerad. Inte [Företag]s officiella webbplats.

_Proposal from WSM for [Company]. Not published. Not [Company]'s official website._

The banner is drawn by the shared layout whenever the status is `demo`. It cannot be switched off,
and on a private link it links to the page "Har du fått ett förslag från oss?" (_Have you received
a proposal from us?_) on WSM's site, which explains why the proposal was made, where the details
came from and how to have it deleted ([showcase spec](showcase-site-spec.md), section 4.2). The
foot of the draft says _"Förslaget tillhör WSM och får inte användas utan överenskommelse med
oss."_ (_The proposal belongs to WSM and may not be used without an agreement with us._)

### The prospect file — Proposed (new) T-6

- **One file per prospect**, `prospects/<slug>.ts`, with public business facts only: name, trade,
  address, public phone number, opening hours, three to six services in our own words, a booking or
  ordering link, two colours, and where the facts were found. The example is in section 3.
- **It never enters git.** `prospects/` is ignored by git and points at shared storage next to the
  CRM (D-26). A sole trader's name, number and organisation number are personal data; an AB's
  company details are not, but a named person's direct number is (R13 Q3). Treat every prospect
  file as personal data.
- **It is the only data format.** The same file gives the level 1 image, the level 2 demo and, on
  a written yes, the first version of the customer's site. Nothing is typed twice.

### Level 1: the image

- `pnpm mockup <slug>` builds the kit with the prospect file on the founder's laptop, photographs
  the draft at phone width and saves `prospects/<slug>.png`, under 1 MB. The tool stops if the
  banner is not in the picture.
- **Nothing is committed and nothing is deployed.** The image is linked from the lead's row.
- **Budget: 10 minutes**, of which the tool runs for under one (section 8).
- A 45-second screen video (about 5 more minutes, R12 section 2.3) is recorded by hand from the
  local preview, and only for owners who opened a link or asked a question. No tool is built for it.

### Level 2: the private link — Proposed (new) T-5

| Rule (D-41, R12 section 2.4) | How it is enforced |
|---|---|
| A private link on a random path on WSM's own domain | `https://utkast.<wsm-domain>/<kod>/`. `<kod>` is 16 random characters made by the tool, never built from the business's name. One hostname serves every proposal, so no prospect's name appears in a hostname or a certificate |
| Never indexed, in no sitemap | The shared layout writes `noindex, nofollow` on every page; the proposals host sends the same instruction as an HTTP header on every response; the host has no sitemap and nothing links to a proposal. `robots.txt` does not block crawlers, because a blocked crawler never sees the noindex |
| The banner | On every page, from the layout (above) |
| Nothing that makes it look official to machines | No structured data, no canonical address, no analytics, no third-party embeds. The link-preview title is "Förslag från WSM till [Företag]" |
| Forms and booking buttons do not work | The contact form is shown but disabled, with _"Formuläret är inte aktivt i utkastet."_ Booking and ordering buttons are shown but lead nowhere, with _"Knappen är inte aktiv i utkastet."_ The call button, which dials the business's own published number, is the only working action. A stranger must never believe a message or a booking reached the business |
| Nothing borrowed or invented | The table above |
| Expiry after 21 days | `expiresOn` is the day the proposal was sent plus 21 days. The host stops serving the proposal on that date whether or not anyone has run a job. If the owner replies, the Sales lead moves the date with `pnpm demo:extend`. The last message (S10 in the [scripts](../sales/scripts-sv.md), day 14) names the date |
| A friendly page afterwards | Every expired, deleted or unknown address shows the same page: _"Det här förslaget har gått ut och är borttaget. Vill ni se det igen? Ring [telefonnummer] eller mejla [e-postadress]."_ |
| Deletion | `pnpm demo:expire` removes what has expired: the stored files, the prospect file and the image. `pnpm demo:delete <slug>` does the same on request, the same day. Both print what they removed, for the CRM |
| The checks run before anything is uploaded | `pnpm demo:publish` runs the rule tests on the built files (banner, noindex, inactive form and buttons, no borrowed picture, source and fact-check date present) and refuses to upload if one fails |

_Texts: "The form is not active in the draft."; "The button is not active in the draft."; "This
proposal has expired and has been removed. Would you like to see it again? Call … or email …"_

**How the host works** (to be proven in M1). `apps/proposals` is a small Worker in front of a
private file store. `demo:publish` uploads one built draft under its code, with its expiry date.
The Worker serves the files, adds the noindex header, writes one line per page request and answers
every unknown or expired code with the "expired" page. A daily scheduled run deletes the stored
files of expired codes. Which Cloudflare storage, logging and scheduling products this uses, their
free limits and how long they keep data are (unverified) and are chosen together with T-7.
Fallback, if the Worker costs more than a day to build: one static project that holds every live
draft and is re-uploaded by `demo:publish` and `demo:expire`, with the "expired" page as its
not-found page. Opens are then not counted, and `demo:expire` must run every working day.

**A private link is private, not secret.** The code stops guessing; it does not stop an owner from
forwarding the link. That is one more reason nothing borrowed, invented or embarrassing may be on a
proposal.

### Counting opens without cookies — Proposed (new) T-21

- People who send demos use the number of opens to decide whom to call first; an owner who opens
  the proposal several times is warm (R12 sections 1.1 and 2.4).
- The Worker counts page requests per code on the server. The page sets no cookie and runs no
  script for it. The log holds the code and the time, and nothing else: no IP address, no browser
  details.
- `pnpm demo:opens` prints the counts; the Sales lead copies "opened yes/no" and the count to the
  lead's row. The log is deleted with the proposal.
- The consent rule in LEK 9 kap. 28 § is about storing or reading information on the visitor's
  device (R13 Q12). Counting requests on the server stores nothing there, so it should fall outside
  the rule: that is R12's reading, no authority statement was found, and the GDPR side was not
  researched (unverified; R13 "Still unchecked").
- That a named sole trader opened a link is personal data, so WSM's privacy notice says that opens
  are counted (R12 section 2.4).
- Founders check a proposal in the local preview, never through the private link, so that an open
  means the owner. Mail and message apps may fetch a link to draw a preview (assumption, to be
  tested in M1), so one open in the minute after sending counts as none.

### Where a proposal lives — Proposed (new) T-4

Git keeps every version of every file for ever, and one "no" from a sole trader ends every use of
that person's details for marketing (D-42; the right to object is absolute, R13 Q3). So:

- Before a written yes, nothing about a prospect is in git: not the data file, not the image, not
  the built draft. A CI test fails if `main` or any branch holds a site with `status: 'demo'`.
- On expiry the link, the data file and the image are deleted. On a "no" or a request for removal
  the same is done the same day, and the business also goes on the do-not-contact list, which the
  Sales lead keeps with the CRM (D-42, Q-30).
- On a written yes, `pnpm new-site <slug>` copies the prospect file to `sites/<slug>/` on a branch
  named `site/<slug>`, with the status `build`, and opens a pull request to `main`.

Whether this deletion is enough in the legal sense, and how long the hosting provider keeps
unreachable data, is a question for the compliance checklist and for R06 (unverified).

### After a written yes

The private link stays the customer's preview address until launch, so the address the owner
already knows does not change. `demo:publish` now uploads the build from the `site/<slug>` branch:
the banner gives way to the ribbon _"Förhandsvisning – inte publicerad än"_, the expiry is
removed, the placeholders are replaced with the customer's own material, and the customer approves
the design on this address (D-09). It stays noindex until launch.

---

## 5. Going live

The business procedure (who writes to the customer, when the invoice goes out) is in the
[delivery SOP](../operations/delivery-sop.md). This is the technical checklist.

**Two gates before the first launch.** WSM cannot invoice before it has an organisation number
(about 30 December 2026, if the handelsbolag is filed by 11 December), F-skatt and a moms number
(mid-January to mid-February 2027; R13 Q4, Q8). A site goes live only when the first invoice is
paid (D-09), so no customer site goes live on its domain before then; until then it stays on the
private link. And the professional-indemnity insurance is in force before the first customer site
goes live (D-46).

### The domain (D-11)

- **The customer is always the holder** (*innehavare*). The domain is registered in the customer's
  name and organisation number, with the customer's own email address as the holder's contact.
  WSM may file the registration for the customer; WSM is never the holder. Internetstiftelsen says
  that the business itself must always stand as holder, also when someone else registers the name
  (R13 Q14).
- A sole trader's organisation number is a personal identity number (R13 Q3). It is typed at the
  registrar by the customer or by a founder. It is never written into git, a prompt or a chat.
- **A move between registrars is never needed for a launch** (R12 section 2.6). If a customer
  wants one, the holder asks the current registrar for an authorisation code, which must be
  released within five working days; the old registrar may not charge for the move, the new one
  may (R13 Q14).
- If a customer's domain turns out to be registered in a former supplier's name, changing the
  holder is a separate step that needs the outgoing holder's approval. The current rules for it
  were not read (unverified), so promise no date.
- A new domain is registered only after the written yes. Which registrar WSM uses, how its account
  handles domains with other holders, and the yearly fee for a .se domain (about 100–200 kr from
  memory) are (unverified) and to be researched in R04.
- The finance model assumes WSM pays the yearly fee. D-14 says "connection of a .se domain". The
  founders need to settle which it is (section 13).

### The launch rule (D-48) and the two DNS routes — Proposed (new) T-8

**WSM changes only the website records in a customer's DNS. Name servers, registrar and mail
records are left alone unless the customer asks, and a test email is sent before and after every
change.** A name-server change points the domain at a new, empty zone and copies nothing; this is
how a web supplier breaks a customer's email (R12 section 2.6).

| | Route 2: DNS stays where it is — the rule | Route 1: name servers move — only when the customer asks, in writing |
|---|---|---|
| Use when | Always, unless the row to the right applies | The customer wants WSM to run the whole zone, or the current DNS host cannot do what is needed and the customer chooses to move |
| What changes | Only the web records: the address records for the bare domain and for `www` | The name servers. Every existing record is first recreated in the new zone, in an account both founders control: MX, SPF, DKIM, DMARC and verification records included |
| When | Any working day | At a quiet time such as an evening; allow up to 48 hours for the change to spread (R12 section 2.6, from sources of medium to low confidence) |
| Risk | The bare domain may be awkward to point at the new host (unverified per DNS host). Then `www` becomes the main address | A record that was not recreated stops working, and for mail that means lost email |
| Leaving WSM | Nothing to undo except two records | The customer points the name servers elsewhere, or WSM exports the zone to them |

A new domain has no records to break. Where its DNS is hosted is chosen once, at registration
(section 13, question 3).

### DNS checklist that never breaks email

Before the day:

- [ ] `tools/dns-snapshot <domain>` saves every record found to `sites/<slug>/dns-before.txt`:
      A, AAAA, CNAME for `www`, `mail`, `webmail`, `autodiscover` and other common names, MX, TXT,
      NS, SRV, CAA.
- [ ] Write down where the mailboxes live. Many small businesses have email bundled with their old
      web hosting. **Never tell a customer to cancel old hosting before this is known**, and never
      before day 14.
- [ ] Lower the time-to-live on the web records 24–48 hours ahead, if the DNS host allows it.
- [ ] Send a test email to the customer's address and get a reply. That is the "before" proof
      (D-48).
- [ ] Check that no CAA record blocks the new host's certificate authority.

On the day — change **only** the web records:

- [ ] Touch: the address records (A, AAAA or CNAME) for the bare domain and for `www`.
- [ ] **Do not touch:** MX; TXT records for SPF and for verifications; DKIM records
      (`…._domainkey`); `_dmarc`; `autodiscover`; `mail`, `webmail`, `ftp`; SRV records; NS
      records.
- [ ] Route 1 only, and only with the customer's written request on file: compare the new zone
      with the snapshot, line by line, before switching the name servers. Two people look at it.
- [ ] Run `tools/dns-snapshot <domain> --diff`. The only differences allowed are the web records.
- [ ] Send and receive a test email again (D-48).

Roll back: put the web records (or the name servers) back to the snapshot values. The old site
must still exist for this to work, which is the second reason old hosting is not cancelled before
day 14.

### Launch checklist (technical)

- [ ] The customer's written approval of the design is on file and the first invoice is paid
      (D-09, D-17; step 5 of the order confirmation, S12). The Sales lead confirms it in the pull
      request.
- [ ] First launch only: the insurance is in force (D-46).
- [ ] Config is complete: `status: 'live'`, opening hours and prices confirmed by the customer in
      writing, no placeholders, no `[[KOLLA: …]]` markers (section 8). CI refuses a live build
      otherwise.
- [ ] The identity footer shows the customer's name, address and e-mail address and, where the
      firm has them, its organisation number, VAT number and licensing authority (R13 Q11;
      section 6).
- [ ] The page sets no cookie and loads nothing from a third party before a click (R13 Q12;
      section 6).
- [ ] Custom domain attached; one main address chosen (bare domain or `www`) and the other
      redirects to it.
- [ ] Certificate issued; every page loads over HTTPS; `http://` redirects.
- [ ] Redirects from the old site's addresses are in `redirects.txt` and tested: every address in
      the old sitemap and the old menu, plus anything printed on signs, cards and vehicles. Files
      people link to (a PDF menu) are kept or redirected.
- [ ] Contact form: a real test message arrives at the customer. Ask them to mark it "not spam".
- [ ] Search Console: the site is verified with the file method, which needs no DNS change, and
      the sitemap is submitted — in WSM's shared Google account, with the customer added on
      request. Proposed (new) T-15.
- [ ] Google Business Profile: the website link points to the new address; name, address and
      phone match the site exactly (D-14). The profile stays the customer's; WSM is a manager.
- [ ] Uptime monitor added (below). Analytics switched on only if agreed (section 6).
- [ ] Lighthouse run against the live address; result saved.
- [ ] The private link is removed with `pnpm demo:delete`.
- [ ] Time log row, CRM stage "Live", handover message S14.
- [ ] Day 2 and day 7: certificate valid, email still working, Search Console shows no errors,
      time-to-live restored.

### Uptime monitoring (M4)

- A scheduled job requests every live site's home page every 5–10 minutes and checks for status
  200 and for the business name in the page. Two failures in a row send an alert to both founders.
- The same job warns 14 days before a certificate expires and, monthly, 60 days before a domain's
  expiry date where that date can be read.
- Start with WSM's own scheduled check; add an external monitoring service when there are more
  than about 20 live sites. Free tiers and prices are (unverified) and belong in R04.

### Pausing and closing (D-10, D-40)

- **`paused`**, 30 days after the due date and only on the Sales lead's instruction, after the
  written warning has been sent: the site builds to a single neutral page with the business name
  and _"Sidan är tillfälligt otillgänglig."_ (_The site is temporarily unavailable._). It says
  nothing about why. No statute governs suspending a service between businesses, so these steps
  must stand in the customer terms before the first site is paused (R13 Q10). What else the page
  may show, and the right HTTP status for it, are open (section 13).
- **`closed`**, after 60 days, after a cancellation, or when a new customer changes their mind
  inside the 14 days (D-40): the deployment is removed and the custom domain detached. **The web
  records must be removed or repointed at the same time.** A record that still points at a deleted
  deployment can be claimed by someone else. Under route 2 the customer gets a short written
  instruction naming the two records to delete.
- The domain and the customer's email are never touched (D-10, D-11).

---

## 6. Identity footer, cookies, forms, analytics, images, fonts, budgets, languages

### Identity footer and privacy page — Proposed (new) T-19

- **One component, `IdentityFooter`, in every kit and on WSM's own site** (R10 section 9).
  *E-handelslagen* (2002:562) 8 § requires a business website to state the firm's name, address
  and e-mail address and, where the firm has them, its organisation number, VAT registration number
  and competent licensing authority (R13 Q11). Regulated professions must state more; what, and for
  which of WSM's customers, is not checked (unverified).
- The component reads `business.legal`, `business.address` and `business.email`. A `live` build
  fails if name, address or e-mail is missing. The organisation number and the VAT number are
  filled in, or set to "none" on purpose with the customer's written answer on file.
- The check that blocks anything shaped like a personal identity number (below) allows exactly one
  place: `legal.orgNumber` of a customer that is a sole trader and has agreed in writing to show it.
- Each kit also includes a privacy page filled from the config (see "Forms").

### No non-essential cookies; embeds load on a click — Proposed (new) T-20

- The rule: nothing may be stored on or read from a visitor's device without consent, unless it is
  strictly necessary for a service the visitor has asked for. Analytics cookies need consent
  (LEK 9 kap. 28 §; R13 Q12).
- So every site ships with no non-essential cookie, and then no consent banner is needed.
- An embed that sets cookies needs consent before it loads. That is R13's reading of the rule; no
  PTS statement on maps or video was found (unverified). Maps, video and booking widgets are
  therefore wrapped in `ClickToLoad`: a static picture and a button, and nothing is fetched from the
  third party until the visitor clicks (R10 section 9; section 7).
- A CI test opens every page in a browser and fails the build if a cookie has been set or a
  request has gone to another domain before any click.

### Forms — Proposed (new) T-9

| Part | Design |
|---|---|
| Endpoint | One Worker for all sites (`apps/forms`). The form is plain HTML and posts to it; no JavaScript is required. On success the visitor lands on the site's own thank-you page |
| Recipient | Looked up on the server from the site's slug. It is never taken from the request, so the function cannot be used to send mail to anyone else |
| Private addresses | If the recipient is an address the business does not publish, it is stored with the Worker's secrets, not in git |
| Email provider | A transactional email service called from the Worker. Shortlist criteria: processing in the EU, a data-processing agreement, an API, a free or cheap tier for a few thousand messages a month. Candidates and their prices: to be researched (R04) |
| Message | Plain text. From a WSM sending address with the business name as display name; reply-to is the visitor. SPF, DKIM and DMARC set up for the sending domain |
| Storage | None. The message is forwarded and not kept. Logs hold time, site and outcome, never the content |
| Spam protection | In this order: a hidden field that only robots fill in; a minimum time between page load and submit; limits on length and on links; rate limits per sender and per site; a daily cap per site. A challenge service such as Cloudflare Turnstile is added only if spam gets through, loaded when the visitor starts typing (price, and whether it stores anything on the device, are unverified) |
| Failure | The visitor sees _"Det gick inte att skicka meddelandet. Ring oss på [telefonnummer] eller mejla [e-postadress]."_ The monitor sends a test message through WSM's own form every day |
| Proposals | Disabled (section 4) |

_Thank-you page: "Tack för ditt meddelande! Vi hör av oss så snart vi kan." (Thank you for your
message! We'll get back to you as soon as we can.) Under the form: "Vi använder dina uppgifter bara
för att svara på ditt meddelande." (We use your details only to reply to your message.) Failure
text: "The message could not be sent. Call us on … or email …"_

A form sends a visitor's name, contact details and message to the business, so WSM handles
personal data on the customer's behalf. GDPR Art. 28 then requires a written data-processing
agreement between WSM and the customer: instructions, security, sub-processors and transfers
outside the EU/EEA. One standard agreement is attached to the customer terms and lists the hosting
provider as sub-processor (R10 section 9, MEDIUM; no IMY guidance for web agencies was found). The
email service that forwards the messages belongs on the same list (our reading). What the privacy
page on the customer's site must say is (unverified) and is owned by the
[customer terms outline](../company/customer-terms-outline.md) and the
[compliance checklist](../company/compliance-checklist.md).

### Analytics without cookies — Proposed (new) T-10

- **Default at launch: none.** A site works without it.
- **Option:** a cookieless page-view counter, such as Cloudflare's own web analytics, once it is
  confirmed for that product that it stores and reads nothing on the visitor's device (unverified
  per product). If it does neither, the consent rule above should not apply; no authority statement
  on cookieless counting was found (unverified; R13 "Still unchecked").
- **Never:** advertising pixels, tag managers, session recording, or anything that needs a cookie
  banner.
- Later (Phase 3): a short monthly email to each customer with visits and clicks on the call and
  booking buttons would be a cheap reason to stay, which matters with no binding period (D-08).
  Whether the chosen tool can count button clicks is open.

### Images — Proposed (new) T-12

- Astro's image pipeline produces modern formats and several widths at build time. Every image
  has a width and height, so the page does not jump while loading.
- The first image on a page loads eagerly; everything else loads lazily.
- **Alt text is mandatory** in the config. Decorative images are marked as decorative on purpose.
- **Location data is stripped.** Phone photos often carry GPS coordinates. A CI test checks that
  built images carry none.
- **Git holds web-ready masters only:** at most 2,400 pixels on the long side and about 600 KB
  each, at most 8 MB per site. Originals stay on the shared drive in the customer's folder.
  Two hundred sites at 8 MB is 1.6 GB of pictures, so this is reviewed at 50 sites (section 13).
- Kit pictures are WSM's own photos or pictures with a licence that allows commercial use,
  recorded in a `LICENCES.md` in each kit (licence terms unverified per source). A photograph is
  protected even when it is not an original work, and a picture of an identifiable person used in
  advertising also needs that person's consent (R13 Q15). In a proposal kit pictures are labelled
  _"Exempelbild"_.

### Fonts

- Self-hosted. No font is loaded from a third party, so no visitor's address is sent elsewhere and
  no extra connection slows the first view.
- Four or five ready pairs ("font presets") in `packages/ui`, from fonts whose licences allow
  self-hosting and commercial use (unverified per font — record each licence). Each subset must
  contain å, ä, ö and é.
- At most two families and four files per site, 120 KB in total.

### Performance and accessibility budgets, enforced in CI — Proposed (new) T-11

| Budget | Limit | Checked by |
|---|---|---|
| Lighthouse, mobile settings: performance, accessibility, best practices, SEO | 90 or more in each, on the home page and one inner page | Lighthouse CI |
| Largest contentful paint (mobile test) | 2.5 seconds or less | Lighthouse CI |
| Layout shift | 0.1 or less | Lighthouse CI |
| Page weight, first view of the home page | 500 KB or less | Build report |
| JavaScript shipped | 0 KB by default; 30 KB at most, and only for a named component | Build report |
| Automated accessibility rules | No serious or critical violation | axe-core through Playwright |
| HTML | Valid; one `h1`; headings in order; `lang` set | HTML validator |
| Links | No broken internal link; external links answer | Link checker, weekly for external links |
| Cookies and third parties | No cookie set and no request to another domain before a click (T-20) | Playwright |
| WSM's own rules | Indexing rule; ribbon or banner; no `demo` in git; no `[[KOLLA]]` marker or placeholder in a live build; identity footer complete (T-19); no location data in images | Rule tests |
| Secrets and personal data | No tokens; nothing shaped like a personal identity number outside the one allowed field; no spreadsheet or CSV outside allowed paths | Secret scanner plus pattern test, before commit and in CI |

The figures for paint time and layout shift are the limits Google publishes as "good"
(unverified). A change that breaks a budget is not merged. The working accessibility target is
WCAG 2.1 level AA. Automated checks find only part of what matters, so each **kit** (not each
site) also gets a ten-minute manual check when it changes: keyboard only, a screen reader on the
home page, 200 % zoom.

Accessibility is a quality target, not a legal sales argument. The accessibility law (2023:254), in
force since 28 June 2025, covers e-commerce and a few other consumer services, and services from
micro-enterprises (fewer than ten employees and at most EUR 2 million in turnover or balance-sheet
total) are exempt (R13 Q13). That is nearly every WSM customer (D-02). WSM never tells a small
business that the law forces it to buy a new site.

Security headers are set for every site from one file: HTTPS only, a content-security policy
without inline scripts, no framing by other sites, a strict referrer policy.

### Languages

- Swedish is the default and lives at the root. English, when a site has it, lives under `/en/`.
- Interface strings are in `packages/ui/i18n/`; a site's own texts are in `content/sv/` and
  `content/en/`.
- With more than one language the layout adds the language attribute, alternate-language links
  and a switcher. With one language none of that is shown.
- Prices and dates are formatted the Swedish way ("1 195 kr", "9 december 2026").
- Customer sites are Swedish only unless the English version is bought (D-15); multilingual
  customer sites are not a day-one requirement. WSM's own site is Swedish and English from v1
  (D-38) and is where this code is proven first.

---

## 7. Integrations: link or embed, never build (D-37)

A third-party embed usually loads scripts and may set cookies, and one that sets cookies needs the
visitor's consent first (R13 Q12; section 6). The default is therefore always a **link**. An embed
is loaded only after the visitor clicks, so the page stays fast and needs no consent banner. The
defaults for reviews, maps and embeds in the table are Proposed (new) T-17.

| Need | Default | Allowed option | Never |
|---|---|---|---|
| Booking: salons, barbers, clinics | A button, _"Boka tid"_, to the business's page at Bokadirekt or at the system it already uses. R08 section F lists Timma, Voady, EasyCashier, Boka.se, BokaMera and Booko as alternatives in use | The provider's own widget, loaded on click, where the provider offers one (unverified per provider) | A calendar of our own; storing appointments |
| Table booking | A link to the restaurant's booking system | Widget on click | A reservation system |
| Food ordering | Buttons to Foodora, Wolt and the restaurant's own ordering page; the restaurant's own channel is listed first | — | A cart or an order flow |
| Menu or price list | Text from the config, readable by people, search engines and assistants (R09 section 5) | A PDF for download as well | A menu that exists only as an image or PDF |
| Map | A static map image served from the site itself, with the address as a link, _"Hitta hit"_. The map source's licence is recorded (unverified per source) | Interactive map on click | A third-party map that loads by itself |
| Google reviews | A link, _"Läs våra omdömen på Google"_ | Quotes the customer has permission to use, shown as plain text | Copied review texts without permission: they are written by the reviewers (R12 section 2.2). Star ratings in structured data (Google's rules on this are unverified) |
| Instagram, Facebook | Icon links; a gallery of pictures the customer has supplied | A single post, loaded on click | An automatic feed |
| Payment: Swish, Klarna, card | A link to a hosted checkout or payment link from the customer's own payment provider; a Swish number as plain text | — | Card fields, a checkout of our own, stored payment data |
| Gift cards, newsletters | A link to the customer's provider | — | Building either |
| Webshop | A separate quote, always on a hosted shop platform (D-17). R08 section A lists Shopify from 359 kr/month, Quickbutik from 199 kr/month and Abicart from 449 kr/month. The brochure site links to it. A webshop is an e-commerce service under the accessibility law; a customer with ten or more employees, or above the turnover limit, is not exempt (R13 Q13), so check before quoting one | — | Custom cart or checkout code |
| ROT and RUT prices (trades, cleaning) | A price block calculated from the config (section 3) | — | Promising a deduction the customer's buyer may not be entitled to |
| Google Business Profile | Set up or cleaned up at every delivery; linked to the site; same name, address and phone everywhere (D-14, R09 section 7) | — | A profile owned by WSM |

_Button texts: "Book an appointment"; "How to find us"; "Read our reviews on Google"._

When a customer asks for something outside this table, the answer is a link to a service that
already does it. If no such service exists, it is a separate quote or a polite no.

---

## 8. The AI workflow (D-34)

Claude Code does most of the typing. A founder checks everything, every time. Three flows.

### (a) A proposal from a lead record

The lead record stays in the CRM, outside git. What a Claude Code session sees is the **prospect
file**: public facts about the business (section 4). For a sole trader those facts are still
personal data (R13 Q3), so the file is covered by WSM's legitimate-interest assessment (D-42).
What the AI tool vendor does with session content, and whether the vendor must be named in WSM's
privacy notice, are (unverified) (R06, R07).

| Step | Who | Minutes |
|---|---|---|
| 1. Write the prospect file from the lead's row: public facts and their source, nothing else | Founder | 5 |
| 2. `pnpm mockup <slug>`; check the name, the facts, the colours and the banner in the image; link it from the lead's row; log the minutes | Founder and tool | 5 |
| **Level 1 total** | | **10** |
| 3. Level 2 (owners who replied or had a good call; before a reply only the best-scored tenth, D-20): Claude Code completes the file — Swedish texts from the facts only, section variants, a font preset — and runs the checks until they pass | Claude Code | 15–20 |
| 4. Fact check: a founder compares name, address, phone, opening hours and services with today's public listing and sets `factsCheckedOn` | Founder | 10 |
| 5. Human check (list below), on a real phone, from the local preview | Founder | 10 |
| 6. `pnpm demo:publish <slug>`; send the private link with the script that fits the lead's company form (D-25); log the minutes | Founder | 5 |
| **Level 2 total** | | **45 — at 60, stop and note why** |

Human check for a proposal:

- [ ] The business is not on the do-not-contact list (D-42).
- [ ] The business name is spelt exactly as the business writes it, and is shown as text.
- [ ] Address, phone and opening hours match today's public listing, and `source` says where they
      came from.
- [ ] Nothing is copied from them: no logo, photo, review or text. Example pictures are labelled.
- [ ] Prices are labelled as examples.
- [ ] Nothing is claimed that we do not know: no founding year, no awards, no staff names, no
      "bäst i Tyresö".
- [ ] The texts sound natural when read aloud in Swedish.
- [ ] The banner is on every page and its link works. The form and the booking and ordering
      buttons are inactive and say so.

`pnpm mockup` and `pnpm demo:publish` ask for the minutes spent and add a row to
`prospects/log.csv`. The Friday review reads the average per level against 10 and 45 minutes.

### (b) The full build from the intake answers

The outline follows R12 section 2.6.

| Working day | What happens | Who |
|---|---|---|
| 0 | Written yes to the offer (S11). The order confirmation (S12) goes out, once WSM has an organisation number. Plan B: the credit check is done first (D-45). `pnpm new-site`: status → `build`, pull request from `site/<slug>` to `main` opened as a draft; intake questions sent ([delivery SOP](../operations/delivery-sop.md)) | Sales lead |
| 1 | Answers, logo and pictures arrive by email. A founder puts what will be published into the config, `content/` and `images/`. The email itself stays in the mailbox | Founder |
| 1–2 | Claude Code replaces every placeholder, writes the final texts from the answers only, adds pages within the scope (one long page or up to about 5 pages, D-14), and marks anything it is unsure of with `[[KOLLA: …]]` | Claude Code |
| 2 | Human check. The preview link goes to the customer together with the `KOLLA` questions | Founder |
| 3–4 | Corrections. The customer approves the design in writing; the invoice goes out (D-09) | Both |
| 5 | Invoice paid; launch checklist (section 5); status → `live`; merge; CI deploys | Tech lead |

The five days are WSM's share of the work. The clock stops while WSM waits for material, approval
or payment — Proposed (new) T-18. A yes that arrives before WSM can invoice is built and approved
in the same way and then waits on the private link (section 5). The build starts at once even
though a new customer has 14 days to change their mind (D-40); a built site and a refunded start
fee is the accepted cost of that promise.

### (c) Change requests: message → branch → preview → merge → deploy

| Step | Detail | Target |
|---|---|---|
| 1. Message | The customer emails or texts. Whoever sees it first takes it | — |
| 2. Size | **Small:** text, opening hours, prices, a picture swap. **Medium:** a new section, new content for a page. **Outside the allowance:** more than the 60 minutes (D-13) or a new page (D-15) — quote first | 1 minute |
| 3. Branch | `change/<slug>/<date>-<what>`. Claude Code gets the customer's wording and makes the change | 2–5 minutes |
| 4. Preview | CI runs the checks and publishes a preview deployment; on the Pages free plan these are unlimited (R12 section 2.3). The preview carries noindex by WSM's own rule (section 3). How preview addresses are named and whether they can be locked is (unverified) | 2–3 minutes of waiting |
| 5. **Human check, every time** | The diff shows only what was asked for; the facts match the message exactly; the phone view is right | 2 minutes |
| 6. Customer check | For medium changes and anything visual: send the preview link and wait for an OK | — |
| 7. Merge | CI deploys; open the live page and look | 2 minutes |
| 8. Close | Reply to the customer; `pnpm log <slug> change <minutes> "<what>"` | 1 minute |

Reply when done:

> Hej [Förnamn]! Nu är öppettiderna ändrade på hemsidan. Titta gärna så att det ser rätt ut:
> [länk]. Hälsningar [Förnamn], WSM

_Hi [Name]! The opening hours on the website have been changed. Please have a look to see that it
is right: [link]. Regards, [Name], WSM_

When a request is larger than the allowance, with the price both excl. and incl. moms (D-49):

> Hej [Förnamn]! Det här är en större ändring än de 60 minuter som ingår per månad. Vi räknar med
> ungefär [antal] timmar, alltså [belopp] kr exklusive moms ([belopp] kr inklusive moms). Vill du
> att vi gör den?

_Hi [Name]! This is a bigger change than the 60 minutes included each month. We estimate about
[number] hours, so [amount] kr excluding moms ([amount] kr including moms). Would you like us to do
it?_

Internal target, not a published promise — Proposed (new) T-18: a small change received before
15:00 on a working day is live the same day.

### What belongs in CLAUDE.md

Prompts and conventions live in [CLAUDE.md](../../CLAUDE.md), so that every session starts from
the same rules. Longer task prompts ("complete this prospect file for a level 2 demo", "finish
this site from these intake answers", "make this change request") are files the Tech lead keeps
next to it and links from it. To add when code exists:

- The commands in section 3.
- **Facts come from the prospect file or the intake answers, never from the model.** Unknown facts
  are written as `[[KOLLA: what is missing]]`. A live build fails while one remains.
- **Copy rules for customer sites:** Swedish; "du" to the visitor; short sentences; sentence-case
  headings; no superlatives; no promises about search rankings; compound words written together.
- **Proposal rules (D-41):** public facts only, with their source; the name as text; example
  pictures and example prices, labelled; never fetch or copy a photo, logo, review or text from the
  prospect's own pages.
- **Structure rules:** one site per branch; changes to `packages/` and `kits/` go in their own
  pull request; no new dependency and no client-side JavaScript without the Tech lead's approval;
  tokens only in component CSS.
- **Never from a session:** sending anything to a business, publishing a proposal, registering a
  domain, changing DNS, deploying to a customer's domain, deleting data. These are human actions
  (CLAUDE.md rule 7).
- **Never into a session:** the lead list, the do-not-contact list, call notes, private phone
  numbers, intake emails pasted whole.

### Time log — Proposed (new) T-13

`sites/<slug>/timelog.csv`, one row per task: date, founder, type (`build`, `launch`, `change`),
minutes, a factual note ("opening hours"). Claude Code proposes the row at the end of a session;
the founder corrects the minutes. Minutes for proposals go to `prospects/log.csv`, outside git.
`pnpm time-report` gives, per month: minutes per site, sites over the 60 included minutes (D-13),
average minutes per level 1 and level 2, days from yes to live, and the averages that replace two
assumptions in the finance model — delivery hours per customer and support minutes per site. The
Friday review copies the totals into [progress.md](../../progress.md).

---

## 9. Security and data

### What lives where

| Data | Where | Never in |
|---|---|---|
| Code, kits, content of customers' sites | The GitHub repository | — |
| Prospect files, level 1 images, the minutes log | Shared storage outside git, next to the CRM (`prospects/`). A prospect file is the only thing about a prospect that may be given to a Claude Code session | Git, chat tools |
| Lead list with company form and source for every row, CRM, do-not-contact list, the legitimate-interest assessment, call notes | Shared storage outside git (D-26, D-42) | Git, chat tools, AI sessions |
| Call recordings | Nowhere. Calls are never recorded (D-24), so no recording or dialling tool is part of the stack | — |
| Built level 2 proposals and their open counts | The proposals host, until expiry or deletion (section 4) | Git |
| Intake emails, signed agreements, invoices | The mailbox and the bookkeeping system | Git |
| API tokens, signing keys, unpublished form recipients | Password manager; the CI secret store; the Workers' secret stores | Git, prompts, chat, screenshots |
| Original photographs | Shared storage, one folder per customer | Git |

The existing `.gitignore` already blocks `leads/`, `*.leads.csv` and `.env`. M0 adds `prospects/`
and common export types, plus a scanner for secrets and for personal identity numbers that runs
before every commit and again in CI.

### Accounts — Proposed (new) T-14

| Rule | Detail |
|---|---|
| The company owns every account | Created with an address on WSM's own domain, never a private mailbox, so that an account survives a founder leaving. Links to the [founder agreement outline](../company/founder-agreement-outline.md) |
| Both founders can get into everything | Each founder is a separate administrator on GitHub, Cloudflare, the registrar, the Google account, the email service and the monitor. Where a service allows only one login, it is in the shared vault |
| Two-factor authentication everywhere | Passkey or authenticator app, not SMS where there is a choice. Recovery codes printed, stored apart from the devices |
| One shared password manager | Holds the logins, the recovery codes and the **accounts register**: every account, its purpose, who administers it, how it is recovered. The register is not in git. Product and price: to be researched (R04) |
| Least-privilege tokens | The CI deploy token can upload sites and nothing else: no DNS, no billing, no account settings. The forms Worker has its own token for the email service only. The token used by `demo:publish` can write to the proposals store and nothing else. DNS is changed by a person, logged in, not by a token in CI |
| Rotation | Every six months, and the same day a device is lost or a founder's role changes |
| Devices | Disk encryption and a screen lock on both laptops and phones |
| The move to an aktiebolag | It is a new company with a new organisation number, not a conversion (D-29, D-47). The accounts register is the list of what must be moved, and WSM's own identity footer is one config value |

### The surface that can be attacked

- **Static sites have no database and no login**, so the common ways a small-business site gets
  taken over do not apply.
- **The two Workers are the only moving parts.** The forms Worker accepts posts only from known
  sites, takes the recipient from its own records, validates and limits everything, and stores
  nothing (section 6). The proposals Worker only reads: it serves files by code and counts
  requests (section 4).
- **Dependencies:** one lockfile; automated update proposals weekly; an audit step in CI.
- **No third-party scripts by default** (sections 6 and 7).
- **DNS left pointing at nothing** is cleaned up at close (section 5).

### Backups

- **Code and content:** the git history, in three places — GitHub, each founder's clone, and a
  weekly mirror to a second location outside GitHub.
- **Exports, monthly:** every DNS zone WSM manages; the accounts register; the CRM (encrypted,
  outside git).
- **Restore test, quarterly:** rebuild one site from a fresh clone and deploy it to a preview.

### Hand-over (D-11, D-12, D-47, plan C)

`pnpm export-site <slug>` produces a package the customer can host anywhere. Proposed (new) T-16:
the package contains the finished static files, the site's own source (config, texts, pictures) and
the shared components in the version used.

Copyright stays with WSM unless it is transferred in writing, and only what the agreement names is
transferred (R10 section 8). So the package goes out together with the written transfer in D-47:
the customer-specific design and code are transferred, with the right to change them and pass them
on, and the customer gets a permanent licence to WSM's shared building blocks, which WSM keeps.
Whether the customer gets this package or the repository itself is open (Q-31); the
[customer terms outline](../company/customer-terms-outline.md) settles the wording.

---

## 10. Cost per site per month

**Every figure here is (unverified) until R04 is done.** It is a model with stated assumptions,
not a quote.

Assumptions:

- 1 USD = 11 kr (assumption for the arithmetic only).
- WSM pays the yearly fee for each customer's .se domain, as the finance model assumes: 150 kr a
  year excl. moms (unverified).
- Static hosting is free on Cloudflare; a paid plan of 5 USD a month is needed once the account
  holds more deployments than the free plan allows, or once the 500 builds a month of the free plan
  (R12 section 2.3) are not enough (unverified).
- GitHub is free for a private repository with enough CI minutes for 50 sites; at 200 sites a paid
  plan of about 4 USD per founder per month may be needed (unverified).
- Each site's form sends about 10 messages a month. The email service is free at 100–500 messages
  a month and costs about 20 USD a month at 2,000 (unverified).
- Monitoring is WSM's own scheduled check at 10 sites; an external service at about 10 USD a month
  from 50 sites and about 30 USD a month at 200 (unverified).
- Cookieless analytics, change previews and the proposals host cost nothing extra (unverified,
  except that preview deployments are unlimited on the Pages free plan, R12 section 2.3).

| kr per month | 10 sites | 50 sites | 200 sites |
|---|---|---|---|
| Domains (150 kr a year each) | 125 | 625 | 2,500 |
| Hosting | 0 | 0 | 0–55 |
| Form email | 0 | 0 | 0–220 |
| Monitoring | 0 | 0–110 | 110–330 |
| GitHub | 0 | 0 | 0–90 |
| **Total** | **125** | **625–735** | **2,610–3,195** |
| **Per site** | **12.50** | **12.50–14.70** | **13–16** |
| Per site without the domain | 0 | 0–2.20 | 0.55–3.50 |

Reading it:

- The domain fee is nearly the whole cost. Everything else is a few kronor per site.
- The finance model uses 40 kr per live site per month, which also covers invoicing fees. R02
  section 3.1 budgets about 4 units (close to USD) per site per month for hosting, domain and
  tools. Both leave room.
- Not per site, and inside the finance model's 3,000 kr a month of fixed costs (unverified): the
  AI coding tool subscriptions, WSM's own domain and mailboxes, the password manager. R12 section
  2.3 gives 20, 100 and 200 USD a month for the Claude plans that include Claude Code (MEDIUM,
  third-party guides, not fact-checked): at 130 approaches a month a 100 USD plan is under 1 USD
  per approach.
- Cost is not the constraint. Founder minutes are (section 1).

---

## 11. Alternatives considered

| Alternative | Why not |
|---|---|
| **WordPress** | D-34 rules it out. It also brings what D-36 removes: logins, plugins and security updates on every site. R02 section 3.5 cites vendor estimates of 15–50 care-plan clients per person on WordPress, or 100–200 with automation (low confidence), against a few hundred simple static sites for two people |
| **Webflow, Framer** | A fee per site: R01 lists Webflow site plans at 15 and 25 USD a month and Framer at 10 and 30 USD a month (annual billing). At the exchange rate assumed in section 10 that is roughly 110–330 kr of a 595 kr monthly fee. The work happens in a visual editor, not in code that Claude Code can write and CI can test, and what a customer can take away on leaving is limited (unverified) |
| **White-label builders (Duda and similar)** | R01 reports about 17–19 USD per extra site per month for Duda (low confidence). Same objections as above, plus dependence on one vendor's price list |
| **Wix, Squarespace for the customer** | D-34. The customer would also hold a second subscription and WSM would be working inside someone else's editor |
| **Next.js on Vercel** | More machinery than a brochure site needs: a JavaScript runtime on every page unless carefully avoided. Vercel's free tier is understood to exclude commercial use, and the paid tier is priced per team member (both unverified) |
| **One multi-tenant application** (one running app that serves every customer from a database) | One fault or one bad deployment reaches every customer at once. It needs the database and admin that D-36 avoids. A customer who leaves cannot be handed a standalone site (D-12). The shared packages already give most of the reuse without the shared risk |
| **One repository per customer** | A fix to a shared section would have to be made 200 times. Sites would drift apart within months |
| **A headless CMS on top of Astro** | Solves a problem D-36 says WSM does not have. Reconsider only if customers start asking to edit for themselves and are willing to pay for it |
| **One deployment and one hostname per proposal** (draft 1 of this document) | A prospect's name in a public hostname; one certificate per proposal; the proposal in git on a branch. A random path on one host, fed from files outside git, is what R12 section 2.4 describes and is easier to delete |

---

## 12. Build order

Dates follow [plan.md](../../plan.md). Where the plan gives no date, the date is Proposed (new) T-18.

| Milestone | By | Deliverables | Done when |
|---|---|---|---|
| **M0** Skeleton and WSM one-page site | Skeleton 15 December 2026; site live 22 December 2026, before the pilot batch: 30 phone calls by 23 December | Workspace with `apps/web`, `packages/ui`, `packages/site-kit`; tokens and base styles; BaseLayout with the indexing rule, the proposal banner and the identity footer; CI that builds; ignore rules and the secret scan; WSM's domain, mailboxes and sender authentication; the one-page site from the [showcase spec](showcase-site-spec.md), including the page "Har du fått ett förslag från oss?" | The one-pager is live on WSM's domain, scores 90 or more on mobile Lighthouse, and both founders can deploy a change through a pull request |
| **M1** First starter kit and the proposal pipeline | Kit, prospect schema and `pnpm mockup` 22 December 2026 (plan.md); private-link host 3 January 2027 (Proposed) | The first kit, chosen from what the lead list contains most of; the schema with the example prospect file and the D-41 rules in it; `pnpm mockup`; local `demo:expire`. Then `apps/proposals`, `demo:publish`, `demo:extend`, `demo:delete`, `demo:opens`, the "expired" page | A founder goes from a lead's row to a level 1 image in 10 minutes and from the same file to a private link in 45, three times in a row, timed. An expired code shows the "expired" page |
| **M2** Kits two and three, forms, quality gates | 10 January 2027, ready for full-pace outreach on Monday 11 January | The other two kits (D-39); `apps/forms` with spam protection and a delivery test; all budgets in section 6 enforced in CI, the cookie test included; English routing proven on WSM's own site (v1 of the showcase site) | All three kits pass every gate; a form message from a preview site reaches a test mailbox; a `demo` in git or a live site with a placeholder makes CI fail |
| **M3** First customer live | With the first customer; the plan's date is 7 February 2027. Not before WSM has F-skatt and a moms number (mid-January to mid-February 2027) and the insurance (D-46) | `new-site`; `dns-snapshot`; the launch checklist run for real; redirects; Search Console; the privacy page in each kit; `export-site`; the `paused` page | The first site is live within 5 working days of the written yes, not counting any wait for WSM's own registration; email was tested before and after; the launch took under 2 hours of Tech lead time |
| **M4** Change-request flow and monitoring | 7 March 2027 | Per-change previews; `pnpm log` and `time-report`; uptime, certificate and domain-expiry checks; staged roll-out of shared changes with screenshot comparison; weekly rebuild of every site; restore test done once | Ten real change requests handled with a median under 10 minutes; an outage on a test site alerts both founders within 15 minutes; the monthly time report exists |

Until the private-link host exists no level 2 link is sent. A pilot owner who wants to see more
gets further screenshots of the same draft and is followed up in the first working week of January
(plan.md, Phase 1).

What the Tech lead brings to the checkpoint on Friday 9 April 2027 (D-06): average minutes per
level 1 and level 2, the share of level 2 links opened, days from yes to live, and support minutes
per site.

Later, when there is a reason: `site-audit` for lead qualification (R09); a helper that looks up
each lead's company form in the free Bolagsverket and SCB company data and writes it to the lead
list outside git (D-42; the terms of those interfaces are not fact-checked, R11 section 3); the
monthly report email to customers; a hosted-shop playbook for the first webshop quote (D-17).

---

## 13. Open technical questions

| # | Question | Decides | Where the answer comes from |
|---|---|---|---|
| 1 | Pages or Workers static assets; limits on deployments per account; whether uploads from CI count against the 500 builds; cost of the paid plan | Sections 2 and 10 | Cloudflare's documentation and pricing page; R04 |
| 2 | Which storage, request log and scheduled run does the proposals function use, within which free limits, and how long is request data kept? | Section 4 | Cloudflare's documentation; a test in M1 |
| 3 | Which registrar for .se domains; how its account handles domains with other holders; yearly fee; who pays it; where a new domain's DNS is hosted | Sections 5 and 10 | Registrars' own pages; Internetstiftelsen; the founders |
| 4 | How is a customer's bare domain pointed at the site when DNS stays elsewhere? Under D-48 this is the normal case | Route 2 in section 5 | Cloudflare's documentation; a test with a spare domain |
| 5 | Which email service for forms: EU processing, agreement, price | Section 6 | Vendors' pricing pages; R04 |
| 6 | Does counting opens or page views on the server, without cookies, need consent or a GDPR basis of its own? Does a spam challenge store anything on the device? | Sections 4 and 6 | PTS, IMY; R06. The cookie rule itself is checked (R13 Q12); these applications are not |
| 7 | How does a sole trader show the organisation number and VAT number that 8 § asks for, when the organisation number is a personal identity number? What more must regulated professions show? | The identity footer in every kit | Konsumentverket; the compliance checklist. The list of details itself is checked (R13 Q11) |
| 8 | Which sub-processors are listed in the data-processing agreement? Is hosting with a US company acceptable for every customer type, such as clinics? | Sections 6 and 9 | IMY; a lawyer; the customer terms outline. That an agreement is needed is in R10 section 9 |
| 9 | Does deleting the link, the data file and the image satisfy a request for removal, and what does the host keep? | Section 4 | IMY; R06 |
| 10 | What may be shown from Google reviews, and how? | Section 7 | Google's own terms; R06 |
| 11 | Is the hand-over the export package or the repository itself (Q-31)? | Section 9 | The founders; the customer terms outline; a lawyer |
| 12 | What does the `paused` page show, and with which HTTP status? | Section 5 | The customer terms outline; a test |
| 13 | Where do picture masters live when the repository passes about 1 GB? | Section 6 | Decide at 50 sites |
| 14 | What does the AI tool vendor do with session content, which plan gives the terms WSM needs, and must the vendor be named in the privacy notice? | Section 8 | The vendor's terms; R06, R07 |
| 15 | Which monitoring service, and when | Section 5 | R04 |
| 16 | Can the chosen analytics count clicks on the call and booking buttons? | The monthly report idea | R04 |
| 17 | Do concept-site hostnames two levels deep get certificates automatically? | The concept sites | Cloudflare's documentation; a test in M2 |
| 18 | Do mail and message apps fetch a private link when it is sent, and how often? | What counts as an open (section 4) | A test in M1 |

---

## 14. New proposals in this document

None of these is in the decision log yet. Each stands as the working default until a founder
confirms or changes it. T-5 and T-6 are how this document carries out D-41, and T-8 how it carries
out D-48.

| # | Proposal | Section |
|---|---|---|
| T-1 | Plain CSS with design tokens and scoped styles; no Tailwind | 2 |
| T-2 | A kit is a small Astro project; a prospect is one data file and a site is a config, texts and pictures; one independent static deployment per customer site; data validated by a schema | 2, 3 |
| T-3 | Site statuses `concept`, `demo`, `build`, `live`, `paused`, `closed`; only `live` in a production build may be indexed | 3 |
| T-4 | Changed in v2: nothing about a prospect is in git. Prospect files and images live outside git; a site folder is created on a written yes; link, file and image are deleted at expiry, on a "no" or on request | 4 |
| T-5 | Changed in v2: private links are random paths on one host, `utkast.<wsm-domain>/<kod>/`, served by a small Worker; banner, noindex, inactive form and buttons and the 21-day expiry are enforced by the layout, the tool and the host | 4 |
| T-6 | Changed in v2: one data file per prospect is the only data format; the level 1 image is a phone-width screenshot of the draft it renders, made locally and never committed or deployed; the file must name its source | 3, 4 |
| T-7 | Cloudflare product chosen on day one of M0 from Cloudflare's current guidance; deploys through one wrapper script; production only from `main` through CI | 2 |
| T-8 | Changed in v2: DNS stays where it is and only the web records change (D-48); name servers move only on the customer's written request; a never-touch list for email records; a DNS snapshot before and a comparison after every launch; old hosting not cancelled before day 14 | 5 |
| T-9 | One shared forms function; nothing stored; recipient decided on the server; simple spam checks first, a challenge service only if needed | 6 |
| T-10 | No analytics by default; cookieless analytics only once the product is confirmed to store and read nothing on the device; never advertising pixels | 6 |
| T-11 | Budgets: Lighthouse 90 or more on mobile in all four categories, plus limits for weight, JavaScript, paint time and layout shift; WCAG 2.1 AA as the working target, never as a legal sales argument | 6 |
| T-12 | Web-ready picture masters in git, at most 8 MB per site; originals outside git; location data stripped; alt text mandatory | 6 |
| T-13 | A time log file per site, a minutes log for proposals outside git, and a monthly report against the 60 included minutes and the 10 and 45 minute targets | 8 |
| T-14 | Company-owned accounts on WSM's domain; both founders administrators; one shared password manager with an accounts register; two-factor everywhere; scoped tokens; rotation every six months | 9 |
| T-15 | Search Console in WSM's shared Google account, verified by file; the Google Business Profile stays the customer's | 5 |
| T-16 | Hand-over package: finished files, the site's own source, and the shared components in the version used, handed over together with the written transfer and licence in D-47 | 9 |
| T-17 | Reviews are link-only by default; maps are a static image with a link; every embed loads on click | 7 |
| T-18 | Dates and service targets: private-link host by 3 January 2027; the 5 working days exclude waiting for the customer; small changes received before 15:00 go live the same working day (internal target) | 8, 12 |
| T-19 | New in v2: one identity footer component with the details in *e-handelslagen* 8 § in every kit and on WSM's own site; a live build fails without them | 6 |
| T-20 | New in v2: a CI test that fails the build if a page sets a cookie or contacts another domain before a click; every embed sits behind `ClickToLoad` | 6 |
| T-21 | New in v2: opens of private links are counted on the server, without cookies; the log holds the code and the time only and is deleted with the proposal | 4 |
