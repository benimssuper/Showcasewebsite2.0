# R04 - Tech stack and delivery: prices, limits and terms

_Research snapshot: December 2026. Not yet independently fact-checked._

## Method and limits

- 30 web searches were used (the full allowance). No "budget used up" message was returned.
- Direct page loading is blocked. **Every figure was read from a search-result extract**, not from the live page. Where an extract quoted a vendor's own page the confidence is HIGH; where it quoted a blog or comparison site it is MEDIUM or LOW. For third-party figures the source numbers point to the group of pages a search returned; the exact page behind each sentence could not always be identified.
- USD prices are as listed by the vendor, tax not stated. SEK prices say whether moms is included where the source said so.
- Arithmetic uses **1 USD = 11 kr**, the same assumption as `tech/architecture.md` section 10. It is an assumption, not a sourced rate.
- Not repeated here: Shopify, Quickbutik and booking-platform subscription prices (R08), the cookie rule itself (R13 Q12), the domain-holder rule (R13 Q14).

## Key takeaways

1. **The stack holds, but one assumption in D-48 does not.** On Cloudflare, a customer's **bare domain** (`foretag.se`) cannot be pointed at a site with an A or CNAME record while its DNS stays at another provider. Pages needs Cloudflare name servers for a bare domain; only a subdomain such as `www` can use a CNAME from outside [5]. Workers custom domains need the whole zone on Cloudflare [6]. HIGH.
2. **Cloudflare now steers new projects to Workers with static assets; Pages still works and is not deprecated** [16][18][22]. MEDIUM (third-party reports of Cloudflare's own guidance).
3. **The first count limit is 100:** 100 Pages projects, or 100 Workers, per free account [1][2][17]. Workers Paid (5 USD a month) raises Workers to 500 [2][19].
4. **Free-plan numbers in D-35 are confirmed:** 500 builds a month, 1 build at a time, unlimited previews, 100 custom domains per project, 20,000 files per site, 25 MiB per file, static requests free and unmetered [1][17][20]. MEDIUM.
5. **Preview deployments are `noindex` by default; the production `*.pages.dev` address is not** [8][10]. Cloudflare Access is free for up to 50 users but protects only previews [8][12][13].
6. **Astro's current major version is 7** (7.4.14, 1 December 2026); its company has been part of Cloudflare since January 2026 [31][32][35].
7. **Vercel's free tier is not for commercial sites; Netlify's reportedly is, but stops at 300 credits a month** [36][39]. Neither changes the choice.
8. **The domain fee is the real per-site cost and is higher than the finance model assumes:** 223-329 kr a year found, against 150 kr assumed [55][56].
9. **Cloudflare Turnstile is free but limited to 20 widgets with 10 hostnames each** - 200 customer hostnames per account [23]. HIGH.
10. **Claude Pro and Max fall under Anthropic's consumer terms; the Team plan falls under the commercial terms** [79][80]. Whether Pro or Max may be used for a company's paid work was not settled by the extracts.

## 1. Hosting on Cloudflare

### 1.1 Pages or Workers

| Point | Finding | Confidence | Source |
|---|---|---|---|
| Cloudflare's direction | Workers best-practices text is reported as "If you are starting a new project, use Workers instead of Pages" | MEDIUM | [16][18] |
| Status of Pages | Still works; no deprecation notice on the product page or migration guide | MEDIUM | [18][22] |
| Migration effort | Configuration only for a static site: `pages_build_output_dir` becomes `assets.directory`; `_headers` and `_redirects` keep the same syntax and limits | MEDIUM | [16] |
| Trap on Workers | With `run_worker_first`, every request, static files included, is billed as a Worker call | LOW | [16] |

### 1.2 Limits and prices

| Limit | Pages (Free) | Workers (Free) | Workers Paid | Confidence | Source |
|---|---|---|---|---|---|
| Projects / Workers per account | 100 | 100 | 500 | HIGH (Workers), MEDIUM (Pages) | [1][2][17] |
| Static requests and bandwidth | Free, unmetered | Free, unmetered | Free, unmetered | HIGH | [3][17] |
| Files per site / per version | 20,000 | 20,000 | 100,000 | HIGH | [1][2] |
| Largest file | 25 MiB | 25 MiB | 25 MiB | HIGH | [1][2] |
| Custom domains | 100 per project | Zone must be on Cloudflare | Same | MEDIUM / HIGH | [17][6] |
| Cloudflare-run builds | 500 a month, 1 at a time, 20-minute timeout | 3,000 build minutes a month, 1 at a time | 6,000 minutes, then 0.005 USD a minute, 6 at a time | MEDIUM | [17][19] |
| Function / Worker calls | 100,000 a day (shared with Workers Free) | 100,000 a day | 10 million a month included | MEDIUM-HIGH | [3][17][21] |
| Price | 0 | 0 | 5 USD a month per account | MEDIUM | [19] |

Pages Pro (20 USD a month on annual billing, 25 monthly) raises builds to 5,000 a month; Business (200 / 250 USD) to 20,000 [17]. What happens at the 500-build limit: one source says new builds are rejected until the month rolls over [17]. **Not found:** whether an upload of ready-built files from GitHub Actions counts as a "build", and whether the 100-project limit on Pages can be raised.

### 1.3 Custom domains when DNS stays with the customer's provider

This is the finding that touches the design.

| Case | Pages | Workers | Source |
|---|---|---|---|
| `www.foretag.se`, DNS elsewhere | Works: add the domain in Pages **first**, then create a CNAME to `<project>.pages.dev`. A CNAME created first gives error 522 | Not possible as a Custom Domain: needs an active Cloudflare zone in the account | [5][6] HIGH |
| `foretag.se` (bare), DNS elsewhere | Not possible: name servers must point to Cloudflare and the zone must be in the same account | Not possible | [5][6] HIGH |
| Any hostname, DNS on Cloudflare | Works | Works, bare domain included | [5][6] HIGH |

Cloudflare for SaaS ("custom hostnames") is the Workers-side route for hostnames on outside DNS: 100 hostnames included on the Free plan, 0.10 USD each after that; hostnames count from creation, pending ones included. Pointing a bare domain this way is not available below Enterprise [7]. HIGH.

What is left for the bare domain: a 301 redirect to `www` at the customer's existing DNS host. Loopia's customer zone lists "301/302 redirect to an external address" as a way to use a domain [67] (HIGH that the option exists; whether it needs a paid product and whether it answers on `https://` was **not found**). Loopia describes setting your own A, CNAME and MX records as part of **LoopiaDNS, 9.99 kr a month excl. moms, 10.99 kr from 29 December 2026** [55][66] (HIGH for the price). Whether a domain-only Loopia account can edit its records without it was **not found**; if not, the customer pays about 130 kr a year for DNS.

### 1.4 Previews and demos

| Question | Answer | Confidence | Source |
|---|---|---|---|
| Are previews indexed? | Every Pages preview deployment sends `X-Robots-Tag: noindex` by default | HIGH | [8] |
| Is the production `<project>.pages.dev` address indexed? | It can be: the default header covers previews only. One GitHub report describes a pages.dev hostname served without the header | MEDIUM / LOW | [9][10] |
| Can a preview be locked on the free plan? | Yes, with Cloudflare Access; it protects preview deployments only, not `*.pages.dev` production or a custom domain | HIGH | [8] |
| Cost of Access | Free plan for teams under 50 users, no card needed, 50 Access seats; about 7 USD per user a month above that | HIGH (free plan) / LOW (paid price) | [12][13][90] |
| robots.txt | Do not also block the host in robots.txt: a blocked page is never re-crawled, so the `noindex` is never seen | LOW | [10][11] |
| Preview hostnames on WSM's own domain | **Not found** | - | - |

Access makes each viewer log in (unverified, from general knowledge), so it suits the two founders, not a prospect opening a link after a cold call.

### 1.5 Commercial use and client sites

- No extract showed a ban on commercial sites on Cloudflare's free plan (unlike Vercel). Cloudflare publishes a **Self-Serve Agency Partner Agreement** for agencies that provide its services to their customers, and it covers the Free, Pro and Business plans [14]. MEDIUM.
- That agreement is reported to prohibit "white label" use of the services, and the general agreement is reported to bar collecting card data on a property that receives free services [14][15]. LOW (truncated extracts). WSM sites take no card data (D-37), but both documents must be read in full.

## 2. Astro

| Point | Finding | Confidence | Source |
|---|---|---|---|
| Current version | 7.4.14, released 1 December 2026 | HIGH | [31][32] |
| Astro 7.0 | Released 22 June 2026; Rust compiler, Rust pipeline for Markdown and MDX, Vite 8 | MEDIUM | [33][34] |
| Astro 7.4 | 15 October 2026; adds `astro build --timings` and separate image services for pre-rendered and on-demand pages | LOW | [32][34] |
| Cloudflare | The company behind Astro has been part of Cloudflare since January 2026 | MEDIUM | [35] |
| i18n routing, image optimisation, monorepo | **Not covered by the search.** Built-in locale routing and build-time image processing with Sharp have been part of Astro for several major versions (unverified, from general knowledge) | - | - |

For many small sites: pin one Astro version for the whole repository, and use `--timings` to watch which sites and images dominate build time.

## 3. Alternatives (comparison row only)

| Platform | Free tier for a client's business site? | Paid entry | Confidence | Source |
|---|---|---|---|---|
| **Cloudflare** | No ban found; agency terms cover the Free plan | Workers Paid 5 USD a month | MEDIUM | [14][19] |
| Vercel | No. Hobby is "non-commercial personal use only". One source says the fair-use page dropped that section on 12 November 2026 while the terms still say it | Pro: 20 USD a month, one seat, 20 USD usage credit | MEDIUM | [36][37][38] |
| Netlify | Reported yes. Free = 300 credits a month, hard stop, no top-up | Personal 9 USD (1,000 credits); Pro 20 USD (3,000 credits, unlimited seats since 14 April 2026) | MEDIUM-LOW | [39][40][41] |
| GitHub Pages | Terms **not found** in the search. GitHub's documentation says Pages is not meant as free hosting for running an online business (unverified, from general knowledge) | - | - | - |
| Duda (white-label builder) | No free tier | Agency 52 USD a month on annual billing (69 monthly), 4 sites included; each further site 17 USD a month or 168 USD a year; white-label branding needs the 149 USD plan | HIGH for extra-site price, MEDIUM for plan prices | [42][43][44] |

Duda costs about 14 USD (roughly 155 kr) per site per month, a quarter of a 595 kr fee, before any work is done.

## 4. Forms without a server

**E-mail delivery**

| Provider | Free quota | First paid step | Confidence | Source |
|---|---|---|---|---|
| Cloudflare Email Service | Workers Free (since 24 November 2026): only to addresses verified in the account. Workers Paid: 3,000 a month included, then 0.35 USD per 1,000. Beta status unclear | 5 USD a month (Workers Paid) | MEDIUM-LOW | [25][26][27] |
| Resend | 3,000 a month, 100 a day | 20 USD for 50,000 | MEDIUM | [45][46] |
| Postmark | 100 a month | 15 USD for 10,000 | MEDIUM | [46][47] |
| Brevo | 300 a day | 9 USD for 5,000 | MEDIUM | [45][46] |
| Mailjet | 6,000 a month, 200 a day | 9 USD for 8,000 | MEDIUM-LOW | [45][46] |
| Amazon SES | Sources conflict (3,000 a month for new accounts, or a credit instead) | 0.10 USD per 1,000 | LOW | [45][46] |

Figures were checked by their sources between May and August 2026. **EU data location was not found for any provider.**

**Turnstile:** free plan = up to 20 widgets, 10 hostnames per widget, unlimited challenges, no "any hostname" widget; Enterprise = unlimited widgets, 200 hostnames each [23][24]. HIGH.

**Ready-made form back-ends (free tiers):** Formspree 50 submissions a month; Web3Forms 250 a month; Basin 50 a month on one form (an older page says 100) [48][49][50]. LOW (one comparison site, November 2026). Paid prices: **not found**. At 10 messages per site a month, 200 sites send 2,000 messages - one shared Worker with Resend, Brevo or Mailjet stays inside the free quota, while a per-form service does not.

## 5. Analytics without cookies

| Tool | Stores or reads on the device? | Price | Confidence | Source |
|---|---|---|---|---|
| Cloudflare Web Analytics | Cloudflare says it uses no cookies and no localStorage and does not fingerprint by IP address or user agent. Works on sites outside Cloudflare through a script | Free; limits on sites or traffic not found | HIGH for the vendor's statement | [28][29] |
| Plausible | - | From 9 USD a month for 10,000 page views, about 19 USD at 100,000; no free plan | LOW | [51][52] |
| Fathom | - | About 15 USD a month for 100,000 page views, up to 50 sites; further 50-site packs 10 USD | LOW | [51][54] |
| Simple Analytics | - | Free plan for up to 5 sites with 30 days of history; paid about 20 USD a month (sources say 9-20) | LOW | [51][52] |
| Umami | - | Cloud Hobby 0 USD: 100,000 events, 1 site (December 2026); Pro about 20 USD for 1 million events; self-hosting free | LOW | [52][53] |

An independent review notes that Cloudflare's privacy policy still allows logging visitors' IP addresses and that the beacon's domain may sit on tracker block lists [30]. MEDIUM.

Against R13 Q12: the Swedish rule bites when something is stored on or read from the device. By Cloudflare's own description nothing is stored. Whether a script that only sends a beacon counts as "reading" has no PTS statement (R13 lists it as unchecked). **What server-side counts alone can give was not found**; request counts for domains whose DNS runs through Cloudflare exist in the dashboard (unverified, from general knowledge).

## 6. Domains and DNS

| Registrar | .se price per year | Reseller / API | Confidence | Source |
|---|---|---|---|---|
| Loopia | Renewal **329 kr excl. moms (411.25 incl.) from 29 December 2026**. Comparison sites: 6 kr the first year, then 361 kr | XML-RPC API with a reseller zone: `orderDomain` orders a domain to a **customer's** account; `createNewAccount` creates the customer account and registers the domain in one call | HIGH | [55][56][58][59][60] |
| Inleed | 223 kr (moms status unclear; one extract mentions 111 kr, possibly a first-year price) | Not found | LOW | [56][57] |
| Hostup | 211 kr at renewal, lowest in the comparisons | Not found | LOW | [56][57] |
| Name ISP | Not found | Reseller programme with a JSON API, DNS and DNSSEC; .se not explicitly confirmed | MEDIUM | [61][62] |
| GleSYS | No .se price in the comparison table | Not found | LOW | [57] |
| one.com, Websupport/Binero | Not found | Not found | - | - |
| Cloudflare Registrar | **.se reported as not supported** by third-party lists; Cloudflare's own list (400+ endings) did not settle it | - | LOW-MEDIUM | [63][64][65] |

The finance model's 150 kr a year per domain is below every renewal price found.

## 7. Business e-mail (the paid extra in D-15)

| Product | Price per month | Confidence | Source |
|---|---|---|---|
| Microsoft 365 Business Basic | **66.91 kr per user, excl. moms**, paid yearly | HIGH | [69] |
| Google Workspace Business Starter | 76.50 kr per user on a yearly plan, 91.70 kr flexible; moms status not clear; help page about 3.5 months old | MEDIUM | [70][71] |
| Loopia e-mail package | From 79 kr excl. moms (98.75 incl.) for up to 5 addresses and from 25 GB; 89 kr on a 12-month term at renewals from 29 December 2026 | HIGH | [55][72] |
| Microsoft 365 through Loopia | From 109 kr per account excl. moms | MEDIUM | [72] |
| one.com, Inleed | Not found | - | - |

## 8. Tools the build depends on

| Tool | Finding | Confidence | Source |
|---|---|---|---|
| GitHub Free | Private repositories with 2,000 Actions minutes a month and 500 MB of artefact storage. One source says the allowance has been a dollar amount since 28 October 2026 (12 USD on Free, 18 USD on Team) | MEDIUM-LOW | [73][74][75] |
| GitHub Team | 4 USD per user a month; 3,000 minutes | MEDIUM | [75][89] |
| Extra Linux minutes | 0.006 USD a minute | LOW | [89] |
| Claude plans | Free has no Claude Code. Pro 20 USD a month (17 on annual billing); Max 100 USD; Ultra 200 USD (replaced "Max 20x" on 30 October 2026); Team from 20-25 USD per standard seat, 100-125 USD premium. Pricing page said to be read 9 December 2026 | MEDIUM-LOW | [76][77][78] |
| Claude terms | Consumer terms cover "individual use" of Free, Pro and Max, Claude Code included; commercial terms cover the API, Team and Enterprise. Running Claude Code inside your own product needs the commercial terms | HIGH | [79][80] |
| UptimeRobot Free | 50 monitors, 5-minute interval. Commercial use: sources conflict (barred since October 2024 versus allowed under the May 2026 terms) | HIGH (limits), LOW (terms) | [81][82][83] |
| Better Stack Free | 10 monitors and 10 heartbeats | LOW | [82] |
| Cloudflare health checks | Not found | - | - |

## 9. Webshops (D-17)

Shopify (359 kr a month, 269 on annual billing) and Quickbutik (from 199 kr) are in R08. New here:

- **Stripe, Sweden:** 1.5 % + 1.80 kr for a standard EEA card; 2.5 % for UK cards; 3.15-3.25 % for other international cards; no monthly or set-up fee; Checkout and Payment Links are included [84][85]. MEDIUM (Swedish accounting guides, 2026).
- **Not found:** a third Swedish platform's price, Swish for businesses, Snipcart.

## 10. Booking embeds (D-37)

| Platform | Embed or link | Cookies set by the embed | Confidence | Source |
|---|---|---|---|---|
| Bokadirekt | A booking button can be embedded on the business's own site at no extra cost | Not found | HIGH (vendor page) | [86] |
| BokaMera | A ready widget places the booking page on an existing site; free tier 50 bookings a month, 2 services, 1 administrator | Not found | HIGH (vendor page) | [87] |
| Timma | No widget found; described as marketplace plus salon system, with its own website as an add-on | Not found | LOW | [88] |
| Boka.se | Said to connect to the business's own site; no embed details | Not found | LOW | [88] |

## 11. Cost per site per month

Assumptions, all of them:

- 1 USD = 11 kr (assumed).
- WSM pays the .se fee. Low case 223 kr a year (Inleed, moms status unclear [56]); high case 329 kr excl. moms (Loopia from 29 December 2026 [55]).
- Workers Paid (5 USD) from the first live site, as the verdict recommends; static hosting itself is free [2][19].
- 10 form messages per site per month through one shared Worker; 2,000 messages at 200 sites fit the 3,000 included or free [25][45].
- Turnstile and Cloudflare Web Analytics cost nothing [23][28].
- Monitoring: UptimeRobot Free up to 50 monitors [81]; above that WSM's own scheduled check (a paid plan's price was not found).
- GitHub Free at 10 and 50 sites; at 200 either Free or Team for two users (8 USD) [75].
- Claude: two Max subscriptions at 100 USD each, a fixed cost shown separately [76]. With two Pro subscriptions it is 440 kr instead of 2,200 kr.

