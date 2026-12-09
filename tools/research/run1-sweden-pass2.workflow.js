export const meta = {
  name: 'sweden-research-run-1',
  description: 'Research run 1: Swedish company/tax/legal (R10), outreach rules and payments (R11), demo-first model (R12), then one sceptic who independently checks fifteen legal and tax questions',
  phases: [
    { title: 'Research', detail: '3 Sweden researchers, hard cap 35 searches each' },
    { title: 'Verify', detail: '1 sceptic, hard cap 55 searches: fifteen legal and tax questions plus spot checks' },
  ],
}

const DIR = '/home/user/Showcasewebsite2.0/docs/research'

const CONTEXT = `
CONTEXT (read carefully)
Two friends in SWEDEN are starting a business that sells websites to Swedish small businesses of all kinds ("barbers to shops": barberare, frisorer, salonger, kafeer, restauranger, butiker, hantverkare, kliniker, gym, etc.). They sell ONLY in Sweden. The company is NOT yet registered. Prices are undecided, and the revenue model (one-off price vs monthly subscription vs setup fee + monthly) is undecided.
THE SALES MODEL IS OUTBOUND: most sales will come from the founders phoning or emailing businesses and proposing a website design made for that specific business ("here is how your new site could look"). They do NOT sell templates from a catalogue. They also want a company "showcase" website that presents their work and offer.
They build the sites with AI-assisted coding (Claude Code and similar; coded sites, e.g. Astro/Next.js), not with Wix/WordPress.
DECISIONS ALREADY MADE (see /home/user/Showcasewebsite2.0/docs/decisions.md): they start in Tyreso and nearby, then Stockholm; any small business with 0-9 employees; price list excl. moms: A 4,900 kr start + 595 kr/month, B 995 kr/month, C 12,900 kr one-off; NO binding period; a site is closed if the customer stops paying; they have under 25,000 SEK so no aktiebolag at the start (a handelsbolag is the working proposal); both founders are full-time; outreach by phone and email/DM using an existing scraped lead list; changes after launch are made by the founders when the customer messages them.
Today is December 2026 - prefer 2025-2026 sources and say how old each number is. All prices in SEK, and say whether they are excluding or including moms (VAT 25%).

HOW TO RESEARCH
- Load the web search tool first: call ToolSearch with query "select:WebSearch". Use mode "standard" by default and mode "extended" for niche facts, exact prices and anything recent. Send several searches in one turn when they are independent. Direct page fetching with curl/wget is BLOCKED in this sandbox (proxy returns 403) - do not waste time on it; rely on search results.
- SEARCH IN SWEDISH as well as English - Swedish sources are the primary ones here. Useful source types: the vendor's own pris page, verksamt.se, skatteverket.se, bolagsverket.se, scb.se, imy.se, pts.se, konsumentverket.se, internetstiftelsen.se, svenskhandel.se, foretagarna.se, tillvaxtverket.se, digg.se, riksdagen.se (lagtext), and Swedish forums (Flashback, Reddit r/sweden, r/foretagande, Facebook-group summaries).
- HARD SEARCH LIMIT: you may make AT MOST 35 WebSearch calls. The allowance is shared with other agents - if you overspend, another report gets nothing. Plan your searches before you start, put the questions that decide something first, and count as you go. If the tool answers that the search budget is used up, STOP searching at once and write the report from what you have, listing what is missing under a heading 'Not researched (search allowance ran out)'. Never fill a gap from memory without marking it '(unverified, from general knowledge)'.
- Prefer primary sources over SEO blogs.
- NEVER invent a number, a company, a law or a URL. Every price, statistic and legal claim needs a source URL next to it. If you could not find something, write "not found" - that is a useful result. For legal points, name the law and section where you can, and state clearly that this is research, not legal advice.
- Label confidence: HIGH = authority / vendor's own page, MEDIUM = reputable independent publication, LOW = vendor blog, forum post, or a single unconfirmed source.
- Do not run git commands. Do not create any file other than the one report file you are told to write.

OUTPUT
1. Write a thorough, well-structured Markdown report in ENGLISH (keep Swedish terms in italics/parentheses where they matter; roughly 1500-3000 words; tables wherever prices or options are compared) to the exact file path given below, using the Write tool. Start it with an H1 title, a line "_Research snapshot: December 2026. Sweden-specific._", then "Key takeaways", then the detailed sections, then "What this means for us" (concrete, opinionated recommendations for the two founders), then "Open questions for the founders", then "Sources" (numbered list of URLs with one-line descriptions).
2. Then return the structured summary object requested.
`

