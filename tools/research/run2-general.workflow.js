export const meta = {
  name: 'research-run-2',
  description: 'Research run 2: what each trade needs on its site (R03), tech stack prices and terms (R04), operations and tools at Swedish prices (R06), AI site builders (R07); then a fact-check of R08, R09 and R14, and a completeness critic across all reports',
  phases: [
    { title: 'Research', detail: '4 researchers with hard search caps (22-30 each)' },
    { title: 'Verify', detail: '1 sceptic, hard cap 45 searches: the figures WSM relies on in R08, R09 and R14' },
    { title: 'Critique', detail: 'completeness critic across all reports (no searches)' },
  ],
}

const ROOT = '/home/user/Showcasewebsite2.0'
const DIR = `${ROOT}/docs/research`

const context = (cap) => `
CONTEXT (read carefully)
WSM is two founders in TYRESO (south-east of Stockholm, Sweden). They sell done-for-you websites to local small businesses with 0-9 employees of every kind. They sell by OUTBOUND contact: they phone a business (or e-mail a limited company) and propose a website design already made for it. There is NO template catalogue and customers get no CMS: WSM builds, hosts and maintains each site and makes changes when the owner sends a message. Sites are coded static sites built with AI assistance (Claude Code); the working proposal is Astro + TypeScript on Cloudflare, one git repository with shared building blocks, three internal starter kits (salon/barber, restaurant/cafe, trades/local services) and one folder per customer. Booking, ordering and payments are linked or embedded, never built. Price list excl. moms: plan A 4,900 kr start + 595 kr/month (lead offer), plan B 995 kr/month, plan C 12,900 kr one-off; no binding period; a 14-day right to cancel. A handelsbolag is being registered; outreach starts with a small pilot in December 2026 and at full pace on 11 January 2027. Budget before revenue: 5,000-25,000 SEK. Sweden only. Today is December 2026.

READ FIRST: ${ROOT}/docs/decisions.md (49 decisions, D-01 to D-49). Earlier research already covers Swedish competitor prices (R08), the Swedish market (R09), company law and tax (R10), outreach rules and payments (R11), the demo-first sales method (R12), fifteen checked legal facts (R13) and the local market (R14) - all in ${DIR}/. Read the "Key takeaways" of the ones your topic touches and DO NOT repeat their work.

HOW TO RESEARCH
- Load web search: ToolSearch with query "select:WebSearch". Mode "standard" by default, "extended" for exact prices, limits and terms. Search in Swedish where the subject is Swedish. Direct page fetching (curl/wget) is BLOCKED - rely on search extracts.
- HARD SEARCH LIMIT: AT MOST ${cap} WebSearch calls. The allowance is shared with other agents - if you overspend, another report gets nothing. Plan the searches before you start, put the questions that decide something first, and count as you go. If the tool answers that the search budget is used up, STOP searching at once and write the report from what you have, listing what is missing under "Not researched (search allowance ran out)".
- NEVER invent a number, a company, a product, a limit or a URL. Every price, limit and factual claim needs a source URL beside it. "Not found" is a useful result. Anything from general knowledge is marked "(unverified, from general knowledge)". Label confidence: HIGH = the vendor's or authority's own page; MEDIUM = reputable independent publication; LOW = vendor blog, comparison site, forum or a single unconfirmed source. Say how old each figure is. Prices in SEK where a Swedish price exists, otherwise in the currency charged; say whether moms is included.
- Do not run git commands. Write only the one report file you are given.

OUTPUT
1. Write a well-structured Markdown report in ENGLISH (about 1,500-3,000 words; tables wherever options or prices are compared) to the exact path given below. Start with an H1 title, the line "_Research snapshot: December 2026. Not yet independently fact-checked._", a short "Method and limits" note (how many searches; figures read from search extracts), then "Key takeaways", the detailed sections, "What this means for us" (concrete, opinionated recommendations for these two founders, each tied to a decision ID where one applies), "Open questions for the founders", "Not researched", and "Sources" (numbered URLs with one-line descriptions).
2. Then return the structured result.
`