| kr per month | 10 sites | 50 sites | 200 sites |
|---|---|---|---|
| Domains | 186-274 | 929-1,371 | 3,717-5,483 |
| Cloudflare (Workers Paid) | 55 | 55 | 55 |
| Form e-mail, Turnstile, analytics | 0 | 0 | 0 |
| Monitoring | 0 | 0 | 0 (own check) |
| GitHub | 0 | 0 | 0-88 |
| **Total** | **241-329** | **984-1,426** | **3,772-5,626** |
| **Per site** | **24.10-32.90** | **19.70-28.50** | **18.90-28.10** |
| Per site without the domain | 5.50 | 1.10 | 0.30-0.70 |
| Claude, 2 x Max (fixed, not per site) | 2,200 | 2,200 | 2,200 |
| Per site including Claude | 244-253 | 64-73 | 30-39 |

The architecture's goal of "under 20 kr per live site, domain included" is met only from about 50 sites with a low-cost registrar, or when the customer pays the domain fee. The finance model's 40 kr per live site holds from 10 sites.

## 12. Hard limits, in the order WSM meets them

| # | Limit | Met at | What to do |
|---|---|---|---|
| 1 | Bare domain cannot be pointed at Cloudflare from outside DNS [5][6] | The first customer with an existing domain | `www` as the main address plus a redirect, or move DNS to Cloudflare |
| 2 | Cloudflare e-mail on the free plan reaches only verified addresses [26] | The first live contact form | Workers Paid, or an outside provider's free tier |
| 3 | 500 Cloudflare builds a month, one at a time [17] | About 25-50 sites if Cloudflare builds each site (our estimate: a shared change rebuilds every site) | Build in GitHub Actions and upload finished files |
| 4 | 50 free uptime monitors [81] | 50 sites | Own scheduled check, or pay |
| 5 | 50 free Access users [12] | Never, if Access is used by founders only | Do not put prospects behind Access |
| 6 | 100 Pages projects or 100 Workers [1][2] | About 90-100 sites; much sooner if every demo is its own project | All demos in one project; Workers Paid gives 500 |
| 7 | 100 included custom hostnames (Cloudflare for SaaS) [7] | 100 sites on outside DNS | 0.10 USD each after that |
| 8 | Turnstile: 20 widgets x 10 hostnames [23] | 200 sites | Plan a honeypot-and-timing check as the fallback; the vendor's answer is Enterprise |
| 9 | 2,000 GitHub Actions minutes [73] | Roughly 150-250 sites (our estimate at about 2 minutes per site build) | GitHub Team, or rebuild only what changed |
| 10 | 3,000 e-mails a month, 100 a day, on a free e-mail tier [45] | About 300 sites at 10 messages each; busy days sooner | Paid tier (20 USD at Resend) |
| 11 | 500 Workers on the paid plan [2] | 500 sites | One Worker serving many sites |

