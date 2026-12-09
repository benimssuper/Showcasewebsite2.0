# Technical architecture

_Status: Draft v1, 9 December 2026. Items marked (unverified) are on the verification backlog._

## Purpose

How WSM builds, previews, launches and maintains websites, written for the Tech lead and for the
Claude Code sessions that implement it. It turns D-34 to D-39 in the [decision log](../decisions.md)
into a stack, a repository layout, working flows and a build order (M0 to M4). Legal points defer to
the [compliance checklist](../company/compliance-checklist.md). This is preparation material, not legal or tax advice.

**How to read the labels**

- D-xx points to a row in the decision log. D-35 to D-37 and D-39 are themselves *Proposed*.
- Where this document makes a choice the decision log does not make, it is marked
  **Proposed (new)** with a T-number and collected in
  [section 14](#14-new-proposals-in-this-document).
- Research is cited as (R02 section 3), (R08 section F). The tech-stack research (R04) is not
  finished, so **every platform price, limit and term below is (unverified)** and is checked on the
  vendor's own pricing and documentation pages before anyone relies on it.
- Two Swedish reports, R10 and R11, appeared in `docs/research/` while this draft was being
  written. They are not used as sources here. When they have been fact-checked, compare R10
  section 9 with sections 6 and 9 of this document.

---

## 1. Goals and constraints

| # | Goal | Target | What it demands of the architecture | Source |
|---|---|---|---|---|
| G1 | Cost per site near zero | Under 20 kr per live site per month in platform cost, domain fee included | Static files on free or flat-rate hosting; no licence per site; no database | D-35, R02 section 3 |
| G2 | A personalised design inside 40 minutes of total effort per approach | Level 1 mock-up in 15 minutes; level 2 live demo in 60 minutes, hard stop, for about one approach in ten | Starter kits; everything that differs between businesses is data in one file; one command from brief to image or preview | D-20, D-39, [finance model](../business/finance-model.md), [playbook section 3](../sales/outbound-playbook.md#3-the-demo-ladder-d-20) |
| G3 | Written yes to live in 5 working days | WSM's own work fits in the 10 delivery hours of the finance model | The level 2 demo is the first version of the real site; nothing is rebuilt; launch is a checklist | [plan](../../plan.md) M3 |
| G4 | Changes handled in minutes | A simple change takes at most 10 minutes of founder time from message to live; the average stays at or under 20 minutes per site per month | Content in typed files; a preview for every change; deploy on merge | D-13, R02 section 3.5 |
| G5 | Two people maintain 50–200 sites | One upgrade path; no site drifts away from the shared code | Shared packages used at their latest version by every site; CI builds every site; monitoring | R02 section 3.5 |
| G6 | No customer CMS | — | No admin panel, no logins, no plugin updates, no database | D-36 |
| G7 | Link or embed, never build | — | Booking, ordering and payment are URLs in the site's config | D-37 |
| G8 | Honest by construction | A demo cannot be indexed or mistaken for a published site; nothing invented goes live | Rules live in the shared layout and in CI, not in people's memory | [CLAUDE.md](../../CLAUDE.md) rule 6 |
| G9 | The customer can leave | The domain is theirs; the site can be handed over as files | Each site is an independent static output; an export tool | D-11, D-12 |

Why G4 matters most: at 200 live sites, 20 minutes per site per month is 67 hours a month, almost
half of one founder's 140 productive hours (finance model assumption). At 40 minutes it is 133
hours. R02 section 3.5 reaches the same conclusion: support time per site, not hosting cost,
decides how many customers two people can carry.

---

## 2. Recommended stack (Proposed, D-35)

| Layer | Choice | Why | Status |
|---|---|---|---|
| Site generator | **Astro**, static output only | Plain HTML and CSS out, no client-side JavaScript unless a component asks for it; components; built-in image optimisation and language routing | D-35 Proposed. Pin the exact version in the lockfile; which major version is current is (unverified) |
| Language | **TypeScript**, strict mode | A site's config is typed, so a missing phone number or a misspelt field is a build error that Claude Code can read and fix | Proposed (planned in CLAUDE.md) |
| Config validation | A **Zod schema** in `packages/site-kit` | The build fails when a business fact is missing or malformed | Proposed (new) T-2 |
| Styling | **Plain CSS with design tokens** (CSS custom properties) and Astro's scoped styles | See "Plain CSS or Tailwind" below | Proposed (new) T-1 |
| Hosting | **Cloudflare**: Pages or Workers static assets | Static files from a global network at no cost per site (R02 section 3.1 assumes the free tier); custom domains with certificates | D-35 Proposed. See "Which Cloudflare product" below (unverified) |
| Serverless | **One Cloudflare Worker** for all contact forms (`apps/forms`) | One small function to secure and monitor instead of one per site | Proposed (new) T-9 |
| Repository | **One private GitHub repository** in a GitHub organisation that both founders administer | Shared building blocks plus one folder per customer (D-35) | Proposed |
| Package manager | **pnpm workspaces** | One lockfile and one install for apps, packages and kits | Proposed (planned in CLAUDE.md) |
| CI and deploy | **GitHub Actions** builds and uploads finished files to Cloudflare | Builds do not depend on the host's build quota; the quality gates run before anything is deployed | Proposed (new) T-7 |
| Quality gates | Lighthouse CI, axe-core through Playwright, an HTML validator, a link checker, WSM's own rule tests | Section 6 | Proposed (new) T-11 |

Astro's company was reported in January 2026 to be joining Cloudflare (unverified). If that holds,
it lowers the risk that the generator and the host drift apart; it changes nothing in this plan.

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
- A site's `theme` block in `site.config.ts` is turned into token values by `packages/site-kit`.
  The build fails if text on the brand colour has a contrast ratio under 4.5 to 1, so a colour
  picked in a hurry cannot ship unreadable.
- Revisit trigger: if site-specific styling takes more than 30 minutes on three sites in a row,
  re-open this choice.

### Which Cloudflare product — Proposed (new) T-7

Cloudflare serves static sites through two products: **Pages**, and **Workers with static assets**.
Cloudflare's documentation has pointed new projects towards Workers since 2025, while Pages
continues to work (unverified). The limits that matter differ between them and between the free and
paid plans (unverified):

| What to check on Cloudflare's own pages before M0 | Why it matters here |
|---|---|
| Requests to static files are free and unmetered on the plan used | G1. R02 section 3.1 reports this for Pages from third-party summaries |
| How many projects (Pages) or Workers one account may hold: figures of about 100 on the free plan and 500 on the paid plan are from memory (unverified) | One deployment per site means 200 customers plus live demos need more than 200 |
| Price of the paid plan: about 5 USD a month, from memory (unverified) | Section 10 |
| Whether an upload of ready-built files from CI counts against a monthly build quota (R02 section 3.1 mentions 500 builds a month on Pages) | At 200 sites a shared-component change triggers 200 deployments |
| Whether a `_headers` file and a `_redirects` file work on the product chosen, and how many redirect rules are allowed (unverified) | Sections 4 and 5 |
| How a custom domain is attached when its DNS is not hosted at Cloudflare, for the bare domain and for `www` (unverified) | Section 5 |
| Whether a hostname two levels deep, such as `x.demo.<wsm-domain>`, gets a certificate automatically (unverified) | Section 4 |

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
│   └── forms/               the one serverless function: contact and quote forms for all sites
├── packages/
│   ├── ui/                  shared visual building blocks (Astro components and CSS)
│   │   ├── sections/        Hero, Services, PriceList, Menu, Gallery, Reviews, Booking, Map,
│   │   │                    Contact, Footer
│   │   ├── primitives/      Button, CallButton, Picture, OpeningHours, Ribbon, LanguageSwitch
│   │   ├── layouts/         BaseLayout: head, indexing rule, ribbon, legal footer
│   │   ├── styles/          tokens.css, base.css, font presets
│   │   └── i18n/            sv.ts, en.ts – interface strings ("Boka tid", "Öppettider")
│   └── site-kit/            data and rules, no visual code
│       ├── schema.ts        the typed schema for site.config.ts and defineSite()
│       ├── theme.ts         config → token values, contrast check
│       ├── seo.ts           titles, descriptions, canonical, hreflang, sitemap rules
│       ├── structured-data.ts   LocalBusiness data from the config
│       └── loader.ts        gives a kit access to the site selected for this build
├── kits/
│   ├── salon/               Astro project: pages and section order for salons, barbers, beauty
│   ├── restaurant/          restaurants and cafés: menu, ordering links, table-booking link
│   └── trades/              trades and local services: services, area served, ROT/RUT, quote form
├── sites/
│   └── <slug>/              one folder per prospect or customer
│       ├── site.config.ts   every fact about the business and every choice about the site
│       ├── content/         longer texts as Markdown: sv/*.md, and en/*.md if bought
│       ├── images/          web-ready pictures (section 6)
│       ├── overrides/       optional custom section – last resort
│       ├── redirects.txt    old address → new address, when the site replaces an old one
│       ├── dns-before.txt   DNS snapshot taken before launch (section 5)
│       └── timelog.csv      minutes per task (section 8)
├── tools/
│   ├── new-site/            scaffolder: brief → branch and site folder
│   ├── mockup/              level 1 image maker
│   ├── build-site/          builds one site, or every site a change affects
│   ├── deploy/              wrapper around the hosting command line
│   ├── demo-expire/         nightly: removes expired demos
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
- **A site is data.** `sites/<slug>/` holds a config file, texts and pictures. It has no build
  set-up of its own.
- **A build is "kit + site".** `tools/build-site <slug>` reads the site's config, starts the kit
  it names and writes finished files to `dist/<slug>/`. Each site is then deployed on its own.
- **Reuse happens at build time, not at run time.** There is no shared running application. If one
  site's deployment breaks, the others are untouched, and any site can be exported as a standalone
  folder of files.
- **Every site builds against the latest shared code.** No per-site version pinning. A change in
  `packages/ui` rebuilds every site in CI; section 12 (M4) adds a staged roll-out with screenshot
  comparison so that two people can review such a change.
- **The escape hatch is narrow.** A site may switch sections on and off, reorder them and choose
  variants in its config. A custom section in `overrides/` needs the Tech lead's approval in the
  pull request. If the same override appears on three sites it moves into `packages/ui`.

The mechanics (how a kit reads the selected site, how pictures in the site folder reach Astro's
image pipeline) are proven with the first kit in M1 before anything else is built on them.

### Site status — Proposed (new) T-3

| `status` | Meaning | Indexable | Ribbon |
|---|---|---|---|
| `concept` | Invented business for WSM's own examples ([showcase spec](showcase-site-spec.md)) | No | "Konceptdesign – påhittat företag" |
| `demo` | Level 2 demo for a prospect | No | "Utkast – förslag från WSM till [Företag]" |
| `build` | Written yes received; site being finished and approved | No | "Förhandsvisning – inte publicerad än" |
| `live` | On the customer's domain | Yes, in a production build only | None |
| `paused` | Neutral holding page (D-10) | — | — |
| `closed` | Deployment removed; folder archived or exported | — | — |

_Ribbon texts: "Concept design – invented business"; "Draft – proposal from WSM to [Company]";
"Preview – not published yet"._

One rule decides indexing everywhere: a page may be indexed only when `status` is `live` **and** the
build target is production. Everything else carries noindex. No config field can override this.

### Example: `sites/salong-exempel/site.config.ts`

An invented salon. Field names are a first proposal; the schema in `packages/site-kit` is the
authority once it exists.

```ts
import { defineSite } from '@wsm/site-kit';

export default defineSite({
  slug: 'salong-exempel',
  kit: 'salon',                       // 'salon' | 'restaurant' | 'trades'
  status: 'demo',                     // 'concept' | 'demo' | 'build' | 'live' | 'paused' | 'closed'
  plan: null,                         // 'A' | 'B' | 'C' once there is a written yes (D-07)

  demo: {
    createdOn: '2027-01-12',
    expiresOn: '2027-02-11',          // last contact + 30 days; the nightly job removes it after this
    previewCode: 'k7f3q9',            // random; part of the preview hostname
  },

  business: {
    name: 'Salong Exempel',
    trade: 'hair-salon',              // decides the structured-data type and default texts
    tagline: 'Frisör i Tyresö centrum',
    description: 'Klippning, färg och styling för dam och herr. Drop-in i mån av tid.',
    address: { street: 'Exempelvägen 1', postalCode: '135 00', city: 'Tyresö', country: 'SE' },
    geo: { lat: 59.244, lng: 18.229 },
    phone: '+46846500412',            // invented; see the note on fictional numbers below
    email: 'info@example.com',        // only an address the business itself publishes
    areaServed: ['Tyresö', 'Haninge', 'Nacka'],
    legal: { companyName: null, orgNumber: null, vatNumber: null },  // required before 'live'
  },

  openingHours: [
    { days: ['mon', 'tue', 'wed', 'thu', 'fri'], open: '09:00', close: '18:00' },
    { days: ['sat'], open: '10:00', close: '15:00' },
    { days: ['sun'], closed: true },
  ],
  openingHoursNote: 'Stängt röda dagar.',

  services: [
    {
      group: 'Klippning',
      items: [
        { name: 'Damklippning', price: 595, minutes: 45 },
        { name: 'Herrklippning', price: 395, minutes: 30 },
        { name: 'Barnklippning (upp till 12 år)', price: 295, minutes: 30 },
      ],
    },
    {
      group: 'Färg',
      items: [
        { name: 'Färg, hela håret', price: 1195, from: true, minutes: 120 },
        { name: 'Slingor', price: 1495, from: true, minutes: 150 },
      ],
    },
  ],
  prices: { includeVat: true, note: 'Exempelpriser – stäms av med er.' },   // the note is for demos

  booking: { provider: 'bokadirekt', mode: 'link', url: 'https://example.com/boka', label: 'Boka tid' },

  menu: null,                         // restaurant kit, see below
  ordering: [],                       // restaurant kit: [{ provider: 'foodora', url: '…' }]

  theme: { brand: '#2f4f4f', accent: '#d9a441', surface: 'warm', fonts: 'serif-warm', radius: 'soft' },
  languages: { default: 'sv', other: [] },          // ['en'] when the English version is bought (D-15)

  sections: ['hero', 'services', 'booking', 'gallery', 'reviews', 'map', 'contact'],
  hero: { variant: 'photo-left', image: './images/exempelbild-salong.jpg', placeholder: true, cta: 'booking' },
  gallery: { images: [], placeholders: 3 },
  reviews: { mode: 'link', profileUrl: 'https://example.com/google-profil' },
  social: { instagram: 'https://example.com/instagram', facebook: null },

  forms: { contact: { enabled: true, recipient: 'published-email' } },   // or 'private': kept outside git
  seo: {
    title: 'Salong Exempel – frisör i Tyresö',
    description: 'Frisör i Tyresö centrum. Se priser och öppettider och boka tid direkt.',
  },

  domain: { primary: null, alsoRedirect: [], dns: null },   // 'salongexempel.se'; dns: 'cloudflare' | 'external'
  analytics: { enabled: false },
  launch: { liveOn: null, searchConsole: false, monitor: false },
});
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

Notes on the example:

- **Only what the page shows goes in the file.** No owner's name unless it is the business name,
  no private phone numbers, no notes from calls, no CRM fields (section 9).
- **Fictional numbers.** Concept sites and examples use phone numbers from the series that PTS
  reserves for fiction (unverified — confirm the series with PTS before the concept sites go up).
- **`legal`.** A live site shows who is behind it. Which details Swedish law requires on a business
  website, and how that works for a sole trader whose organisation number is a personal identity
  number, is for the compliance checklist (unverified).
- **`prices.includeVat`.** Prices aimed at consumers are normally shown including moms (unverified;
  price-information rules have not been researched).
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
| `pnpm dev:web` / `pnpm dev:site <slug>` | Local preview of WSM's site / of one site |
| `pnpm mockup <brief.json>` | Level 1 image from a brief; nothing is committed or deployed |
| `pnpm new-site <slug> --kit <kit>` | Creates the branch and the site folder from a brief |
| `pnpm check:site <slug>` | Schema, build, rule tests, Lighthouse, accessibility, links |
| `pnpm deploy:preview <slug>` | Preview deployment; production is deployed by CI only |
| `pnpm log <slug> <type> <minutes> "<note>"` | Adds a row to the site's time log |
| `pnpm time-report --month 2027-01` | Minutes per site; flags sites over the 60 included minutes (D-13) |
| `pnpm export-site <slug>` | Standalone package for hand-over |

---

## 4. Demo previews

The demo ladder (D-20, Proposed) has two artefacts before a yes. The sales rules for them are in
[playbook section 3](../sales/outbound-playbook.md#3-the-demo-ladder-d-20); this section is how the
system enforces them.

### Level 1: mock-up image, for every approach — Proposed (new) T-6

- **Input:** a brief, which is a small JSON file with public business facts only: name, trade,
  area, address, public phone number, opening hours, three to six services in our own words,
  booking or ordering link, two colours, and what a customer sees today.
- **Tool:** `pnpm mockup briefs/<slug>.json` builds the matching kit locally, photographs it at
  phone and desktop size and joins the two into one image with the footer _"Designförslag från WSM
  – utkast, inte publicerat"_ (_Design proposal from WSM – draft, not published_).
- **Nothing is committed and nothing is deployed.** `briefs/` and the output folder are ignored by
  git. The image is saved next to the CRM, outside the repository (D-26), and linked from the
  lead's row.
- **Budget:** 15 minutes including choosing colours and checking facts. The tool itself should run
  in under a minute.

### Level 2: live one-page demo — Proposed (new) T-5

| Rule | How it is enforced |
|---|---|
| One deployment per site folder | Each demo is its own deployment, built from `sites/<slug>/` |
| A private address WSM controls | `<slug>-<code>.demo.<wsm-domain>`, where `<code>` is six random characters. Never the prospect's own name as a registered domain |
| Always noindex | The shared layout writes `noindex, nofollow` on every page unless the status is `live` in a production build. The same instruction is sent as an HTTP header. No sitemap is produced. `robots.txt` does not block crawlers, because a blocked crawler never sees the noindex. A CI test reads the built files and fails if the tag is missing |
| A visible ribbon | Fixed at the top of every page: _"Utkast – förslag från WSM till [Företag]"_. It cannot be switched off in the config. A CI test checks for it |
| Nothing that makes it look official to machines | No structured data, no canonical address, no analytics, no third-party embeds. The link-preview title starts with "Utkast:" |
| The form does nothing | The contact form is shown but disabled, with the line _"Formuläret är inte aktivt i utkastet."_ (_The form is not active in the draft._). A stranger must never believe a message reached the business |
| No logo, photos, reviews or texts taken from the business | Placeholders from the kit: _"Er logotyp här"_, _"Exempelbild"_, _"Här visas era omdömen från Google"_; prices carry _"Exempelpriser – stäms av med er"_. Real material is used only when the owner has supplied it. See the [compliance checklist](../company/compliance-checklist.md) |
| Not in the permanent history | The demo lives on a branch named `demo/<slug>` and is never merged into `main` before a written yes (T-4, below) |
| Expiry | `demo.expiresOn` is the last contact plus 30 days. A nightly job removes expired demos: deployment deleted, branch deleted, the lead's row updated by hand next morning from the job's report. The break-up message (S10 in the [scripts](../sales/scripts-sv.md)) states the date |
| After removal | The address shows a neutral page: _"Det här utkastet har tagits bort. Vill ni se det igen? Ring [telefonnummer] eller mejla [e-postadress]."_ (_This draft has been removed. Would you like to see it again? Call … or email …_) |

_Placeholder texts: "Your logo here"; "Example picture"; "Your Google reviews are shown here";
"Example prices – to be confirmed with you"._

**A preview link is private, not secret.** The random code stops guessing. It does not stop a
hostname from becoming public: when a certificate is issued for a single hostname, that hostname
is normally recorded in public certificate logs (how this applies to the chosen Cloudflare product
is unverified). Treat every demo as something a stranger might see. That is another reason nothing
borrowed, invented or embarrassing may be on one. If it proves to be a problem, the alternatives
are a wildcard certificate for the demo addresses or a separate demo domain (both to be priced in
R04).

### Why demos stay off `main` — Proposed (new) T-4

`sites/<slug>/` is "one folder per prospect or customer". But a repository keeps every version of
every file for ever, and a demo for a sole trader contains that person's business name, address
and phone number, which is personal data (unverified; D-26 keeps the lead list out of git for the
same reason). A prospect who says "ta bort oss" must be removable.

- A demo exists only on its own branch, `demo/<slug>`. CI builds and deploys previews from such
  branches.
- `main` must never contain a site with `status: 'demo'`. A CI test enforces this.
- On expiry or on a request to be removed, the branch and the deployment are deleted the same day.
- On a written yes, the status changes to `build` and the branch becomes a pull request to `main`.

Whether deleting a branch is enough for erasure in the legal sense, and how long the hosting
provider keeps unreachable data, is a question for the compliance checklist and for R06
(unverified).

### After a written yes

The same deployment continues. The status becomes `build`, the ribbon changes to
_"Förhandsvisning – inte publicerad än"_, the placeholders are replaced with the customer's own
material, and the customer approves the design on this address (D-09). It stays noindex until
launch.

---

## 5. Going live

The business procedure (who writes to the customer, when the invoice goes out) is in the
[delivery SOP](../operations/delivery-sop.md). This is the technical checklist.

### The domain (D-11)

- The domain is registered in the **customer's** name, with the customer's own email address as
  the holder's contact. WSM manages DNS; WSM is never the holder.
- A new domain is registered only after the written yes. Which registrar WSM uses, whether one
  WSM account can register domains for other holders, and the yearly fee for a .se domain (about
  100–200 kr from memory) are (unverified) and to be researched in R04.
- The finance model assumes WSM pays the yearly fee. D-14 says "connection of a .se domain". The
  founders need to settle which it is (section 13).

### Two DNS routes — Proposed (new) T-8

| | Route 1: DNS moves to Cloudflare | Route 2: DNS stays where it is |
|---|---|---|
| Use when | The domain is new, or the customer has no email on it, or their DNS host cannot point the bare domain at the new host | The customer has working email on the domain and the DNS host can do what is needed |
| What changes | The name servers. Every existing record is first copied into Cloudflare, in an account both founders control | Only the web records: the address records for the bare domain and for `www` |
| Risk | A record that was not copied (email) stops working | The bare domain may be awkward to point; `www` may have to be the main address |
| Leaving WSM | The customer points the name servers elsewhere, or WSM exports the zone to them | Nothing to undo except two records |

### DNS checklist that never breaks email

Before the day:

- [ ] `tools/dns-snapshot <domain>` saves every record found to `sites/<slug>/dns-before.txt`:
      A, AAAA, CNAME for `www`, `mail`, `webmail`, `autodiscover` and other common names, MX, TXT,
      NS, SRV, CAA.
- [ ] Write down where the mailboxes live. Many small businesses have email bundled with their old
      web hosting. **Never tell a customer to cancel old hosting before this is known**, and never
      before day 14.
- [ ] Lower the time-to-live on the web records 24–48 hours ahead, if the DNS host allows it.
- [ ] Send a test email to the customer's address and get a reply. That is the "before" proof.
- [ ] Check that no CAA record blocks the new host's certificate authority.

On the day — change **only** the web records:

- [ ] Touch: the address records (A, AAAA or CNAME) for the bare domain and for `www`.
- [ ] **Do not touch:** MX; TXT records for SPF and for verifications; DKIM records
      (`…._domainkey`); `_dmarc`; `autodiscover`; `mail`, `webmail`, `ftp`; SRV records; NS
      records (route 2).
- [ ] Route 1 only: compare the new zone with the snapshot, line by line, before switching the
      name servers. Two people look at it.
- [ ] Run `tools/dns-snapshot <domain> --diff`. The only differences allowed are the web records.
- [ ] Send and receive a test email again.

Roll back: put the web records (or the name servers) back to the snapshot values. The old site
must still exist for this to work, which is the second reason for the 14-day rule.

### Launch checklist (technical)

- [ ] The customer's written approval of the design is on file and the first invoice is paid
      (D-09, D-17; step 5 of the order confirmation, S12). The Sales lead confirms it in the pull
      request.
- [ ] Config is complete: `status: 'live'`, legal details filled in, opening hours and prices
      confirmed by the customer in writing, no placeholders, no `[[KOLLA: …]]` markers (section 8).
      CI refuses a live build otherwise.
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

### Pausing and closing (D-10)

- **`paused`**, 30 days after the due date and only on the Sales lead's instruction: the site
  builds to a single neutral page with the business name and _"Sidan är tillfälligt
  otillgänglig."_ (_The site is temporarily unavailable._). It says nothing about why. What else it
  may show, and the right HTTP status for it, are open (section 13).
- **`closed`**, after 60 days or after a cancellation: the deployment is removed and the custom
  domain detached. **The web records must be removed or repointed at the same time.** A record
  that still points at a deleted deployment can be claimed by someone else. Under route 2 the
  customer gets a short written instruction naming the two records to delete.
- The domain and the customer's email are never touched (D-10, D-11).

---

## 6. Forms, analytics, images, fonts, budgets, languages

### Forms — Proposed (new) T-9

| Part | Design |
|---|---|
| Endpoint | One Worker for all sites (`apps/forms`). The form is plain HTML and posts to it; no JavaScript is required. On success the visitor lands on the site's own thank-you page |
| Recipient | Looked up on the server from the site's slug. It is never taken from the request, so the function cannot be used to send mail to anyone else |
| Private addresses | If the recipient is an address the business does not publish, it is stored with the Worker's secrets, not in git |
| Email provider | A transactional email service called from the Worker. Shortlist criteria: processing in the EU, a data-processing agreement, an API, a free or cheap tier for a few thousand messages a month. Candidates and their prices: to be researched (R04) |
| Message | Plain text. From a WSM sending address with the business name as display name; reply-to is the visitor. SPF, DKIM and DMARC set up for the sending domain |
| Storage | None. The message is forwarded and not kept. Logs hold time, site and outcome, never the content |
| Spam protection | In this order: a hidden field that only robots fill in; a minimum time between page load and submit; limits on length and on links; rate limits per sender and per site; a daily cap per site. A challenge service such as Cloudflare Turnstile is added only if spam gets through, loaded when the visitor starts typing (price and cookie behaviour unverified) |
| Failure | The visitor sees _"Det gick inte att skicka meddelandet. Ring oss på [telefonnummer] eller mejla [e-postadress]."_ The monitor sends a test message through WSM's own form every day |
| Demos | Disabled (section 4) |

_Thank-you page: "Tack för ditt meddelande! Vi hör av oss så snart vi kan." (Thank you for your
message! We'll get back to you as soon as we can.) Under the form: "Vi använder dina uppgifter bara
för att svara på ditt meddelande." (We use your details only to reply to your message.) Failure
text: "The message could not be sent. Call us on … or email …"_

A form sends a visitor's name, contact details and message to the business. WSM then handles
personal data on the customer's behalf, which normally calls for a data-processing agreement
between WSM and the customer and a short privacy text on the site (unverified — owned by the
[customer terms outline](../company/customer-terms-outline.md) and the
[compliance checklist](../company/compliance-checklist.md)). Each kit therefore includes a privacy
page filled from the config.

### Analytics without cookies — Proposed (new) T-10

- **Default at launch: none.** A site works without it, and nothing needs a consent banner.
- **Option:** a cookieless page-view counter, such as Cloudflare's own web analytics, once two
  things are confirmed: that it stores nothing on the visitor's device, and that Swedish rules on
  storing or reading information on a device therefore require no consent (both unverified; PTS
  and IMY are the authorities).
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
  recorded in a `LICENCES.md` in each kit (licence terms unverified per source). In a demo they
  are labelled _"Exempelbild"_.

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
| WSM's own rules | Indexing rule; ribbon; no demo on `main`; no `[[KOLLA]]` marker or placeholder in a live build; legal footer present; no location data in images | Rule tests |
| Secrets and personal data | No tokens; nothing shaped like a personal identity number; no spreadsheet or CSV outside allowed paths | Secret scanner plus pattern test, before commit and in CI |

The figures for paint time and layout shift are the limits Google publishes as "good"
(unverified). A change that breaks a budget is not merged. The working accessibility target is
WCAG 2.1 level AA. Automated checks find only part of what matters, so each **kit** (not each
site) also gets a ten-minute manual check when it changes: keyboard only, a screen reader on the
home page, 200 % zoom. Whether any law obliges WSM's customers to meet it is for the compliance
checklist (unverified); WSM never tells a small business that the law forces it to buy a new site.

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

A third-party embed usually loads scripts and may set cookies. The default is therefore always a
**link**. An embed is loaded only after the visitor clicks, so the page stays fast and needs no
consent banner (the consent rules themselves are unverified; see the compliance checklist). The
defaults for reviews, maps and embeds in the table are Proposed (new) T-17.

| Need | Default | Allowed option | Never |
|---|---|---|---|
| Booking: salons, barbers, clinics | A button, _"Boka tid"_, to the business's page at Bokadirekt or at the system it already uses. R08 section F lists Timma, Voady, EasyCashier, Boka.se, BokaMera and Booko as alternatives in use | The provider's own widget, loaded on click, where the provider offers one (unverified per provider) | A calendar of our own; storing appointments |
| Table booking | A link to the restaurant's booking system | Widget on click | A reservation system |
| Food ordering | Buttons to Foodora, Wolt and the restaurant's own ordering page; the restaurant's own channel is listed first | — | A cart or an order flow |
| Menu or price list | Text from the config, readable by people, search engines and assistants (R09 section 5) | A PDF for download as well | A menu that exists only as an image or PDF |
| Map | A static map image with the address as a link, _"Hitta hit"_ | Interactive map on click | A third-party map that loads by itself |
| Google reviews | A link, _"Läs våra omdömen på Google"_ | Quotes the customer has permission to use, shown as plain text | Copied review texts without permission; star ratings in structured data (Google's rules on this are unverified) |
| Instagram, Facebook | Icon links; a gallery of pictures the customer has supplied | A single post, loaded on click | An automatic feed |
| Payment: Swish, Klarna, card | A link to a hosted checkout or payment link from the customer's own payment provider; a Swish number as plain text | — | Card fields, a checkout of our own, stored payment data |
| Gift cards, newsletters | A link to the customer's provider | — | Building either |
| Webshop | A separate quote, always on a hosted shop platform (D-17). R08 section A lists Shopify from 359 kr/month, Quickbutik from 199 kr/month and Abicart from 449 kr/month. The brochure site links to it | — | Custom cart or checkout code |
| ROT and RUT prices (trades, cleaning) | A price block calculated from the config (section 3) | — | Promising a deduction the customer's buyer may not be entitled to |
| Google Business Profile | Set up or cleaned up at every delivery; linked to the site; same name, address and phone everywhere (D-14, R09 section 7) | — | A profile owned by WSM |

_Button texts: "Book an appointment"; "How to find us"; "Read our reviews on Google"._

When a customer asks for something outside this table, the answer is a link to a service that
already does it. If no such service exists, it is a separate quote or a polite no.

---

## 8. The AI workflow (D-34)

Claude Code does most of the typing. A founder checks everything, every time. Three flows.

### (a) A demo from a lead record

The lead record stays in the CRM, outside git. What enters the repository and the AI session is a
**brief**: public facts about the business and nothing about a person (section 4).

| Step | Who | Minutes |
|---|---|---|
| 1. Write the brief from the lead's row | Founder | 3 |
| 2. Level 1: `pnpm mockup`, check the image, save it by the CRM, link it | Founder and tool | 12 |
| **Level 1 total** | | **15** |
| 3. Level 2 (owners who replied; before a reply only as the playbook allows): `pnpm new-site` creates `demo/<slug>` and the folder | Tool | 1 |
| 4. Claude Code fills the config from the brief, writes the Swedish texts, picks section variants and a font preset, and runs `pnpm check:site` until it passes | Claude Code | 15–25 |
| 5. Human check (list below) | Founder | 10 |
| 6. Push; CI deploys the preview; open it on a real phone; send the link with the right script; log the minutes | Founder | 10 |
| **Level 2 total** | | **60 at most — stop there** |

Human check for a demo:

- [ ] The business name is spelt exactly as the business writes it.
- [ ] Address, phone and opening hours match today's public listing.
- [ ] Nothing is copied from them: no logo, photo, review or text. Placeholders are labelled.
- [ ] Prices are labelled as examples.
- [ ] Nothing is claimed that we do not know: no founding year, no awards, no staff names, no
      "bäst i Tyresö".
- [ ] The texts sound natural when read aloud in Swedish.
- [ ] The ribbon is on every page. Call and booking buttons work on a phone.

### (b) The full build from the intake answers

| Working day | What happens | Who |
|---|---|---|
| 0 | Written yes (S12). Status → `build`; pull request from `demo/<slug>` to `main` opened as a draft; intake questions sent ([delivery SOP](../operations/delivery-sop.md)) | Sales lead |
| 1 | Answers, logo and pictures arrive by email. A founder puts what will be published into the config, `content/` and `images/`. The email itself stays in the mailbox | Founder |
| 1–2 | Claude Code replaces every placeholder, writes the final texts from the answers only, adds pages within the scope (one long page or up to about 5 pages, D-14), and marks anything it is unsure of with `[[KOLLA: …]]` | Claude Code |
| 2 | Human check. The preview link goes to the customer together with the `KOLLA` questions | Founder |
| 3–4 | Corrections. The customer approves the design in writing; the invoice goes out (D-09) | Both |
| 5 | Invoice paid; launch checklist (section 5); status → `live`; merge; CI deploys | Tech lead |

The five days are WSM's share of the work. The clock stops while WSM waits for material, approval
or payment — Proposed (new) T-18.

### (c) Change requests: message → branch → preview → merge → deploy

| Step | Detail | Target |
|---|---|---|
| 1. Message | The customer emails or texts. Whoever sees it first takes it | — |
| 2. Size | **Small:** text, opening hours, prices, a picture swap. **Medium:** a new section, new content for a page. **Outside the allowance:** more than the 60 minutes (D-13) or a new page (D-15) — quote first | 1 minute |
| 3. Branch | `change/<slug>/<date>-<what>`. Claude Code gets the customer's wording and makes the change | 2–5 minutes |
| 4. Preview | CI runs the checks and publishes a preview address (how previews work differs between Cloudflare products — unverified) | 2–3 minutes of waiting |
| 5. **Human check, every time** | The diff shows only what was asked for; the facts match the message exactly; the phone view is right | 2 minutes |
| 6. Customer check | For medium changes and anything visual: send the preview link and wait for an OK | — |
| 7. Merge | CI deploys; open the live page and look | 2 minutes |
| 8. Close | Reply to the customer; `pnpm log <slug> change <minutes> "<what>"` | 1 minute |

Reply when done:

> Hej [Förnamn]! Nu är öppettiderna ändrade på hemsidan. Titta gärna så att det ser rätt ut:
> [länk]. Hälsningar [Förnamn], WSM

_Hi [Name]! The opening hours on the website have been changed. Please have a look to see that it
is right: [link]. Regards, [Name], WSM_

When a request is larger than the allowance:

> Hej [Förnamn]! Det här är en större ändring än de 60 minuter som ingår per månad. Vi räknar med
> ungefär [antal] timmar, alltså [belopp] kr exklusive moms. Vill du att vi gör den?

_Hi [Name]! This is a bigger change than the 60 minutes included each month. We estimate about
[number] hours, so [amount] kr excluding moms. Would you like us to do it?_

Internal target, not a published promise — Proposed (new) T-18: a small change received before
15:00 on a working day is live the same day.

### What belongs in CLAUDE.md

Prompts and conventions live in [CLAUDE.md](../../CLAUDE.md), so that every session starts from
the same rules. Longer task prompts ("make a level 2 demo from this brief", "finish this site from
these intake answers", "make this change request") are files the Tech lead keeps next to it and
links from it. To add when code exists:

- The commands in section 3.
- **Facts come from the brief or the intake answers, never from the model.** Unknown facts are
  written as `[[KOLLA: what is missing]]`. A live build fails while one remains.
- **Copy rules for customer sites:** Swedish; "du" to the visitor; short sentences; sentence-case
  headings; no superlatives; no promises about search rankings; compound words written together.
- **Demo rules:** public facts only; placeholders for logo, photos and reviews; never fetch or copy
  material from the prospect's own pages.
- **Structure rules:** one site per branch; changes to `packages/` and `kits/` go in their own
  pull request; no new dependency and no client-side JavaScript without the Tech lead's approval;
  tokens only in component CSS.
- **Never from a session:** sending anything to a business, registering a domain, changing DNS,
  deploying to a customer's domain, deleting data. These are human actions (CLAUDE.md rule 7).
- **Never into a session:** the lead list, call notes, private phone numbers, intake emails pasted
  whole. What the AI vendor does with session content under the plan WSM uses is to be researched
  (R06, R07).

### Time log per site — Proposed (new) T-13

`sites/<slug>/timelog.csv`, one row per task: date, founder, type (`demo`, `build`, `launch`,
`change`), minutes, a factual note ("opening hours"). Claude Code proposes the row at the end of a
session; the founder corrects the minutes. `pnpm time-report` gives, per month: minutes per site,
sites over the 60 included minutes (D-13), and the averages that replace two assumptions in the
finance model — delivery hours per customer and support minutes per site. The Friday review copies
the totals into [progress.md](../../progress.md).

---

## 9. Security and data

### What lives where

| Data | Where | Never in |
|---|---|---|
| Code, kits, content of live customers' sites | The GitHub repository, `main` | — |
| Level 2 demos for prospects | `demo/<slug>` branches, until a written yes or expiry | `main` |
| Lead list, CRM, do-not-contact list, call notes | Shared storage outside git (D-26) | Git, chat tools, AI sessions |
| Briefs and mock-up images | Shared storage outside git, next to the CRM. A brief holds public business facts only, so it may be given to a Claude Code session | Git (`main`), chat tools |
| Intake emails, signed agreements, invoices | The mailbox and the bookkeeping system | Git |
| API tokens, signing keys, unpublished form recipients | Password manager; the CI secret store; the Worker's secret store | Git, prompts, chat, screenshots |
| Original photographs | Shared storage, one folder per customer | Git |

The existing `.gitignore` already blocks `leads/`, `*.leads.csv` and `.env`. M0 adds `briefs/`,
mock-up output and common export types, plus a scanner for secrets and for personal identity
numbers that runs before every commit and again in CI.

### Accounts — Proposed (new) T-14

| Rule | Detail |
|---|---|
| The company owns every account | Created with an address on WSM's own domain, never a private mailbox, so that an account survives a founder leaving. Links to the [founder agreement outline](../company/founder-agreement-outline.md) |
| Both founders can get into everything | Each founder is a separate administrator on GitHub, Cloudflare, the registrar, the Google account, the email service and the monitor. Where a service allows only one login, it is in the shared vault |
| Two-factor authentication everywhere | Passkey or authenticator app, not SMS where there is a choice. Recovery codes printed, stored apart from the devices |
| One shared password manager | Holds the logins, the recovery codes and the **accounts register**: every account, its purpose, who administers it, how it is recovered. The register is not in git. Product and price: to be researched (R04) |
| Least-privilege tokens | The CI deploy token can upload sites and nothing else: no DNS, no billing, no account settings. The forms Worker has its own token for the email service only. DNS is changed by a person, logged in, not by a token in CI |
| Rotation | Every six months, and the same day a device is lost or a founder's role changes |
| Devices | Disk encryption and a screen lock on both laptops and phones |

### The surface that can be attacked

- **Static sites have no database and no login**, so the common ways a small-business site gets
  taken over do not apply.
- **The forms Worker is the only moving part.** It accepts posts only from known sites, takes the
  recipient from its own records, validates and limits everything, and stores nothing (section 6).
- **Dependencies:** one lockfile; automated update proposals weekly; an audit step in CI.
- **No third-party scripts by default** (section 7).
- **DNS left pointing at nothing** is cleaned up at close (section 5).

### Backups

- **Code and content:** the git history, in three places — GitHub, each founder's clone, and a
  weekly mirror to a second location outside GitHub.
- **Exports, monthly:** every DNS zone WSM manages; the accounts register; the CRM (encrypted,
  outside git).
- **Restore test, quarterly:** rebuild one site from a fresh clone and deploy it to a preview.
  A backup that has never been restored is a hope, not a backup.

### Hand-over (D-11, D-12, plan C)

`pnpm export-site <slug>` produces a package the customer can host anywhere. Proposed (new) T-16,
for the [customer terms outline](../company/customer-terms-outline.md) to settle: the package
contains the finished static files, the site's own source (config, texts, pictures) and the
shared components in the version used, with a written right to keep using and changing them for
that site. WSM keeps the kits and shared code. Who owns what, and what must be transferred in
writing, is a legal question (unverified).

---

## 10. Cost per site per month

**Every figure here is (unverified) until R04 is done.** It is a model with stated assumptions,
not a quote.

Assumptions:

- 1 USD = 11 kr (assumption for the arithmetic only).
- WSM pays the yearly fee for each customer's .se domain, as the finance model assumes: 150 kr a
  year excl. moms (unverified).
- Static hosting is free on Cloudflare; a paid plan of 5 USD a month is needed once the account
  holds more deployments than the free plan allows (unverified).
- GitHub is free for a private repository with enough CI minutes for 50 sites; at 200 sites a paid
  plan of about 4 USD per founder per month may be needed (unverified).
- Each site's form sends about 10 messages a month. The email service is free at 100–500 messages
  a month and costs about 20 USD a month at 2,000 (unverified).
- Monitoring is WSM's own scheduled check at 10 sites; an external service at about 10 USD a month
  from 50 sites and about 30 USD a month at 200 (unverified).
- Cookieless analytics and demo previews cost nothing extra (unverified).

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
  AI coding tool subscriptions, WSM's own domain and mailboxes, the password manager.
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

---

## 12. Build order

Dates follow [plan.md](../../plan.md). Where the plan gives no date, the date is Proposed (new) T-18.

| Milestone | By | Deliverables | Done when |
|---|---|---|---|
| **M0** Skeleton and WSM one-page site | Skeleton 15 December 2026; site live 22 December 2026, before the pilot batch (by 23 December) | Workspace with `apps/web`, `packages/ui`, `packages/site-kit`; tokens and base styles; BaseLayout with the indexing rule; CI that builds; ignore rules and the secret scan; WSM's domain, mailboxes and sender authentication; the one-page site from the [showcase spec](showcase-site-spec.md) | The one-pager is live on WSM's domain, scores 90 or more on mobile Lighthouse, and both founders can deploy a change through a pull request |
| **M1** First starter kit and demo pipeline | Kit and mock-up maker 22 December 2026; automated demo pipeline 3 January 2027 (Proposed) | The first kit, chosen from what the lead list contains most of; the schema with the example config; `pnpm mockup`; `pnpm new-site`; preview deployment from `demo/` branches; ribbon, noindex and inert form enforced; `demo-expire` | A founder goes from a brief to a mock-up image in 15 minutes and from a brief to a live preview in 60, three times in a row, timed |
| **M2** Kits two and three, forms, quality gates | 10 January 2027, ready for full-pace outreach on Monday 11 January | The other two kits (D-39); `apps/forms` with spam protection and a delivery test; all budgets in section 6 enforced in CI; English routing proven on WSM's own site (v1 of the showcase site) | All three kits pass every gate; a form message from a preview site reaches a test mailbox; a demo on `main` or a live site with a placeholder makes CI fail |
| **M3** First customer live | With the first customer; the plan's date is 7 February 2027 | `dns-snapshot`; the launch checklist run for real; redirects; Search Console; the privacy page in each kit; `export-site`; the `paused` page | The first site is live within 5 working days of the written yes; email was tested before and after; the launch took under 2 hours of Tech lead time |
| **M4** Change-request flow and monitoring | 7 March 2027 | Per-change previews; `pnpm log` and `time-report`; uptime, certificate and domain-expiry checks; staged roll-out of shared changes with screenshot comparison; weekly rebuild of every site; restore test done once | Ten real change requests handled with a median under 10 minutes; an outage on a test site alerts both founders within 15 minutes; the monthly time report exists |

Later, when there is a reason: `site-audit` for lead qualification (R09); the monthly report email
to customers; a hosted-shop playbook for the first webshop quote (D-17).

---

## 13. Open technical questions

| # | Question | Decides | Where the answer comes from |
|---|---|---|---|
| 1 | Pages or Workers static assets; limits on deployments per account; cost of the paid plan | Sections 2 and 10 | Cloudflare's documentation and pricing page; R04 |
| 2 | Do preview hostnames two levels deep get certificates automatically, and do single-hostname certificates expose demo names in public logs? | Section 4 | Cloudflare's documentation; a test in M1 |
| 3 | Which registrar for .se domains; can WSM register on behalf of a holder; yearly fee; who pays it | Sections 5 and 10 | Registrars' own pages; Internetstiftelsen; the founders |
| 4 | How is a customer's bare domain pointed at the site when DNS stays elsewhere? | Route 2 in section 5 | Cloudflare's documentation; a test with a spare domain |
| 5 | Which email service for forms: EU processing, agreement, price | Section 6 | Vendors' pricing pages; R04 |
| 6 | Does cookieless analytics need consent in Sweden? Does a spam challenge? | Section 6 | PTS, IMY; R06 |
| 7 | What must a Swedish business website show about its owner, and how for a sole trader? | The legal footer in every kit | Konsumentverket; the compliance checklist |
| 8 | Is a data-processing agreement with each customer required for forms, and with which sub-processors listed? Is hosting with a US company acceptable for every customer type, such as clinics? | Sections 6 and 9 | IMY; a lawyer; the customer terms outline |
| 9 | Does deleting a demo branch and deployment satisfy a request for removal? | Section 4 | IMY; R06 |
| 10 | What may be shown from Google reviews, and how? | Section 7 | Google's own terms; R06 |
| 11 | What exactly is handed over at buy-out and in plan C? | Section 9 | The founders; the customer terms outline; a lawyer |
| 12 | What does the `paused` page show, and with which HTTP status? | Section 5 | The customer terms outline; a test |
| 13 | Where do picture masters live when the repository passes about 1 GB? | Section 6 | Decide at 50 sites |
| 14 | What does the AI tool vendor do with session content, and which plan gives the terms WSM needs? | Section 8 | The vendor's terms; R06, R07 |
| 15 | Which monitoring service, and when | Section 5 | R04 |
| 16 | Can the chosen analytics count clicks on the call and booking buttons? | The monthly report idea | R04 |

---

## 14. New proposals in this document

None of these is in the decision log yet. Each stands as the working default until a founder
confirms or changes it.

| # | Proposal | Section |
|---|---|---|
| T-1 | Plain CSS with design tokens and scoped styles; no Tailwind | 2 |
| T-2 | A kit is a small Astro project; a site is a config, texts and pictures; one independent static deployment per site; config validated by a schema | 2, 3 |
| T-3 | Site statuses `concept`, `demo`, `build`, `live`, `paused`, `closed`; only `live` in a production build may be indexed | 3 |
| T-4 | Prospect demos live on `demo/<slug>` branches and never on `main`; merged only after a written yes; deleted at expiry or on request | 4 |
| T-5 | Preview address `<slug>-<code>.demo.<wsm-domain>`; demo rules enforced by the layout and CI: noindex, ribbon, no structured data, no analytics, inert form; expiry date in the config, removed by a nightly job | 4 |
| T-6 | Level 1 mock-ups are made locally from a brief and are never committed or deployed | 4 |
| T-7 | Cloudflare product chosen on day one of M0 from Cloudflare's current guidance; deploys through one wrapper script; production only from `main` through CI | 2 |
| T-8 | Two DNS routes; a never-touch list for email records; a DNS snapshot before and a comparison after every launch; old hosting not cancelled before day 14 | 5 |
| T-9 | One shared forms function; nothing stored; recipient decided on the server; simple spam checks first, a challenge service only if needed | 6 |
| T-10 | No analytics by default; cookieless analytics only after the consent question is answered; never advertising pixels | 6 |
| T-11 | Budgets: Lighthouse 90 or more on mobile in all four categories, plus limits for weight, JavaScript, paint time and layout shift; WCAG 2.1 AA as the working target | 6 |
| T-12 | Web-ready picture masters in git, at most 8 MB per site; originals outside git; location data stripped; alt text mandatory | 6 |
| T-13 | A time log file per site and a monthly report against the 60 included minutes | 8 |
| T-14 | Company-owned accounts on WSM's domain; both founders administrators; one shared password manager with an accounts register; two-factor everywhere; scoped tokens; rotation every six months | 9 |
| T-15 | Search Console in WSM's shared Google account, verified by file; the Google Business Profile stays the customer's | 5 |
| T-16 | Hand-over package: finished files, the site's own source, and the shared components in the version used with a right to keep using them for that site | 9 |
| T-17 | Reviews are link-only by default; maps are a static image with a link; every embed loads on click | 7 |
| T-18 | Dates and service targets: demo pipeline by 3 January 2027; the 5 working days exclude waiting for the customer; small changes received before 15:00 go live the same working day (internal target) | 8, 12 |