const TOPICS = [
  {
    key: 'tech-stack',
    cap: 30,
    file: '04-tech-stack-and-delivery.md',
    brief: `TOPIC (R04): the technology stack - current prices, limits and terms for what WSM proposes to build on. The founders start building next week, so check the things that would force a redesign if wrong.
1. Hosting static sites on Cloudflare in December 2026: is Pages still the product to start on or has it been folded into Workers static assets; free-plan limits that matter with one project per customer site (number of projects per account, builds per month, concurrent builds, custom domains per project, bandwidth/requests, file-count and file-size limits); whether commercial use and hosting sites for clients are allowed on the free plan; what the paid plan costs and adds. How preview deployments work: are *.pages.dev previews indexed by search engines, can a preview be password-protected or restricted on the free plan (Cloudflare Access free tier), custom preview hostnames on WSM's own domain.
2. Astro in December 2026: current major version, its relationship to Cloudflare, i18n routing, image optimisation on a static build, anything that matters for a monorepo with many small sites (pnpm workspaces, build time).
3. Alternatives, briefly, only for the comparison row: Vercel (is commercial use allowed on the free tier?), Netlify (current free tier and credit pricing), GitHub Pages (commercial-use terms), and one white-label builder (Duda agency pricing per site).
4. Forms without a server: Cloudflare Workers/Pages Functions free limits; transactional e-mail providers with a free tier and EU data location (Resend, Postmark, Brevo, Mailjet, Amazon SES - price and free quota); Cloudflare Turnstile cost; ready-made form back-ends (Formspree, Web3Forms, Basin) and their prices.
5. Analytics without cookies: Cloudflare Web Analytics (does it store or read anything on the device - relevant to the Swedish cookie rule in R13 Q12), Plausible, Fathom, Simple Analytics, Umami - prices; what can be had from server-side counts alone.
6. Domains: which registrars sell .se and let an agency manage a domain that is registered in the CUSTOMER's name (Loopia, Inleed, GleSYS, Websupport/Binero, Name ISP, one.com, and whether Cloudflare Registrar supports .se) - price per year, whether there is a reseller or partner programme or API; DNS hosting options when the customer's domain stays at its registrar (pointing A/CNAME records only, D-48).
7. E-mail for the paid extra "business e-mail set-up": Google Workspace and Microsoft 365 prices in SEK per user, and Swedish low-cost mailboxes (Loopia, one.com, Inleed) - what WSM would actually resell or set up.
8. The tools the build depends on: GitHub plan needed for private repositories and Actions minutes; Claude subscription plans that include Claude Code (prices, and whether commercial use is permitted); an uptime monitor with a free tier (UptimeRobot, Better Stack, Cloudflare health checks) and its limits.
9. For the "webshop by separate quote on a hosted platform" rule (D-17): what Shopify, Quickbutik and one more Swedish platform cost per month in SEK, and lighter options for a shop that sells a handful of products (Stripe Payment Links, Swish, Snipcart).
10. Booking embeds: do Bokadirekt, Timma, BokaMera and Boka.se offer an embeddable widget or only a link, and do their widgets set cookies?
Finish with (a) a cost-per-site-per-month table at 10, 50 and 200 customer sites for the proposed stack, with every assumption stated; (b) a list of hard limits WSM will hit first and at how many sites; (c) a clear verdict: keep the proposed stack, or change something - and what.`,
  },
  {
    key: 'trades-site-needs',
    cap: 22,
    file: '03-what-each-trade-needs.md',
    brief: `TOPIC (R03): what each kind of local business needs on its website - the input for WSM's three starter kits and for the first sentence of each sales call. Market sizes are already in R09 and R14; do not repeat them. Tyreso's mix: business services 26 %, construction and trades 24 %, retail trade 11 %.
For each of these trades: (1) tradespeople - painters, electricians, plumbers, carpenters, roofers, ground works; (2) hair, barber, beauty, nails; (3) restaurants, cafes, pizzerias, takeaway; (4) car workshops and tyre shops; (5) cleaning and home services; (6) small clinics - dentists, physiotherapists, chiropractors, foot care; (7) independent shops - florists, clothing, gifts; (8) accountants, consultants and other one-person service firms; (9) gyms, personal trainers, yoga; (10) driving schools and tutors - give:
- the pages and sections a customer of that trade expects, and the one action the site must make easy (book, call, get a quote, order, find the way);
- the Swedish tools and platforms the trade already uses and how a site should connect to them: booking (Bokadirekt, Timma, BokaMera, Boka.se), table booking and ordering (Caspeco, Trivec, Qopla, Weiq, Foodora, Wolt, TheFork/Bokabord), lead sites for trades (Offerta, Servicefinder, Hantverkarguiden, Brabyggare, Anbudsborsen, Reco) and what they charge per lead or per month, ROT and RUT presentation, journal/booking systems for clinics (Kaddio, SwipeCare, Muntra, MyDesk), driving-school systems;
- any legal or trade-specific content the site must or should show (for example a clinic's caregiver information, a restaurant's allergen note, F-skatt and insurance for trades, authorisations such as Elsakerhetsverket registration for electricians or Sakervatten for plumbers, traffic-school permit) - with the source;
- what a good Swedish example looks like (name one or two real small-business sites or agency showcases per trade if findable);
- the hook for a sales call: what an owner in that trade loses without a proper site (cite evidence where it exists - e.g. what lead sites charge, platform commission, share of customers who search before choosing), and the objection most typical for the trade;
- the best time of day and of year to reach the owner, if any source says.
Then: a specification for each of the three starter kits (salon/barber, restaurant/cafe, trades/local services) - sections in order, the data fields a prospect file needs so that a one-page draft can be produced in ten minutes, which fields can be filled from public facts (name, address, phone, opening hours, services, prices - never photos, logos or review texts, D-41) and which need the owner; and a ranking of which fourth and fifth kit to build next for Tyreso's mix (car workshops? cleaning? consultants?).`,
  },
  {
    key: 'operations-tools',
    cap: 25,
    file: '06-operations-and-tools.md',
    brief: `TOPIC (R06): the tools and routines a two-person Swedish web business needs in its first year, at current Swedish prices. R10 and R11 found only comparison-site prices for several of these; get the vendors' own figures.
1. Bookkeeping and invoicing for a handelsbolag with recurring monthly invoices: Fortnox, Bokio, Spiris (formerly Visma eEkonomi) and one newer option - the vendor's own current price for the plan that includes invoicing AND recurring/contract invoices (avtalsfakturering, aterkommande fakturor), whether e-invoice/Peppol and automatic reminders are included, bank connection. Which is cheapest for 40 monthly invoices?
2. Direct debit for monthly fees: how a small business gets autogiro (through its bank and Bankgirot, or through a provider such as Billecta, Fortnox, Kassavi or GoCardless) - set-up cost, monthly cost, per-payment cost, whether business payers can use it, how consent is collected. Card subscriptions through Stripe Billing: the surcharge on top of 1.5 % + 1.80 kr.
3. Business bank account for a newly registered handelsbolag: monthly or yearly fees at the big banks (SEB, Swedbank, Handelsbanken, Nordea) and at newer options (Lunar, Northmill, Qonto if available in Sweden, Revolut Business, Wise Business), how long opening takes and what documents are asked for, known delays for new companies; Bankgiro number cost; Swish Foretag cost.
4. Professional-indemnity insurance (konsultansvar, IT-konsultforsakring) for a small web agency: which insurers sell it online to a new two-person firm (Hiscox, If, Lansforsakringar, Trygg-Hansa, Svedea, Gjensidige, Protector via brokers), what is typically covered and excluded (does it cover an HB's partners personally? data breaches? copyright claims over images?), premium and excess if any figure is published; whether membership of Foretagarna or a union gives a cheaper group policy.
5. Foretagarna membership: current price for a two-person firm, and what is included that WSM needs (legal advice by phone, contract templates, insurance offers, debt-collection help).
6. Customer agreement and signature: is an e-mail "yes" enough in practice (R13 Q9 says an oral yes binds between businesses) - what Swedish e-signing services cost for a handful of contracts a month (Scrive, Oneflow, GetAccept, Verified, Assently, free tiers; BankID signing).
7. Data protection paperwork: free templates from IMY or other authorities for a register of processing activities, a legitimate-interest assessment and a data-processing agreement (personuppgiftsbitradesavtal) - name the template and where it is published.
8. Contact and pipeline tools: the cost of one shared Swedish mobile number or a virtual number (operators' business plans, Telavox, 46elks, Zadarma), a shared mailbox on WSM's own domain, and a CRM free tier that suits a 500-row local pipeline (HubSpot free, Pipedrive, Notion, Airtable) versus a spreadsheet - with the GDPR point of where the data is stored.
9. Support load: any published figures from small studios or care-plan providers on minutes of support per site per month, share of customers who ask for changes each month, and how they cap it; tactics that get content out of customers quickly.
10. Late payers in practice: what an invoicing program's built-in reminder and debt-collection service costs (Fortnox, Bokio, Spiris partners such as Visma Amili, Svea, Intrum) for small claims of 600-5,000 kr.
Finish with a recommended tool list for month 1 with its total monthly and one-off cost in SEK excl. moms, compared with the 3,000 kr/month fixed-cost assumption in the finance model, and a second list for "at 20 customers".`,
  },
  {
    key: 'ai-builders',
    cap: 25,
    file: '07-ai-builders-and-differentiation.md',
    brief: `TOPIC (R07): AI website builders in late 2026 - how much of WSM's market they take, and how WSM uses the same tools.
1. THREAT. What a Swedish small-business owner can get today from AI site builders, in Swedish, and at what price in SEK or as charged: Wix (AI site builder), Squarespace, GoDaddy Airo, Hostinger, one.com and Loopia's builders, Durable, 10Web, Framer AI, Canva websites, Shopify's AI tools, and general app builders (Lovable, v0, Bolt, Replit, Base44). For each: price, time to a published site, whether it writes usable Swedish, what still goes wrong for a local firm (generic text, no real photos, domain and e-mail set-up, booking link, Google profile, the owner's time). Swedish offers built on AI - R08 found EMS Design "AI START" at 4,995 kr, Klarhemsida from 79 kr/month and Norra Studio's AI sketch tool: find more of these and what they charge. Is anyone in Sweden sending AI-generated designs to businesses unasked at scale (tools such as ClaimSite, Skip the Pitch and similar - prices, and any sign of Swedish use)?
2. DEMAND. Evidence on whether AI and do-it-yourself builders reduce demand for done-for-you sites: surveys of small-business owners (who built their site, would they use AI, why not), market-size or revenue trends for web-design services 2024-2026, statements from web designers and agencies about price pressure, and what share of owners who start a builder site never publish it. Sweden first, then Europe and the US.
3. TOOL. Realistic numbers for WSM's own use of AI: published accounts of time per small site with AI coding agents; cost of the tools (Claude plans with Claude Code, alternatives); AI copywriting in Swedish from a short intake - quality reports; AI image generation for placeholders and its limits (EU AI Act transparency duties for AI-generated images, in force dates; Swedish marketing-law view of AI images that could mislead); AI answering services and chat widgets sold as add-ons to small firms in Sweden and what they cost; handling change requests with an AI agent and a human check.
4. POSITIONING. What owners still pay people for: evidence on trust, local presence, accountability, "I do not have time", and being findable on Google and in AI assistants (R09 notes about one in five Swedes uses AI instead of Google to find answers - what does a small site need so that AI assistants and Google describe the business correctly: structured data, consistent facts, an llms.txt-style file, Google Business Profile?). Give four or five positioning options for WSM with the customer each fits, the price it supports, and its main risk; recommend one primary and one fallback; and say what would have to be true for the business still to make sense in 2028.`,
  },
]