## 13. Verdict

**Keep the proposed stack: Astro 7, TypeScript, pnpm, one repository, GitHub Actions, Cloudflare.** Nothing found forces a redesign. Change four things:

1. **Make `www.foretag.se` the main address and treat the bare domain as a redirect** whenever the customer's DNS stays where it is. Where the domain is new, or the customer agrees, put the DNS on Cloudflare and both addresses work.
2. **Deploy customer sites to Pages for now, by uploading finished files from GitHub Actions**, because Pages is the only one of the two products with a documented route for a hostname on outside DNS. Keep the deploy script product-neutral and plan the move to Workers (with custom hostnames) before about 80 sites.
3. **Put all prospect demos in one project** on WSM's own domain, each in an unguessable folder, with WSM's own `noindex` header and meta tag. Do not rely on Cloudflare's default, which covers previews only.
4. **Budget Workers Paid (5 USD a month) from the first live site** - it lets the forms Worker e-mail any address - and correct the domain cost in the finance model.

## What this means for us

1. **D-48 needs a second sentence.** "WSM changes only the website records" is achievable only for `www`. Rewrite it as: `www` is the main address; the bare domain redirects; name servers move only with the customer's written yes and a full copy of the zone. Test this once with a real .se domain at Loopia before the pilot: `www` CNAME to Pages, 301 at Loopia, and what `https://foretag.se` does.
2. **D-35: record the product choice and the limits.** Pages now, Workers later; 100 projects; 500 builds; build in GitHub Actions (architecture T-7 stands).
3. **D-20 and D-41: the demo rules must live in WSM's own code.** One demo project, random folder, `noindex` header, no robots.txt block, expiry after 21 days. Access is for founders' previews only.
4. **D-11 and D-14: decide who pays the domain.** At 223-329 kr a year it is the whole per-site cost. Our recommendation: the customer is the holder and pays the registrar directly for an existing domain; WSM pays and includes it for a new one. A Loopia reseller account fits "registered in the customer's name" through its API; ask Loopia for reseller prices before choosing.
5. **Forms: one shared Worker, mail sent from WSM's own domain with the visitor as reply-to.** That needs one sending domain, never touches a customer's mail records (D-48), and stays inside 3,000 messages a month to about 300 sites. Candidates: Cloudflare's own e-mail service (needs Workers Paid; beta status unclear) or Resend's free tier. Read the provider's EU-location terms before choosing; they were not found.
6. **Analytics: do not buy any.** Turn on Cloudflare Web Analytics only for customers who ask, name it in the privacy text, and add no banner while R13 Q12 stays as it is. Revisit if PTS says otherwise.
7. **D-15 e-mail extra: do not resell mailboxes.** The customer buys Microsoft 365 Business Basic (66.91 kr) or, with two to five addresses and a Loopia domain, Loopia's package (79-89 kr); WSM charges the 900 kr set-up.
8. **D-37 booking: a button that opens the booking page is the default** for all four platforms. Embed Bokadirekt or BokaMera only on request and load it on click, because their cookies were not checked.
9. **D-34 and D-33: choose the Claude plan on terms, not only price.** Two individual Pro or Max plans sit under consumer terms worded for "individual use"; a Team plan sits under commercial terms. Read both before the HB is registered; if in doubt, take Team.
10. **D-17 webshops:** for a handful of products, Stripe Payment Links at 1.5 % + 1.80 kr with no monthly fee is the light option; anything with a cart goes to Shopify or Quickbutik (R08).
11. **Read Cloudflare's agency terms once** (the "white label" clause) before the first customer site.