const TOPICS = [
  {
    key: 'se-company-tax-legal',
    file: '10-sweden-company-tax-and-legal.md',
    brief: `TOPIC: Starting and running the company in Sweden - forms, tax, contracts, compliance. (Research, not legal advice - say so.)
(1) Company forms for TWO founders: enskild firma (one person only - so two founders would need two firms or another form), handelsbolag (HB), kommanditbolag (KB), aktiebolag (AB; current minimum aktiekapital - verify the 25,000 SEK figure and any change), ekonomisk forening. For each: registration steps and fees at Bolagsverket/verksamt.se (current fees), time to register, personal liability (solidariskt ansvar in HB), taxation (egenavgifter vs lon + arbetsgivaravgifter, bolagsskatt, utdelning and the 3:12 rules in brief), bookkeeping and annual-report duties (bokforingslagen, arsredovisning, revisor thresholds), cost per year to run (accounting software such as Bokio/Fortnox/Visma prices, typical redovisningskonsult cost), and when founders typically switch from HB/enskild firma to AB. Cover F-skatt and momsregistrering (the omsattningsgrans for moms exemption - verify the current threshold, it was raised to 120,000 SEK in 2025), preliminary tax, and what can be done BEFORE registering (can they invoice a first customer? "hobbyverksamhet", egenanstallning/invoicing services such as Frilans Finans and Cool Company as a bridge - fees and pros/cons).
(2) Special situations: founders who are students (CSN fribelopp), employed (bisyssla, konkurrensklausuler, a-kassa effects), under 18 (formyndare consent, UF-foretag / Ung Foretagsamhet rules and limits), or unemployed (stod till start av naringsverksamhet from Arbetsformedlingen). Support organisations: Nyforetagarcentrum, Almi, Verksamt, Drivhuset, Connect.
(3) Founder agreement: kompanjonsavtal (HB) / aktieagaravtal (AB) - what Swedish templates include, cost of having one drafted, typical clauses (hembud, forkop, vesting, deadlock at 50/50, IP assignment, non-compete).
(4) Customer contracts in Swedish B2B: avtalslagen basics, oral agreements being binding (and why written confirmation matters), no angerratt for naringsidkare (check whether enskild firma customers get any consumer-like protection), binding periods and automatic renewal (bindningstid, uppsagningstid - any rules or case law limiting long auto-renewals between businesses, e.g. lagen om avtalsvillkor mellan naringsidkare), late payment (rantelagen, drojsmalsranta, paminnelseavgift, inkasso, Kronofogden betalningsforelaggande - fees), invoice requirements (mervardesskattelagen), limitation of liability, IP/upphovsratt ownership of design and code, standard terms used in the Swedish IT industry (IT&Telekomforetagen standard agreements).
(5) Compliance of the sites delivered: GDPR/IMY (personuppgiftsbitradesavtal when we host forms/analytics), cookies under lagen om elektronisk kommunikation (LEK) and PTS guidance, e-handelslagen information duties (name, address, e-mail, organisationsnummer, momsnummer on the site), prisinformation, tillganglighet - the Swedish law implementing the European Accessibility Act (lagen om vissa produkters och tjansters tillganglighet, in force 28 June 2025; microenterprise exemption; what it means for small-business sites and webshops), marknadsforingslagen for claims on sites, image and font licensing, .se domain rules (Internetstiftelsen, registrar ownership - register the domain in the CLIENT's name).
(6) Insurance (foretagsforsakring, ansvarsforsakring/konsultansvar - typical yearly cost for a small IT consultancy) and a simple first-year cost budget in SEK for each company form.
End with a decision tree: which company form for these two founders under different assumptions (budget under 25k SEK or not, part-time or full-time, expected first-year revenue), and a step-by-step registration checklist with links.`,
  },
  {
    key: 'se-outreach-rules',
    file: '11-sweden-outreach-rules-reputation-and-payments.md',
    brief: `TOPIC: Selling by phone and email to Swedish small businesses - what is legal, what the reputation problem is, and how to get paid.
(1) THE REPUTATION PROBLEM - research this hard. Sweden has a long history of aggressive telephone sales of websites, directory listings and "SEO packages" to small businesses, with disputed oral contracts, long binding periods and bluffakturor. Find: Svensk Handels Varningslistan (what it is, which kinds of web/directory sellers are on it), Foretagarna's and Polisen's guidance on telefonforsaljning to foretag and fakturabedragerier, news coverage (SVT, DN, Dagens Industri, Breakit, Resume) of website/"hemsida" telesales scandals and named cases, court decisions about recorded oral agreements, how small-business owners talk about "hemsida-saljare" on Flashback/Reddit/Facebook groups. Conclude: how suspicious will a barber or shop owner be of a cold call offering a website, and which behaviours instantly mark a seller as a scammer versus trustworthy?
(2) THE LAW ON OUTREACH - marknadsforingslagen (2008:486) sections on obestalld reklam: unsolicited e-mail to natural persons needs consent (19 paragraph) - does that cover enskild firma owners and personal work addresses? what about generic addresses like info@ at an aktiebolag? opt-out and sender-identification duties (20-21 paragraphs); telephone marketing to businesses (is it permitted without consent? NIX-Telefonen covers private individuals only - what about sole traders' mobile numbers; is there a NIX for companies?); the written-confirmation requirement for telephone sales (skriftlighetskrav, 2018) - does it apply only to consumers, and have there been proposals/changes to extend it to small businesses (naringsidkare) by 2026? GDPR/IMY on storing prospect data and legitimate interest for B2B prospecting; SMS and WhatsApp/Instagram DMs; rules on recording calls; Konsumentverket/KO's and the Marknadsetiska radet / DM-namnden's role; the industry code of Kontakta (formerly Sveriges Callcenter Forening) and Swedma/NIX rules.
(3) PROSPECT DATA SOURCES in Sweden: allabolag.se, hitta.se, eniro.se, ratsit.se, merinfo.se, Bolagsverket open data / naringslivsregistret API, SCB Foretagsregistret (buying address lists - prices), UC/Bisnode-Dun & Bradstreet lists, Google Maps/Places API (terms and cost), newly registered companies lists (nyregistrerade foretag) - what each offers, cost, and legal limits on use; how to find businesses with no website or a poor one.
(4) WHAT WORKS IN SWEDEN: Swedish business culture for sales (directness, "lagom", dislike of hard selling, expectation of written offert, organisationsnummer and F-skatt as trust signals), best contact times by vertical, walk-ins vs calls vs e-mail vs Instagram DM vs LinkedIn for Swedish micro-businesses, sending a personalised demo link first and calling after, physical mail (adresserad direktreklam to companies - rules and cost with PostNord), local networks (Foretagarna local chapters, BNI, Nyforetagarcentrum, kommunens naringslivskontor, cityforeningar, kopmannaforeningar), trust platforms (Reco.se, Trustpilot, Google reviews, UC trygghetssigill/"Trygg e-handel").
(5) GETTING PAID: how Swedish small businesses expect to pay - faktura (30 dagar netto), autogiro (Bankgirot - cost and setup), Swish Foretag/Swish Handel (fees), card subscriptions via Stripe in Sweden (fees, SEK payouts, Stripe Billing), Klarna, e-faktura/Peppol, invoicing through Fortnox/Bokio/Visma (subscription-invoicing features and prices), Billecta/Fortnox Finans/factoring, credit checks (UC, Creditsafe, allabolag) before taking on a subscription customer, typical payment-default rates among micro-businesses, the collection process and costs (paminnelse, inkasso, Kronofogden).
Finish with: a compliant, trust-first outbound playbook for Sweden (step by step, per channel), a list of do/don't rules, and Swedish-language example openers for a phone call, an e-mail and an Instagram DM (short, honest, with easy opt-out).`,
  },
  {
    key: 'outbound-demo-pipeline',
    file: '12-outbound-demo-first-model.md',
    brief: `TOPIC: The "demo-first outbound" model in depth - building a site design for a specific business BEFORE contacting them, then pitching it. This is the founders' chosen sales motion; work out how to make it efficient and profitable.
Research first-hand accounts and numbers from people who do this (search: "built a website for a local business before pitching", "spec website cold outreach results", "demo site cold email local business conversion", "AI generated websites for local businesses outreach", "selling websites to businesses without websites Reddit", "Google Maps no website lead generation", "pre-built website pitch", CodeStitch community, IndieHackers, r/web_design, r/Entrepreneur, r/smallbusiness, r/agency, YouTube creators; also Swedish: "saljer hemsidor till foretag", "kalla samtal hemsida"). Extract: response rates, demo-view rates, close rates, time per demo, price sold at, what owners said, failure stories (wasted effort, owners feeling it is creepy that their brand/photos were used, copyright complaints, being ignored).
Then design the pipeline: (1) prospect selection and qualification signals (no site, dead site, non-mobile site, Facebook-only, slow site, new company, good Google reviews but weak site); (2) data gathering from public sources - what may legitimately be used in an unsolicited demo (business name, address, opening hours, services/prices, logo, photos from their Instagram/Google profile - copyright and trademark issues, and the safer alternatives such as placeholders and clearly labelled drafts); (3) producing the demo fast with AI-assisted coding - a base design system + vertical starter kits (even if no catalogue is sold publicly, reusable internals are essential), per-prospect generation of content, target minutes per demo, cost per demo; "levels" of demo effort (L1: personalised screenshot/mockup or short video; L2: live one-page demo on a subdomain; L3: full multi-page site) and when each is worth it; (4) presentation - private preview URL with noindex and an expiry, a short Loom-style walkthrough video, a one-page offer (offert), a before/after comparison with their current site, a mobile screenshot in the first message; (5) follow-up cadence and CRM stages; (6) converting interest to a signed order and to a live site within days (content intake, domain transfer or DNS change, e-mail continuity - do not break their existing e-mail!); (7) metrics to track and kill criteria.
Build funnel maths with explicit low/base/high assumptions: prospects contacted -> replies -> conversations -> orders, time and cost per order, and the break-even price per site given the founders' time. Compare demo-first against ask-first (pitch with portfolio examples, build the demo only after interest) and recommend when to use each.
Also cover what the company's own showcase website must do in an OUTBOUND model (it is a credibility check after the call, not a shop): portfolio of live examples by industry, clear fixed prices, who the two founders are (faces, names), organisationsnummer and contact details, how it works in 3 steps, FAQ that answers scam fears, reviews, a booking link for a 15-minute call, and landing pages per vertical and per city for later inbound.`,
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
      description: 'Concrete SEK price points found (empty array if the topic has none)',
      items: {
        type: 'object',
        properties: {
          provider: { type: 'string' },
          offer: { type: 'string' },
          price: { type: 'string' },
          source: { type: 'string' },
        },
        required: ['provider', 'offer', 'price', 'source'],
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

phase('Research')
const research = (await parallel(TOPICS.map(t => () =>
  agent(`${CONTEXT}\nREPORT FILE TO WRITE: ${DIR}/${t.file}\n\n${t.brief}`,
    { label: `research:${t.key}`, phase: 'Research', schema: RESEARCH_SCHEMA })
    .then(r => r ? { ...r, key: t.key, file: `${DIR}/${t.file}` } : null)
))).filter(Boolean)

log(`Sweden research done: ${research.length}/${TOPICS.length} reports written`)
const missing = TOPICS.filter(t => !research.find(r => r.key === t.key)).map(t => t.key)
if (missing.length) log(`MISSING reports (agent failed): ${missing.join(', ')}`)

phase('Verify')
const verification = await agent(`
You are a sceptical fact-checker for two founders in Sweden (company "WSM", Tyreso) who are about to register a company and start cold outreach to small businesses to sell websites. Wrong legal or tax claims get them into trouble. Three research reports were just written by other agents:
${research.map(r => `- ${r.file}`).join('\n')}
Read each in full first.

HARD SEARCH LIMIT: at most 55 WebSearch calls. Load the tool with ToolSearch "select:WebSearch"; mode "standard" by default, "extended" for exact legal details; search in Swedish as well as English; direct page fetching is blocked, rely on search extracts. If the tool says the budget is used up, stop at once and report what remains unchecked. Never guess.

PART 1 - fifteen questions that decide what the founders do in the next two weeks. For each one, find the authority's own answer INDEPENDENTLY of what the reports say (skatteverket.se, bolagsverket.se, verksamt.se, riksdagen.se law text, konsumentverket.se, imy.se, pts.se, internetstiftelsen.se, prv.se), name the law and section, then compare with the reports:
 1. Unsolicited marketing e-mail: may a business send it to (a) the general address of an aktiebolag, (b) a named employee's work address, (c) a sole trader (enskild firma)? Marknadsforingslagen (2008:486) 19-21 paragraphs. What must such an e-mail contain?
 2. Cold calls: may a business phone another business to sell, including a sole trader on a mobile number? Does NIX-Telefonen apply? Is there any written-confirmation requirement for telephone sales to businesses as of December 2026?
 3. GDPR: the lawful basis for holding a scraped list of small businesses, including sole traders, for B2B prospecting; the duty to inform (Article 14); any IMY guidance.
 4. Handelsbolag: registration fee at Bolagsverket, normal processing time, the partners' liability. How long does F-skatt approval take?
 5. Aktiebolag: minimum share capital and registration fee today.
 6. Moms: the turnover threshold for registration, the standard rate, and whether a business selling to other businesses normally registers anyway.
 7. Egenavgifter: the 2026 rate, and how partners in a handelsbolag are taxed on its profit.
 8. May a founder invoice a customer before the company is registered, for example through an egenanstallning company - and what does that cost?
 9. Contracts between businesses: is an oral agreement on the phone binding? Does a business buyer, including a sole trader, have any right of withdrawal?
10. Late payment between businesses: statutory interest under rantelagen, reminder fee, the fixed late-payment compensation, debt-collection fee. May a supplier suspend a service for non-payment?
11. What information must a business show on its website (lagen om elektronisk handel, 2002:562)?
12. Cookies: the rule in lagen om elektronisk kommunikation (2022:482) and PTS guidance - is consent needed for analytics cookies and for third-party embeds such as Google Maps?
13. Accessibility: lagen (2023:254) om vissa produkters och tjansters tillganglighet - date in force, the micro-enterprise exemption, and whether it covers a small business's brochure site or only e-commerce and similar services.
14. .se domains: who is the registrant (innehavare), can an agency register a domain in the customer's name, and how is a domain moved between registrars?
15. Using a business's name, logo and photos in an unsolicited design proposal: the copyright and trade-mark basics.

PART 2 - with any searches left, pick up to 8 other decision-relevant claims in the three reports (fees, rates, deadlines, conversion numbers, prices) and try to refute them.

THEN:
- Fix the three report files in place with the Edit tool: correct wrong statements, soften or delete refuted ones, tag unverifiable but important ones "(unverified)". Append a section "## Verification log" to each report listing each checked claim, the verdict and the source.
- Write ${DIR}/13-sweden-verified-facts.md with the Write tool: H1 "Sweden: fifteen legal and tax facts, checked", a line "_Checked December 2026 from search extracts of the sources named; direct page loading was not possible. This is research, not legal or tax advice._", then one table row per question: the short answer, the law and section, the source URL, confidence (HIGH = authority's own page or law text, MEDIUM, LOW), whether the reports agreed, and one line on what it means for WSM. Below the table, a short section per question with the detail, and a final list "Still unchecked".
- Do not edit any other file. Do not run git commands.
Verdicts in the structured result: confirmed / corrected / refuted / unverifiable.`,
  { label: 'verify:15-legal-facts', phase: 'Verify', schema: VERIFY_SCHEMA })

return {
  reports: research.map(r => ({
    key: r.key, file: r.file, summary: r.summary,
    key_findings: r.key_findings, price_points: r.price_points,
    recommendations: r.recommendations, questions_for_founders: r.questions_for_founders,
  })),
  missing,
  verification,
}