const RESEARCH_SCHEMA = {
  type: 'object',
  properties: {
    file: { type: 'string' },
    searches_used: { type: 'integer' },
    budget_error_seen: { type: 'boolean' },
    summary: { type: 'string', description: 'max 250 words' },
    key_findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          claim: { type: 'string' },
          confidence: { type: 'string', enum: ['high', 'medium', 'low'] },
          sources: { type: 'array', items: { type: 'string' } },
        },
        required: ['claim', 'confidence', 'sources'],
      },
    },
    recommendations: { type: 'array', items: { type: 'string' } },
    decisions_affected: { type: 'array', items: { type: 'string' }, description: 'Decision IDs (D-xx) this report supports, contradicts or refines, each with one line saying how' },
    questions_for_founders: { type: 'array', items: { type: 'string' } },
  },
  required: ['file', 'searches_used', 'budget_error_seen', 'summary', 'key_findings', 'recommendations', 'decisions_affected', 'questions_for_founders'],
}

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    files_checked: { type: 'array', items: { type: 'string' } },
    searches_used: { type: 'integer' },
    checks: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          file: { type: 'string' },
          claim: { type: 'string' },
          verdict: { type: 'string', enum: ['confirmed', 'corrected', 'refuted', 'unverifiable'] },
          note: { type: 'string' },
          sources: { type: 'array', items: { type: 'string' } },
        },
        required: ['file', 'claim', 'verdict', 'note', 'sources'],
      },
    },
    summary: { type: 'string' },
  },
  required: ['files_checked', 'searches_used', 'checks', 'summary'],
}