## Open questions for the founders

1. Is `www.foretag.se` as the main address acceptable, or must the bare domain be the main one - which means moving each customer's DNS to Cloudflare?
2. Who pays the yearly .se fee: WSM (19-27 kr per site per month) or the customer?
3. Will you move a customer's name servers when they agree in writing, as a second standard route beside D-48?
4. Claude: two individual subscriptions or one Team plan under commercial terms? Pro or Max level?
5. Do customers get visitor numbers in version 1, or only a count of form messages and calls?
6. Should WSM open a registrar reseller account now, or register each new domain by hand until about 20 customers?
7. Is 5 USD a month for Workers Paid approved from the first live site?

## Not researched

All 30 searches were used. Still open:

- Whether uploads from CI count against Pages' 500 builds; whether the Pages 100-project limit can be raised; preview hostnames on WSM's own domain; certificates for two-level hostnames.
- Whether Loopia's 301 redirect needs a paid product and works on `https://`; the same for other registrars.
- EU data location and data-processing terms of every e-mail provider; paid prices of Formspree, Web3Forms and Basin.
- GitHub Pages terms; Astro's i18n and image documentation for version 7; monorepo build times.
- .se prices at one.com, Websupport/Binero, GleSYS and Name ISP; reseller price lists; whether Cloudflare Registrar sells .se.
- Mailbox prices at one.com and Inleed.
- Better Stack's own pricing page; Cloudflare health checks; UptimeRobot's current terms on commercial use and its paid price.
- A third Swedish shop platform; Swish for businesses; Snipcart.
- Cookies set by each booking widget; Timma and Boka.se embed options.
- What Cloudflare's dashboard shows from server-side counts for a Pages site on outside DNS.
- A sourced USD/SEK rate.

