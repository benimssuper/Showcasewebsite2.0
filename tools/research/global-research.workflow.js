export const meta = {
  name: 'smb-website-business-research',
  description: 'Market-agnostic research for a ready-made-websites-for-small-businesses startup: 7 topic researchers, 2 fact-checkers, 1 completeness critic',
  phases: [
    { title: 'Research', detail: '7 topic researchers each write a report into docs/research/' },
    { title: 'Verify', detail: '2 skeptics re-check prices and factual claims and fix the files in place' },
    { title: 'Critique', detail: 'completeness critic: gaps, contradictions, questions for the founders' },
  ],
}

const DIR = '/home/user/Showcasewebsite2.0/docs/research'

const CONTEXT = `
CONTEXT (read carefully)
Two friends are starting a business that sells READY-MADE WEBSITES to small businesses of all kinds ("barbers to shops": barbers, salons, cafes, restaurants, retail shops, tradespeople, clinics, gyms, etc.). They will also build a public "showcase" website where small-business owners browse ready-made site designs and buy one. The company is NOT yet incorporated. Prices are undecided. The target country is NOT yet known to you, so benchmark the United States, the United Kingdom and the EU (use Germany and the Netherlands as EU examples), and where you can find it also note price levels in lower-income markets (e.g. Turkey, Eastern Europe, India, Latin America). Today is December 2026 - prefer 2025-2026 sources and say how old each number is.

HOW TO RESEARCH
- Load the web search tool first: call ToolSearch with query "select:WebSearch". Use mode "standard" by default and mode "extended" for niche facts, exact prices and anything recent. Send several searches in one turn when they are independent. If ToolSearch also offers a WebFetch tool you may use it, but direct page fetching with curl/wget is BLOCKED in this sandbox (proxy returns 403) - do not waste time on it.
- Run at least 12 distinct searches. Dig for primary sources (the vendor's own pricing page, official statistics, regulator pages) over listicles and SEO blogs.
- NEVER invent a number, a company, or a URL. Every price, statistic and factual claim needs a source URL next to it. If you could not find something, write "not found" - that is a useful result.
- Label confidence: HIGH = vendor's own page / official statistic, MEDIUM = reputable independent publication, LOW = vendor blog, forum post, or a single unconfirmed source.
- Do not run git commands. Do not create any file other than the one report file you are told to write.

OUTPUT
1. Write a thorough, well-structured Markdown report (roughly 1500-3000 words, tables wherever prices or options are compared) to the exact file path given below, using the Write tool. Start it with an H1 title, a line "_Research snapshot: December 2026. Market-agnostic (US/UK/EU benchmarks)._", then a "Key takeaways" bullet list, then the detailed sections, then "What this means for us" (concrete, opinionated recommendations for a 2-person team), then "Open questions for the founders", then "Sources" (numbered list of URLs with one-line descriptions).
2. Then return the structured summary object requested.
`