const CRITIC_SCHEMA = {
  type: 'object',
  properties: {
    gaps: { type: 'array', items: { type: 'string' } },
    contradictions: { type: 'array', items: { type: 'string' }, description: 'Where two reports, or a report and decisions.md, disagree - name the files' },
    decisions_to_revisit: { type: 'array', items: { type: 'string' }, description: 'Decision ID, what the research now says, and the suggested change' },
    questions_for_founders: { type: 'array', items: { type: 'string' } },
    synthesis: { type: 'string', description: '400-600 words: what all the reports say together' },
  },
  required: ['gaps', 'contradictions', 'decisions_to_revisit', 'questions_for_founders', 'synthesis'],
}

phase('Research')
const research = (await parallel(TOPICS.map(t => () =>
  agent(`${context(t.cap)}\nREPORT FILE TO WRITE: ${DIR}/${t.file}\n\n${t.brief}`,
    { label: `research:${t.key}`, phase: 'Research', schema: RESEARCH_SCHEMA })
    .then(r => r ? { ...r, key: t.key, file: `${DIR}/${t.file}` } : null)
))).filter(Boolean)
log(`Run 2 research done: ${research.length}/${TOPICS.length} reports written`)
const missing = TOPICS.filter(t => !research.find(r => r.key === t.key)).map(t => t.key)
if (missing.length) log(`MISSING reports (agent failed): ${missing.join(', ')}`)