## Sources

1. https://developers.cloudflare.com/pages/platform/limits/ - Cloudflare Pages limits (official).
2. https://developers.cloudflare.com/workers/platform/limits/ - Cloudflare Workers limits (official).
3. https://developers.cloudflare.com/workers/platform/pricing/index.md - Workers pricing (official).
4. https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/index.md - Workers Builds limits and pricing (official; figures read through [17][19]).
5. https://developers.cloudflare.com/pages/configuration/custom-domains/ - Pages custom domains (official).
6. https://developers.cloudflare.com/workers/configuration/routing/custom-domains/ - Workers custom domains (official).
7. https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/plans/ - Cloudflare for SaaS plans (official).
8. https://developers.cloudflare.com/pages/configuration/preview-deployments/ - Pages preview deployments (official).
9. https://github.com/LivingIT/beautyincode.se/issues/1305 - GitHub issue: preview deployments can be indexed.
10. https://gibbok.github.io/myvar/cloudflare/prevent-duplicate-content-cloudflare-pages/ - Guide: X-Robots-Tag on Cloudflare Pages.
11. https://dev.to/ismailfarooq9/3-seo-bugs-a-nextjs-app-on-cloudflare-pages-ships-by-default-and-how-we-fixed-them-35g6 - Developer write-up on pages.dev indexing.
12. https://www.cloudflare.com/plans/sase-zero-trust.md - Cloudflare Zero Trust plans (official).
13. https://blog.cloudflare.com/teams-plans - Cloudflare blog: 50 free Access seats.
14. https://www.cloudflare.com/agency-terms/ - Self-Serve Agency Partner Agreement.
15. https://www.cloudflare.com/sv-se/terms - Self-Serve Subscription Agreement.
16. https://dev.to/rickcogley/cloudflare-pages-vs-workers-in-2026-migration-guide-ka7 - Pages versus Workers, 2026 migration guide.
17. https://temps.sh/blog/cloudflare-pages-free-tier-limits-2026 - Pages free-tier limits and paid plans, 2026.
18. https://orangecloud.report/guides/pages-or-workers/ - Pages or Workers for a new site.
19. https://www.widgetexamples.com/deploy/cloudflare-workers-static-site - Static site on Workers: builds and paid plan.
20. https://freetier.wiki/services/cloudflare-pages/ - Pages free-tier summary.
21. https://www.cloudhim.com/cloudflare/cloudflare-workers-free-plan-limits - Workers Free limits.
22. https://mecanik.dev/en/posts/cloudflare-pages-vs-workers-which-to-use-in-2026/ - Pages versus Workers comparison.
23. https://developers.cloudflare.com/turnstile/plans/ - Turnstile plans (official).
24. https://developers.cloudflare.com/turnstile/additional-configuration/hostname-management/index.md - Turnstile hostname management (official).
25. https://www.sequenzy.com/pricing/cloudflare-email - Cloudflare e-mail pricing summary.
26. https://appcoding.com/cloudflare-email-sending-comes-to-the-workers-free-plan-for-verified-addresses-only/ - E-mail sending on Workers Free, November 2026.
27. https://whichdevtool.com/tools/cloudflare-email-service/ - Cloudflare Email Service pricing and status.
28. https://www.cloudflare.com/web-analytics/ - Cloudflare Web Analytics product page.
29. https://blog.cloudflare.com/free-privacy-first-analytics-for-a-better-web/ - Cloudflare launch post, 2020.
30. https://www.ctrl.blog/entry/review-cloudflare-analytics/ - Independent privacy review.
31. https://docs.astro.build/en/upgrade-astro/ - Astro upgrade page (official).
32. https://astrobuild.eu/en/releases - Astro release feed.
33. https://happas.jp/blog/en/post/1142/ - Astro 7.0 review.
34. https://komalnakrani.com/blog/astro-version-history/ - Astro version history.
35. https://rocket-monkeys.com/en/blog/why-astro/ - Astro 7 and Cloudflare.
36. https://convika.com/compare/vercel-hobby-commercial-use/ - Vercel Hobby fair use.
37. https://upfynd.com/blog/vercel-hobby-commercial-use-free-tiers - Which free tiers allow commercial use.
38. https://temps.sh/blog/vercel-pricing-complete-guide-2026 - Vercel pricing 2026.
39. https://spacefast.com/guides/netlify-pricing-explained/ - Netlify credits explained.
40. https://strictthemes.com/guides/netlify-pricing/ - Netlify pricing 2026.
41. https://tiiny.host/blog/netlify-pricing/ - Netlify plans and credits.
42. https://www.duda.co/plans - Duda plans (official).
43. https://toolradar.com/tools/duda/pricing - Duda price tracker.
44. https://www.vendasta.com/blog/duda-pricing/ - Duda pricing, reseller view.
45. https://freetier.co/articles/free-email-sending-tiers-2026 - Free e-mail sending tiers 2026.
46. https://unspam.email/articles/transactional-email-services - Transactional e-mail prices.
47. https://dreamlit.ai/blog/best-transactional-email-services - Transactional e-mail comparison.
48. https://splitforms.com/blog/formspree-vs-web3forms - Formspree versus Web3Forms.
49. https://splitforms.com/blog/formspree-vs-basin - Formspree versus Basin.
50. https://splitforms.com/formspree-free-plan-limits - Formspree free-plan limits.
51. https://gdpranalytics.com/comparison-of-pricing-models-for-plausible-fathom-simple-analytics-and-umami/ - Analytics pricing compared.
52. https://apiscout.dev/guides/plausible-vs-umami-vs-fathom-analytics-2026 - Plausible, Umami, Fathom 2026.
53. https://ecommerceparadise.com/plausible-alternatives/ - Plausible alternatives, December 2026.
54. https://www.wplegible.com/blog/fathom-analytics-alternatives/ - Fathom pricing and alternatives.
55. https://support.loopia.se/wiki/nya-priser-fran-29-december-2026/ - Loopia: new prices from 29 December 2026 (official).
56. https://denna.se/nyheter/domankostnad-se-2026 - .se price comparison 2026.
57. https://webbhotelldirekt.se/webbhotell-och-doman/ - .se cost after the first year.
58. https://www.loopia.se/api/orderdomain/ - LoopiaAPI: orderDomain (official).
59. https://loopia.se/api/createnewaccount - LoopiaAPI: createNewAccount (official).
60. https://www.loopia.se/api/ - LoopiaAPI overview (official).
61. https://web.nameisp.com/en/reseller/ - Name ISP reseller programme.
62. https://web.nameisp.com/en/reseller/api/ - Name ISP API.
63. https://developers.cloudflare.com/registrar/top-level-domains/ - Cloudflare Registrar supported endings (official).
64. https://www.best-domain-registrars.com/countries/sweden/ - .se registration guide.
65. https://tld.expert/se - .se overview.
66. https://www.loopia.se/loopiadns/ - LoopiaDNS (official).
67. https://support.loopia.se/wiki/domankonfiguration/ - Loopia domain configuration (official).
68. https://www.sweclockers.com/forum/trad/1278939-loopias-ompekning-av-dns-hur-funkar-det - Forum thread on pointing a root domain at Loopia (old).
69. https://www.microsoft.com/sv-SE/microsoft-365/business/microsoft-365-plans-and-pricing - Microsoft 365 business prices, Sweden (official).
70. https://workspace.google.com/intl/sv/landing/partners/referral/gws2/ - Google Workspace Swedish price page.
71. https://knowledge.workspace.google.com/admin/billing/compare-flexible-and-annual-fixed-term-payment-plans - Google Workspace payment plans.
72. https://www.loopia.se/epost/ - Loopia e-mail (official).
73. https://cicdcalculator.com/github-actions-free-tier - GitHub Actions free tier.
74. https://latchkey.dev/learn/cost/github-actions-pricing-explained - GitHub Actions allowances 2026.
75. https://justinmckelvey.com/blog/github-pricing - GitHub plans 2026.
76. https://costgoat.com/pricing/claude - Claude plans, December 2026.
77. https://www.morphllm.com/claude-code-pricing - Claude Code pricing.
78. https://automatonagency.com/insights/claude-team-plan - Claude plans compared.
79. https://anthropic.com/legal - Anthropic legal hub: which terms cover which plan (official).
80. https://code.claude.com/docs/en/legal-and-compliance.md - Claude Code legal and compliance (official).
81. https://uptimerobot.com/pricing/ - UptimeRobot pricing (official).
82. https://delavo.de/en/uptimerobot-review/ - UptimeRobot review 2026.
83. https://realuptime.io/blog/uptimerobot-free-plan-limits - UptimeRobot free-plan limits.
84. https://ekonomipiloten.se/guider/betalningar/stripe-foretag-guide - Stripe prices for Swedish companies 2026.
85. https://astrid.so/guider/bokforing/bokfora-stripe - Stripe fees in Swedish bookkeeping 2026.
86. https://business.bokadirekt.se/ - Bokadirekt for businesses (official).
87. https://bokamera.se/ - BokaMera (official).
88. https://halsoresurs.se/bokningssystem-for-massorer/ - Booking systems for massage therapists.
89. https://cicdcost.com/github-actions-pricing - GitHub Actions per-minute rates.
90. https://controld.com/blog/cloudflare-zero-trust-pricing/ - Cloudflare Zero Trust pricing guide (third party).