const TOPICS = [
  {
    key: 'competitors-pricing',
    file: '01-competitor-landscape-and-pricing.md',
    brief: `TOPIC: Competitor landscape and real market prices for small-business websites.
Map every category a small-business owner could buy a website from, with REAL current price points:
(a) DIY builders - Wix, Squarespace, GoDaddy Websites, Hostinger, Shopify, Webflow, Framer, WordPress.com, Jimdo, IONOS (plan names, monthly price, annual-vs-monthly billing, renewal price traps);
(b) "done-for-you" offers from the big players - Wix/GoDaddy/IONOS/Squarespace design services, Hibu, Yell, Vistaprint, B12, Thryv and similar;
(c) small "pay-monthly website" / "website as a service" (WaaS) agencies and productized studios - find at least 8 real examples across US/UK/EU with their setup fee, monthly fee, minimum term and what is included;
(d) one-time template sales - ThemeForest, TemplateMonster, Framer and Webflow template marketplaces, Shopify themes (price ranges);
(e) freelancers and marketplaces - Fiverr, Upwork, local freelancers (typical price for a 5-page small business site);
(f) traditional local web agencies (typical one-off project prices for a brochure site and for a small e-commerce site);
(g) vertical tools that include a mini-site - Booksy, Fresha, Square Online, Treatwell, Linktree, Google Business Profile.
Produce one big comparison table of price points, then a "price map" that shows where the gaps are (which price bands are crowded, which are empty), and state the realistic price corridor for a 2-person done-for-you ready-made-site business in each benchmark market.`,
  },
  {
    key: 'business-model',
    file: '02-business-model-and-unit-economics.md',
    brief: `TOPIC: Business model, pricing strategy and unit economics.
Compare the candidate revenue models for selling ready-made websites: (1) one-time sale of the finished site, (2) pure monthly subscription with zero or low upfront ("website as a service"), (3) setup fee + monthly care plan, (4) one-time sale + optional maintenance plan, (5) self-serve template licence. For each: cash-flow profile, churn risk, who owns the site, what happens on cancellation, support load, how it scales for two people.
Find evidence: published numbers from people running these models (e.g. the CodeStitch / Oak Harbor Web Designs "$0 down, $150/mo" model, Josh Hall and other web-design-business educators, IndieHackers / Reddit r/web_design, r/webdev, r/smallbusiness, r/agency threads, WaaS agency case studies), churn and retention benchmarks for small-business website subscriptions and SMB SaaS, typical minimum contract terms (12/24 months), buy-out clauses, typical maintenance/care-plan prices, typical upsells and their prices (local SEO, Google Business Profile setup, booking, online shop, logo, copywriting, photography, extra pages, multilingual, ads management, email).
Then BUILD the numbers: a simple unit-economics model with explicit assumptions - cost to serve one site per month (hosting, domain, tools, payment fees, support time), gross margin, payback period, LTV at different churn rates, and how many customers two founders need for (a) 2,000, (b) 5,000 and (c) 10,000 per month in profit under each model at low/mid/high price points. Include a capacity model (how many sites two people can deliver and maintain per month). Also cover pricing psychology: three-tier packaging, anchoring, annual discount, guarantees, "free demo first, pay if you like it".
Finish with 2-3 concrete candidate price lists (tier names, what is included, price in USD/GBP/EUR as placeholders) that the founders could test.`,
  },
  {
    key: 'customers-verticals',
    file: '03-customers-and-verticals.md',
    brief: `TOPIC: The customer - small-business segments, their needs and which verticals to start with.
Research: what share of small / micro businesses still have no website (official or survey statistics for US, UK, EU, and globally; note the year), why not (cost, time, "I have Instagram/Facebook", "Google Business Profile is enough"), what makes them buy, how they find a web provider, what they regret about past providers, typical budgets by business size.
For each vertical - barbers, hair/beauty salons, nail/lash studios, cafes and restaurants, takeaway/food trucks, retail shops (clothing, gifts, florists), tradespeople (plumbers, electricians, builders, cleaners, landscapers), auto (garages, detailing), health (dentists, physios, small clinics), fitness (gyms, PTs, yoga), professional services (accountants, lawyers, consultants), hospitality (B&Bs, holiday rentals), tattoo studios, photographers, tutors/driving instructors - give: must-have pages and features (booking, menu, price list, gallery, reviews, map, click-to-call, WhatsApp, online ordering, shop, quote form, multilingual), the incumbent vertical tools they already use (Booksy, Fresha, Treatwell, Square, OpenTable, TheFork, Lieferando/Uber Eats, Shopify, Checkatrade, etc.) and whether we should integrate or compete, typical willingness to pay, sales-cycle difficulty, and how reusable one template is across businesses in that vertical.
Then score and RANK the verticals for a 2-person startup on: number of businesses, share without a decent site, willingness to pay, ease of reaching the owner, template reusability, feature complexity, churn risk (business failure rates). Recommend the first 3-5 verticals and explain what "all types of businesses" realistically means for a template catalogue (how many templates, which shared sections). Include customer personas and the top 10 objections with suggested answers.`,
  },
  {
    key: 'tech-stack',
    file: '04-tech-stack-and-delivery.md',
    brief: `TOPIC: Technology and delivery - how two people produce, host and maintain dozens to hundreds of ready-made small-business sites in 2026.
Compare delivery approaches with real costs and limits: (A) coded template system - Astro / Next.js / Eleventy / SvelteKit with one repo or monorepo of templates, per-client config and content, deployed to Cloudflare Pages / Workers, Vercel, Netlify (check each platform's CURRENT pricing, free-tier limits and commercial-use terms - e.g. Vercel Hobby forbids commercial use; verify); (B) WordPress (multisite, or one install per client, managed hosts, plugin and security upkeep); (C) Webflow / Framer (per-site plan costs, client billing, template cloning, workspace limits); (D) white-label site builders built for agencies/resellers - Duda, 10Web, Brizy Cloud, Simvoly, SiteJet, Weblium, GoHighLevel - with their per-site wholesale prices; (E) AI-assisted generation - Claude Code, v0, Lovable, Bolt and similar used by the founders to produce and customise sites fast.
For the coded route go deep: multi-tenant architecture options (one repo per client vs one template + per-tenant content vs a single multi-tenant app with custom domains), custom domains and SSL at scale (Cloudflare for SaaS / Vercel domains API pricing), how clients edit content (headless/git-based CMS options: Sanity, Payload, Strapi, Directus, TinaCMS, Decap, Keystatic, Storyblok - pricing and non-technical-owner friendliness; or "we do all edits" via a request form), forms, booking embeds (Cal.com, Calendly, Booksy/Fresha widgets), online ordering and simple shops (Stripe Payment Links, Shopify Buy Button, Snipcart, Lemon Squeezy), reviews and maps embeds, analytics (privacy-friendly options), image optimisation, i18n, SEO basics and local SEO schema, performance and accessibility baselines, email and domains (registrar APIs / reseller programmes: Cloudflare Registrar, Namecheap, OpenSRS; business email options and cost), monitoring/backups, and how billing is automated (Stripe Billing/Checkout/Customer Portal, Paddle, Lemon Squeezy - fees, merchant-of-record trade-offs).
Also cover the SHOWCASE site itself: live demo previews on subdomains, template gallery with filters by industry, "preview with your business name" personalisation, checkout + onboarding/intake form, client dashboard.
Give a cost-per-site-per-month table for each approach at 10, 50 and 200 sites, a comparison matrix (speed to launch, margin, lock-in, client self-editing, scalability, skill required), and a clear recommended stack plus a runner-up, with reasons. State the assumptions about founder skills that would change the recommendation.`,
  },
  {
    key: 'sales-acquisition',
    file: '05-sales-and-customer-acquisition.md',
    brief: `TOPIC: Go-to-market - how two unknown founders actually win small-business website customers, and how the showcase site should convert.
Research each channel with any real numbers you can find (response rates, close rates, cost per lead, time per sale): walking into local businesses, cold calling, cold email, Instagram / Facebook / WhatsApp DMs, prospecting Google Maps for businesses with no website or a bad one, the "build a speculative demo site first, then pitch it" tactic, Loom/video audits, local Facebook groups and community boards, referrals and referral fees, partnerships (accountants, print shops, sign makers, photographers, POS resellers, business associations, chambers of commerce), local SEO for "[city] web design", Google Ads / Meta Ads, marketplaces (Fiverr/Upwork), flyers and QR codes, niche directories. Find first-hand accounts and case studies (Reddit, IndieHackers, YouTube creators, CodeStitch community, agency blogs) of people selling websites to local businesses - what worked, what failed, realistic timelines to the first 10 customers.
Cover the LEGAL limits of outreach in general terms: GDPR and ePrivacy/PECR rules for cold B2B email and calls in the UK/EU, CAN-SPAM and TCPA in the US, scraping Google Maps (terms of service), WhatsApp business messaging rules.
Cover OFFER DESIGN: risk-reversal (free demo, pay on approval, money-back guarantee), speed promises ("live in 48 hours"), bundles, founding-customer discounts, urgency without sleaze, how to handle "my nephew can do it" / "I have Instagram" / "too expensive" objections, scripts for a 30-second walk-in pitch and a first DM/email.
Cover the SHOWCASE WEBSITE: best-practice patterns from template galleries and productized-service sites (how the best ones present demos, pricing, proof, FAQs, onboarding), the ideal funnel from first visit to paid, what to do before there are any testimonials, the minimum pages needed at launch, conversion benchmarks for SMB service sites.
Finish with a 90-day go-to-market plan for two founders with weekly activity targets and a simple funnel maths table (contacts -> conversations -> demos -> customers).`,
  },
  {
    key: 'legal-ops-risk',
    file: '06-legal-operations-and-risk.md',
    brief: `TOPIC: Legal, operations and risk (generic principles - a country-specific pass will follow later, so flag clearly what varies by country).
Cover: (1) the two-founder relationship BEFORE incorporation - founder agreement contents (equity split, vesting, roles, decision rights, IP assignment, what happens if one leaves, money put in, salary policy), common failure modes of 50/50 friend partnerships, when it becomes necessary to incorporate (first invoice? liability? tax?), generic comparison of sole trader/partnership vs limited company (US LLC, UK Ltd, German UG/GmbH, Dutch VOF/BV as examples), business bank account, bookkeeping, VAT/sales-tax basics for digital services including the EU OSS scheme and thresholds, invoicing requirements.
(2) Customer contracts for website sales/subscriptions - essential clauses: scope, what counts as an edit, IP ownership and licence (who owns the design, code, content, domain), hosting terms, minimum term, cancellation and what the client gets on exit, buy-out price, refunds, late payment and site suspension, limitation of liability, client responsibility for content and legal pages, acceptable use; consumer-vs-business customer rules (sole traders can count as consumers in some countries), cooling-off rights, auto-renewal laws (e.g. US state laws/FTC click-to-cancel, EU/UK rules).
(3) Compliance of the sites we deliver - GDPR/UK GDPR (privacy policy, cookie consent, data-processing agreement because we host forms/analytics for clients), the EU imprint/Impressum duties, the European Accessibility Act (in force since June 2025: who is exempt - microenterprises - and what it means for small-business sites and e-commerce), ADA/WCAG lawsuit exposure in the US, e-commerce disclosure rules, licensing of fonts, stock photos, icons and AI-generated images/text, use of client-supplied photos, Google Maps/Reviews embed terms.
(4) Operations - the tool stack a 2-person website business needs (CRM, proposals/e-signature, invoicing and subscriptions, support inbox/ticketing, change-request intake, password management, uptime monitoring, documentation), SOPs for onboarding, content collection (the number-one delay: clients not sending content - tactics), revisions policy, launch checklist, offboarding; support-load benchmarks; insurance (professional indemnity / E&O, cyber).
(5) A RISK REGISTER table: risk, likelihood, impact, mitigation - include AI website builders commoditising the product, clients not paying, churn, client-content delays, scope creep, platform lock-in/price changes, security incident on a client site, founder dispute, dependence on one channel, legal claims over images/accessibility, burnout.`,
  },
  {
    key: 'ai-differentiation',
    file: '07-ai-builders-and-differentiation.md',
    brief: `TOPIC: AI in 2026 - threat, tool and positioning.
(1) THREAT: What can AI website builders do for a small-business owner as of late 2026 and at what price? Cover Wix (AI site builder / Wix Harmony or current name), Squarespace Blueprint AI, GoDaddy Airo, Hostinger AI builder, Durable, 10Web, Framer AI, Webflow AI, Shopify Magic/Sidekick, Canva websites, Google's small-business site offerings, and general app builders (Lovable, v0, Bolt, Replit, Base44, Claude artifacts). For each: price, time to a published site, quality of result for a local business, what still goes wrong (generic copy, weak photos, no local SEO, domain/email setup, owner has no time). Find data on adoption by small businesses and on whether DIY/AI builders actually reduce demand for done-for-you services (surveys, market-size reports for web design services 2025-2026, forum sentiment from web designers about pricing pressure).
(2) TOOL: How can a 2-person team use AI to cut their own cost per site - AI coding agents (Claude Code, Cursor, Codex), AI copywriting from a short intake form or from the business's Google/Instagram presence, AI image generation and enhancement of client photos (and its legal/authenticity risks), AI-personalised demo sites generated at scale for outreach, AI chat/voice receptionist widgets as an upsell, AI SEO content, automated change requests ("email us the change, AI applies it, human approves"). Give realistic time-per-site estimates and API/tool costs with sources.
(3) POSITIONING: Given all that, what do small-business owners still pay humans for? Find evidence on done-for-you preference, trust, local presence, speed, accountability. Propose 4-5 distinct positioning options for the founders (e.g. cheapest done-for-you; fastest "live in 48h"; vertical specialist; local hands-on partner; "website + Google presence + bookings" outcome bundle; AI-powered edits), with the target customer, price implication, moat, and main risk of each. Recommend one primary positioning and one fallback, and state what would have to be true for the business to still make sense in 2028.`,
  },
]