phase('Verify')
const verification = await agent(`
You are a sceptical fact-checker. WSM (two founders in Tyreso, Sweden, selling done-for-you websites to local small businesses) has built its price list, its sales argument and its plan on three research reports that have NOT been independently checked:
- ${DIR}/08-sweden-competitors-and-pricing.md (R08) - the price list D-07 rests on it
- ${DIR}/09-sweden-market-and-customers.md (R09) - the sales argument rests on it
- ${DIR}/14-local-market-tyreso.md (R14) - how long the local market lasts rests on it
Read each in full, then read ${ROOT}/docs/business/offer-and-pricing.md and ${ROOT}/docs/research/summary.md to see which figures WSM actually uses.

HARD SEARCH LIMIT: at most 45 WebSearch calls. Load the tool with ToolSearch "select:WebSearch"; mode "standard" by default, "extended" for exact prices; search in Swedish; direct page fetching is blocked. If the tool says the budget is used up, stop at once and report what remains unchecked. Never guess.

Check, in this order, with INDEPENDENT searches (the vendor's own page or the original publisher, not the page the report cites if another exists):
1. The price facts WSM quotes: the median published one-off price (7,750 kr among 28 agencies) and the most common band; Eniro/Robin's website price (1,059 kr/month on 24 months, 1,369 on 12) and its binding and renewal terms - is that page current?; hitta.se 395 kr/month; the 299-399 and 995 kr/month clusters (re-check at least six named providers: wwwebb.se, Verksida, Hemsida Direkt, Synlighetsverket, Siteflow, Sitelet, Webbpiloten, Stolt Marketing); whether any provider now sits in the "empty" bands (600-800 kr/month; 10,000-20,000 kr one-off) that WSM's prices were placed in; Bokadirekt's tiers; the "free sketch / finished before you pay" offers.
2. The market facts WSM quotes: 1,353,026 active companies and the 96 % under ten employees; 38-45 % of small-business owners without a website (Visma 2019, STRATO/YouGov 2025) and the reasons (62 % / 82 % doubt it brings sales, 4 % too expensive, 18 % plan to invest); 74,436 new companies in 2025; 123,741 construction companies; about 8,500 salons; 29,450 restaurant companies and the bankruptcy figures; the end of Google Business Profile websites in March 2024; Svensk Handel's warning list size; the Internetstiftelsen and PTS warnings about phone-sold websites.
3. The local facts: about 4,300 active companies in Tyreso and its sector mix; Haninge about 7,500; the Foretagarna Tyreso network and its naringslivsdag.
4. Re-do the arithmetic in R08's price map, R09's TAM/SAM/SOM table and R14's pool estimate.
Verdicts: confirmed / corrected (give the right figure) / refuted / unverifiable.
THEN fix the three report files in place with the Edit tool: correct wrong figures, soften or delete refuted claims, tag unverifiable but important ones "(unverified)", change each report's status line from "not yet fact-checked" wording to say it was fact-checked in December 2026, and append "## Verification log" to each (claim, verdict, source). Do not edit any other file. Do not run git commands. Return the structured result, listing every corrected figure so that other documents can be updated.`,
  { label: 'verify:R08+R09+R14', phase: 'Verify', schema: VERIFY_SCHEMA })

phase('Critique')
const critic = await agent(`
You are the completeness critic for the research behind WSM: two founders in Tyreso, Sweden, who sell done-for-you websites to local small businesses by contacting each business with a design already made for it. NO WEB SEARCH - do not call WebSearch.
Read ${ROOT}/docs/decisions.md and ${ROOT}/docs/founder-interview.md, then ALL research reports in ${DIR}/ whose names start with a number (01, 02, 03, 04, 06, 07, 08, 09, 10, 11, 12, 13, 14 - some may be missing if an agent failed), in full.
Then report:
1. GAPS - questions the founders need answered in their first three months that no report answers well. Be specific; say which could be answered by research and which only by the founders' own first 100 approaches.
2. CONTRADICTIONS - between reports, or between a report and decisions.md. Name the files and sections.
3. DECISIONS TO REVISIT - for each decision that the research now undermines or refines: the ID, what the research says, and the change you suggest. Do not relitigate the founders' own choices (rows marked Decided) unless the research gives a concrete new fact; if it does, say so plainly.
4. QUESTIONS FOR THE FOUNDERS - 15 to 25 sharp ones that the documents do not already ask (see ${ROOT}/docs/open-questions.md for those already asked).
5. SYNTHESIS - 400 to 600 words: what all the reports say together about whether and how this business works.
Do not edit any file. Do not run git commands. Return the structured result.`,
  { label: 'critic:completeness', phase: 'Critique', schema: CRITIC_SCHEMA })

return {
  reports: research.map(r => ({
    key: r.key, file: r.file, searches_used: r.searches_used, budget_error_seen: r.budget_error_seen,
    summary: r.summary, key_findings: r.key_findings, recommendations: r.recommendations,
    decisions_affected: r.decisions_affected, questions_for_founders: r.questions_for_founders,
  })),
  missing,
  verification,
  critic,
}