const RESEARCH_SCHEMA = {
  type: 'object',
  properties: {
    file: { type: 'string', description: 'Absolute path of the report file written' },
    summary: { type: 'string', description: 'Summary of the report, max 250 words' },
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
    price_points: {
      type: 'array',
      description: 'Concrete price points found (empty array if the topic has none)',
      items: {
        type: 'object',
        properties: {
          provider: { type: 'string' },
          market: { type: 'string' },
          offer: { type: 'string' },
          price: { type: 'string' },
          source: { type: 'string' },
        },
        required: ['provider', 'market', 'offer', 'price', 'source'],
      },
    },
    recommendations: { type: 'array', items: { type: 'string' } },
    questions_for_founders: { type: 'array', items: { type: 'string' } },
  },
  required: ['file', 'summary', 'key_findings', 'price_points', 'recommendations', 'questions_for_founders'],
}

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    files_checked: { type: 'array', items: { type: 'string' } },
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
  required: ['files_checked', 'checks', 'summary'],
}

const CRITIC_SCHEMA = {
  type: 'object',
  properties: {
    gaps: { type: 'array', items: { type: 'string' }, description: 'Important things the research did not cover or left weak' },
    contradictions: { type: 'array', items: { type: 'string' }, description: 'Places where two reports disagree, with file names' },
    top_decisions: { type: 'array', items: { type: 'string' }, description: 'The decisions the founders must make, in priority order, with the research-backed default for each' },
    questions_for_founders: { type: 'array', items: { type: 'string' }, description: 'Sharp, specific questions to put to the founders' },
    cross_report_synthesis: { type: 'string', description: 'A 400-600 word synthesis of what the seven reports say together' },
  },
  required: ['gaps', 'contradictions', 'top_decisions', 'questions_for_founders', 'cross_report_synthesis'],
}

phase('Research')
const research = (await parallel(TOPICS.map(t => () =>
  agent(`${CONTEXT}\nREPORT FILE TO WRITE: ${DIR}/${t.file}\n\n${t.brief}`,
    { label: `research:${t.key}`, phase: 'Research', schema: RESEARCH_SCHEMA })
    .then(r => r ? { ...r, key: t.key, file: `${DIR}/${t.file}` } : null)
))).filter(Boolean)

log(`Research done: ${research.length}/${TOPICS.length} reports written`)
const missing = TOPICS.filter(t => !research.find(r => r.key === t.key)).map(t => t.key)
if (missing.length) log(`MISSING reports (agent failed): ${missing.join(', ')}`)

phase('Verify')
const groupA = research.filter(r => ['competitors-pricing', 'business-model', 'ai-differentiation'].includes(r.key))
const groupB = research.filter(r => ['customers-verticals', 'tech-stack', 'sales-acquisition', 'legal-ops-risk'].includes(r.key))

const verifyPrompt = (group, focus) => `
You are a sceptical fact-checker. Research reports were written by other agents for two founders who will make pricing and business decisions from them. Wrong numbers cost them money. Your job is to try to REFUTE the most decision-relevant claims.

Files to check (read each in full):
${group.map(r => `- ${r.file}`).join('\n')}

Focus: ${focus}

Method:
- Load web search: ToolSearch with query "select:WebSearch" (mode "standard" by default, "extended" for exact prices and recent facts). Direct page fetching with curl is blocked in this sandbox - rely on search.
- From each file pick the 10-14 claims that matter most to a decision (prices, plan limits, licence/terms restrictions, legal rules and dates, statistics, benchmark rates). Prioritise claims that look too neat, come from a single low-quality source, or have no source.
- Check each one with INDEPENDENT searches - do not just re-read the cited source. Today is December 2026; prices change, so check for the current figure.
- Verdicts: confirmed / corrected (give the right figure) / refuted / unverifiable. If you are not sure, say unverifiable - never guess.
- Then FIX THE FILES IN PLACE with the Edit tool: correct wrong figures, soften or delete refuted claims, tag unverifiable but important ones with "(unverified)". Append a final section "## Verification log" to each file listing each checked claim, the verdict, and the source you used. Do not rewrite sections you did not check. Do not run git commands.
- Return the structured result.`

const verification = (await parallel([
  () => agent(verifyPrompt(groupA, 'prices, plan details, market-size and survey statistics, churn/retention and unit-economics benchmarks, claims about what AI builders can do and cost. Also re-do the arithmetic in any unit-economics tables.'),
    { label: 'verify:pricing+model+ai', phase: 'Verify', schema: VERIFY_SCHEMA }),
  () => agent(verifyPrompt(groupB, 'platform pricing and commercial-use terms (Vercel, Netlify, Cloudflare, Webflow, Framer, Duda and other white-label builders, CMS vendors, Stripe/Paddle fees), legal rules and their dates and exemptions (GDPR/PECR/CAN-SPAM/TCPA, European Accessibility Act, auto-renewal rules, VAT/OSS thresholds), statistics on small businesses without websites, outreach response/close-rate benchmarks.'),
    { label: 'verify:tech+legal+sales+customers', phase: 'Verify', schema: VERIFY_SCHEMA }),
])).filter(Boolean)

phase('Critique')
const critic = await agent(`
You are the completeness critic for a research pack prepared for two friends who are starting a business selling ready-made websites to small businesses of all kinds (barbers to shops), via a showcase website. The company is not incorporated, prices are undecided, target country not yet chosen.

Read ALL of these reports in full (they have already been fact-checked; each ends with a Verification log):
${research.map(r => `- ${r.file}`).join('\n')}

Then:
1. List the GAPS - important questions a founder would need answered that no report answers well. Be specific.
2. List CONTRADICTIONS between reports (e.g. one recommends a price or stack that another report's numbers undermine). Name the files.
3. Write the TOP DECISIONS the founders must make, in priority order, each with the research-backed default recommendation and the evidence for it.
4. Write 25-40 sharp QUESTIONS FOR THE FOUNDERS - the kind a tough investor or experienced agency owner would ask. Concrete, answerable, no filler. Cover: market and niche, offer and pricing, who does what, money and time available, skills, sales approach, delivery process, legal/company, risk appetite, goals and exit criteria (when would they quit?).
5. Write a 400-600 word cross-report synthesis.
Do not edit the report files. Do not run git commands. Return the structured result.`,
  { label: 'critic:completeness', phase: 'Critique', schema: CRITIC_SCHEMA })

return {
  reports: research.map(r => ({
    key: r.key, file: r.file, summary: r.summary,
    key_findings: r.key_findings, price_points: r.price_points,
    recommendations: r.recommendations, questions_for_founders: r.questions_for_founders,
  })),
  missing,
  verification,
  critic,
}
