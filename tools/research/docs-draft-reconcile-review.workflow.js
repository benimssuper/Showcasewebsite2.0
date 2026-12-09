export const meta = {
  name: 'wsm-docs-draft-and-review',
  description: 'Draft the WSM satellite docs (sales, company, terms, tech, operations, risks) from decisions + research, then run 4 reviewers (consistency, Swedish language, red team, unverified-claims audit)',
  phases: [
    { title: 'Draft', detail: '6 writers, one doc set each' },
    { title: 'Reconcile', detail: '6 editors bring each doc set in line with research run 1 (R10-R13) and decisions D-40 to D-49' },
    { title: 'Review', detail: 'consistency audit, Swedish language review, red team, unverified-claims backlog' },
  ],
}

const ROOT = '/home/user/Showcasewebsite2.0'

const COMMON = `
You are writing project documentation for WSM, a two-founder start-up in Tyreso (Stockholm area, Sweden) that sells done-for-you websites to local small businesses through outbound sales: the founders phone or email a business and propose a website design made for that business. No template catalogue. Sites are coded with AI assistance (Claude Code) by the founders; one founder is a developer. The company is not yet registered. Budget before first revenue: 5,000-25,000 SEK. Both founders are full-time and both sell and build.

READ THESE FIRST, IN FULL (they are short):
- ${ROOT}/docs/founder-interview.md   (the founders' own answers)
- ${ROOT}/docs/decisions.md           (THE SOURCE OF TRUTH - decision IDs D-01 ... D-39)
- ${ROOT}/docs/business/offer-and-pricing.md (price list and terms)

RESEARCH AVAILABLE (read the ones relevant to your document):
- ${ROOT}/docs/research/01-competitor-landscape-and-pricing.md  (R01, global)
- ${ROOT}/docs/research/02-business-model-and-unit-economics.md (R02, global)
- ${ROOT}/docs/research/08-sweden-competitors-and-pricing.md    (R08, Sweden prices)
- ${ROOT}/docs/research/09-sweden-market-and-customers.md       (R09, Sweden market, trust, verticals)
Research on customers/verticals (R03), tech stack (R04), sales (R05), legal/ops (R06), AI builders (R07), Swedish company/tax/legal (R10), Swedish outreach rules (R11) and the demo-first model (R12) is NOT finished: the web-search budget ran out. It will be done in a later pass.

HARD RULES
1. NO WEB SEARCH. Do not call WebSearch or any fetch tool - the budget is exhausted and calls will fail.
2. decisions.md wins. Never contradict it and never silently invent a new decision. If your document needs a choice that decisions.md does not make, write it as a clearly labelled "Proposed" default and also return it in new_proposals.
3. Facts that are not in the four research reports (laws, section numbers, tax rates, thresholds, fees, platform prices and terms, statistics) may be written from your general knowledge ONLY if you mark them inline with "(unverified)" and list each one in unverified_claims with the authority where it should be checked (e.g. verksamt.se, skatteverket.se, bolagsverket.se, konsumentverket.se, imy.se, pts.se, internetstiftelsen.se, riksdagen.se, the vendor's own pricing page). Never state such a fact as certain. If you are not reasonably confident, say "to be researched" instead of guessing. Do not invent URLs: name the organisation or its root domain only. Legal and tax content must carry the sentence "This is preparation material, not legal or tax advice."
4. Facts that ARE in the research reports: cite them as (R08), (R09 section 6) etc.
5. All money in SEK excluding moms unless stated. Key dates: interview 9 December 2026; outreach pilot batch by 23 December 2026; full-pace outreach from Monday 11 January 2027; 3-month checkpoint Friday 9 April 2027.
6. Audience: the two founders. Practical and concrete: steps, checklists, tables, examples. Plain English prose; anything said or sent to a customer is written in natural, idiomatic Swedish (use "du"/"ni" as a Swedish small-business owner would expect; short sentences; calm, honest, no hype), followed by a short English gloss in italics.
7. Style: no emojis, no filler, no marketing fluff, no "in today's digital world". Sentence-case headings. Each document starts with an H1 title, then a line "_Status: Draft v1, 9 December 2026. Items marked (unverified) are on the verification backlog._", then a 2-4 line "Purpose" paragraph, then the content. Link to other docs with relative Markdown links where helpful.
8. Write ONLY the file(s) assigned to you, with the Write tool, at the exact paths given. Do not edit any other file. Do not run git commands.
9. Then return the structured result.
`

const WRITERS = [
  {
    key: 'sales',
    files: ['docs/sales/outbound-playbook.md', 'docs/sales/scripts-sv.md'],
    brief: `YOUR DOCUMENTS
(1) ${ROOT}/docs/sales/outbound-playbook.md - the operating manual for WSM's outbound sales. Sections:
 - Principles: trust first. Explain the Swedish reputation problem of phone-sold websites (R09 section 6, R08 section B) and how every step of WSM's process is designed to look like the opposite (D-24).
 - Who to contact: qualification signals for leads from the existing list (no site, dead site, not mobile-friendly, Facebook/Instagram/Bokadirekt only, new company, good Google reviews but weak site), a simple 0-10 scoring sheet, who NOT to contact (chains, firms with 10+ employees, anyone who has opted out).
 - The demo ladder (D-20) with a time budget per level and exactly what may be used from public information in an unsolicited design (business name, trade, address, opening hours are low risk; their logo and photos are their copyright - use placeholders or clearly labelled drafts; mark the legal point unverified).
 - Channel playbooks: phone (best times by business type, the 20-second opener, the ask is permission to email the design - never a decision on the call), email (apply D-25), Instagram/Facebook DM, the meeting (agenda, showing the design, the three plans, founding-customer offer D-18, written offer afterwards), and the walk-in experiment (D-23).
 - Follow-up cadence (e.g. day 0, 2, 6, 12; maximum four touches, then stop) and the do-not-contact list.
 - Objection handling: a table of the 12 most likely objections ("vi behover ingen hemsida", "vi har Instagram/Bokadirekt", "for dyrt", "min brorson fixar det", "vi har blivit lurade forut / ar det har en bluff?", "skicka information", "ingen tid", "vi har redan en hemsida", "ring senare", "vad hander om ni lagger ner?", "kan jag aga sidan?", "varfor inte Wix?") with a short Swedish reply and English gloss for each, grounded in the offer.
 - Pipeline and CRM: stages (Lead, Qualified, Design made, Contacted, Replied, Meeting, Offer sent, Won, Live, Lost, Do-not-contact), the fields to record, and a recommendation to start in a shared spreadsheet kept OUTSIDE the git repository (D-26, GDPR).
 - Weekly rhythm and targets tied to the finance model: at a 3% close rate, 4 customers a month needs about 31 personalised approaches a week; 40 minutes per approach; give a concrete weekly timetable for two founders (who calls when, design blocks, build blocks, Friday review) reflecting D-31/D-32.
 - Metrics and the checkpoint dashboard (D-06): approaches, reply rate, meetings, offers, wins, hours per win, plan mix, days from yes to live; what "good" and "bad" look like after 100 and 300 approaches; the decision rules at the 9 April 2027 checkpoint.
 - Legal do and do not for outreach in Sweden - PRELIMINARY: everything here is (unverified) until R11 is done; keep it conservative (D-25).
(2) ${ROOT}/docs/sales/scripts-sv.md - ready-to-use Swedish texts, each followed by an English gloss: phone opener for a business with no website; phone opener for a business with an outdated website; what to say when asked "ar det har en bluff?"; voicemail; SMS after a missed call; first email to a company address (with sender identity and opt-out line); Instagram DM; follow-up 1 and 2; the "break-up" message; the written offer email presenting plans A, B, C and the six plain-language terms; the order confirmation email (the written yes - D-09, D-24); meeting agenda (15 minutes); the handover message at launch; the cancellation confirmation. Use placeholders like [Fornamn], [Foretag], [lank]. Write real Swedish with correct a/a/o characters (å, ä, ö). Never use the phrase "referenskund" in cold outreach (D-18). Never promise search rankings.`,
  },
  {
    key: 'company',
    files: ['docs/company/company-setup-sweden.md', 'docs/company/founder-agreement-outline.md'],
    brief: `YOUR DOCUMENTS
(1) ${ROOT}/docs/company/company-setup-sweden.md - how the two founders get a legal, invoice-capable company in Sweden with under 25,000 SEK (D-28, D-29). Almost everything here is general knowledge, so mark facts (unverified) rigorously and name where to check each. Sections:
 - Decision summary and what is still open.
 - Options compared in one table: handelsbolag (HB); aktiebolag (AB) now; two separate enskilda firmor that cooperate; invoicing through an egenanstallning/umbrella company as a temporary bridge; for each: set-up cost, time to be able to invoice, personal liability, how profit is taxed for the founders, bookkeeping and annual duties, credibility with business customers, how hard it is to switch later. Flag every figure (unverified).
 - Recommended path (D-29) with the reasoning, the main danger (joint and several personal liability in an HB - explain what it means in practice for two friends and how the partnership agreement and insurance reduce it), and the trigger to convert to an AB. Note that share capital in an AB is not a fee - it stays in the company.
 - Step-by-step checklist with expected lead times: check the name WSM (company-name search, .se domain, trademark search), write and sign the kompanjonsavtal, register the HB, apply for F-skatt and moms registration, open a business bank account (and why this can be the slowest step), choose bookkeeping/invoicing software, business insurance, register the domain, set up shared email. Say what can be done BEFORE registration is complete (outreach, demos, meetings, written offers that state the company is under registration) and what must wait (invoices with moms, taking payment). Timeline it against the dates: pilot outreach by 23 December 2026, full pace 11 January 2027.
 - First-year compliance calendar (moms returns, preliminary tax, year-end accounts, the partners' own tax returns) - all (unverified).
 - First-year budget in SEK as ranges, split into must-have before first invoice, monthly running costs, and optional; make it fit a 5,000-25,000 SEK start budget and compare with the 3,000 SEK/month fixed overhead assumed in the finance model.
 - What a 35,000 SEK/month profit means per founder after social fees and income tax - give the calculation method and a rough range, clearly (unverified), and point to Skatteverket's calculators.
 - Free help: Verksamt, Nyforetagarcentrum, Skatteverket's start-up information meetings, Almi - (unverified) that each is available locally.
 - Open questions for the founders.
(2) ${ROOT}/docs/company/founder-agreement-outline.md - an outline for the partnership agreement (kompanjonsavtal) between two friends with 50/50 ownership (D-30 to D-33). For each clause give: what it covers, the question the founders must answer, and a suggested starting position for THIS business: parties and purpose; ownership and capital put in; roles (D-32) and time commitment; decisions and how a 50/50 deadlock is broken; money - spending limits (D-33), when and how the founders take money out, reinvestment; bookkeeping access; intellectual property and customer contracts belong to the company; what happens at the 3-month checkpoint (D-06) and who decides to continue; one founder wants out / stops working / falls ill / dies - buy-out mechanism and a simple valuation formula; non-compete and no poaching of customers; confidentiality; conversion to an AB (D-29); dispute resolution. End with "12 questions to answer together before signing" and a note that a lawyer or Nyforetagarcentrum adviser should review the final text.`,
  },
  {
    key: 'terms-compliance',
    files: ['docs/company/customer-terms-outline.md', 'docs/company/compliance-checklist.md'],
    brief: `YOUR DOCUMENTS
(1) ${ROOT}/docs/company/customer-terms-outline.md - a plain-language outline of WSM's customer agreement (allmanna villkor) that implements D-07 to D-17. It is an outline for a lawyer or standard-terms review, not final legal text. For each clause: what it says in plain language, which decision it implements, and open legal questions. Clauses: parties; what WSM delivers (D-14) and what is extra (D-15); prices, moms and invoicing (D-07, D-09); no binding period and how to cancel (D-08); late payment and the suspension steps (D-10) - which fees and interest may be charged is (unverified); ownership and licence (D-11); buy-out and free handover after 24 paid months (D-12); the change allowance and what counts as a change versus new work (D-13); the customer's responsibilities (rights to text and photos they supply, accuracy of prices/menus/allergens, their own legal duties); WSM's responsibilities (hosting on a best-effort basis, backups, response time 2 working days); third-party services (booking platforms, maps, shop platforms) are the customer's own agreements; personal data - WSM as processor for contact-form data, need for a data processing agreement (unverified); limitation of liability; price changes with notice; ending the agreement from WSM's side; governing law. Then include, in Swedish with English gloss: the six plain-language terms as they should appear on the website (copy the meaning exactly from offer-and-pricing.md), a one-paragraph "what happens when you cancel", and the wording of the order confirmation that makes a phone agreement binding only after a written yes (D-09, D-24). Finish with a list of questions for a lawyer.
(2) ${ROOT}/docs/company/compliance-checklist.md - two checklists.
 Part A, for every customer site before launch: company information that must be shown on a business website in Sweden (unverified - e-handelslagen); cookies - design sites to set no non-essential cookies so no banner is needed, and handle embeds (Google Maps, Instagram, booking widgets, YouTube) with click-to-load or consent (unverified - LEK/PTS); contact forms and GDPR (privacy notice text, where form data goes, retention, processor agreement); accessibility baseline as a practical WCAG 2.1 AA checklist (contrast, headings, alt text, keyboard, forms, language attribute) and the Swedish accessibility law with its micro-enterprise exemption (unverified); images, fonts and icons - licences; AI-generated images - when acceptable and when misleading (never fake staff, fake premises, fake food for a real restaurant, fake reviews); customer-supplied photos; maps and review embeds; restaurant menus (allergen and price responsibility is the customer's); price information to consumers; pages for a webshop are out of scope here.
 Part B, for WSM's own operations: the lead list and GDPR (legal basis, what to record, retention, opt-out list, keeping it out of git - D-26); marketing-law rules for email and phone (unverified, D-25); recording calls; WSM's own website duties (company info, privacy policy, published terms - D-19); using a business's name, logo and photos in an unsolicited design (copyright and trademark - unverified; safe defaults); honest marketing claims (no ranking promises, concept designs labelled as concepts, no invented testimonials).
 Each item: what to do, why, status column (To do), and (unverified) + where to check when it is a legal fact.`,
  },
  {
    key: 'tech',
    files: ['docs/tech/architecture.md', 'docs/tech/showcase-site-spec.md'],
    brief: `YOUR DOCUMENTS
(1) ${ROOT}/docs/tech/architecture.md - the technical plan (D-34 to D-39). The reader is the developer-founder plus Claude Code sessions that will implement it. Sections:
 - Goals and constraints: cost per site near zero, a personalised demo in about 40 minutes of total effort per approach, yes-to-live in 5 working days, changes handled in minutes, two people maintaining 50-200 sites, no customer CMS (D-36), link/embed instead of build (D-37).
 - Recommended stack (Proposed, D-35): Astro static sites, TypeScript, a small design-token system with plain CSS or Tailwind (pick one and justify), hosted on Cloudflare (Pages or Workers static assets - note which is current is (unverified)), GitHub repository, pnpm workspaces.
 - Repository layout, concretely: apps/web (WSM's own site), packages/ui (shared sections: hero, services, price list, menu, gallery, reviews, booking, map, contact, footer), packages/site-kit (typed schema for a site config, SEO and LocalBusiness structured data helpers), kits/salon, kits/restaurant, kits/trades (D-39), sites/<slug>/ (one folder per prospect or customer: site.config.ts, content, images), tools/ (new-site scaffolder, finance model, later a site-audit script), docs/. Show an example site.config.ts with realistic fields (name, trade, address, phone, opening hours, services with prices, booking URL, menu, colours, languages, plan, status: demo/live).
 - Demo previews: one deployment per site folder, preview hostnames such as <slug>.demo.<wsm-domain>, always noindex, a visible "Utkast - forslag fran WSM" ribbon, expiry and deletion after 30 days without reply, no real customer logo or photos unless supplied (see compliance checklist).
 - Going live: custom domain in the customer's name (D-11), DNS change checklist that never touches MX records (do not break their email), SSL, redirects from old URLs, search console, uptime monitor.
 - Forms (serverless function plus a transactional email provider, spam protection), analytics without cookies, image optimisation, fonts self-hosted, performance and accessibility budgets (Lighthouse 90+ on mobile) enforced in CI, i18n for Swedish plus optional English.
 - Integrations by link or embed (D-37): Bokadirekt and other booking systems, Foodora/Wolt and own ordering links, Google Maps and reviews, Instagram, Swish/Klarna only via hosted checkout; webshops on a hosted shop platform by separate quote (D-17).
 - The AI workflow: how Claude Code is used for (a) a demo from a lead record, (b) the full build from the intake answers, (c) change requests: message -> branch -> preview link -> merge -> deploy, with a human check every time; prompts and conventions belong in CLAUDE.md; a time log per site.
 - Security and data: no secrets or customer personal data or lead lists in git (D-26), least-privilege API tokens, two-factor authentication everywhere, both founders have access to every account (bus factor), backups are the git history plus exports.
 - Cost per site per month at 10, 50 and 200 sites - every figure (unverified) until R04 is done; state the assumptions.
 - Alternatives considered and why not: WordPress, Webflow/Framer, white-label builders (R01 reports about 17-19 USD per extra site per month for Duda, LOW confidence), Next.js on Vercel (hobby tier commercial-use restriction is (unverified)), one multi-tenant app.
 - Build order as milestones: M0 repository skeleton and WSM one-page site (before 23 December 2026), M1 first starter kit and demo pipeline, M2 second and third kits, forms, CI quality gates (by 11 January 2027), M3 first customer live checklist, M4 change-request flow and monitoring. Open technical questions.
(2) ${ROOT}/docs/tech/showcase-site-spec.md - the specification for WSM's own website (the repository is named Showcasewebsite2.0). In an outbound model the site is a credibility check after a call, not a shop (D-19, D-24, D-38). Sections: purpose and visitors; the three questions it must answer in 10 seconds (are these real people, what does it cost, what am I tied to); page list with Swedish page names and URL slugs plus English mirrors (Hem, Exempel, Priser, Sa funkar det, Om oss, Vanliga fragor, Kontakt, Villkor, Integritetspolicy); for each page the content outline with key Swedish copy lines (headline, sub-line, calls to action) and English gloss; the trust elements (founders' real names and photos, Tyreso, organisation number once registered, published prices and the six plain-language terms, an FAQ that answers scam fears directly); how to show examples BEFORE there are customers (concept designs for invented businesses, clearly labelled "Konceptdesign", never fake customers or testimonials); calls to action (phone, email, book a 15-minute call); what must NOT be on the site (ranking promises, stock-photo teams, countdown timers, fake scarcity); technical requirements (static, fast, accessible, no non-essential cookies, Swedish first with /en/); scope by date - MVP one-pager by 23 December 2026, full v1 by 11 January 2027, later: pages per trade and per area for inbound search; an acceptance checklist.`,
  },
  {
    key: 'operations',
    files: ['docs/operations/delivery-sop.md'],
    brief: `YOUR DOCUMENT
${ROOT}/docs/operations/delivery-sop.md - the end-to-end standard operating procedure from lead to live site to cancellation. Sections:
 - The flow in one table: stage, who owns it (Sales lead / Tech lead per D-32), target time, definition of done. Stages: lead, qualify, design level 1, contact, design level 2, meeting, written offer, written yes (order confirmation - D-09, D-24), intake, build, one review round, invoice start fee or one-off (D-09), launch, Google Business Profile, handover, care, monthly invoice, non-payment (D-10), cancellation or buy-out (D-12).
 - Targets: written yes to live in 5 working days; change requests answered within 2 working days; at most 3 builds in progress at once.
 - Intake: content collection is the usual cause of delay - WSM writes the text from a 10-minute call plus public information, the owner only confirms; photo session as a paid extra (D-15). Include the intake questionnaire in Swedish (about 12 questions: name and what you do, services and prices, opening hours, address, phone, booking system, social accounts, existing domain and who controls it, existing email addresses, photos, what customers should do on the site, anything that must not be said) with English gloss.
 - Build: start from a starter kit (D-39), definition of done for a site (content complete, mobile check, performance and accessibility budgets, compliance checklist passed, forms tested, structured data valid).
 - Launch checklist including the DNS change checklist (record current DNS first, never change MX records, lower TTL beforehand, verify email still works after), domain registered in the customer's name (D-11), redirects, Google Business Profile link, test of every link and form on a phone.
 - Handover: the message sent to the customer, how they request changes (one email address and one phone number), what is included (D-13).
 - Care: handling a change request step by step, logging minutes per site, what to do when the 60 minutes are exceeded, a monthly 10-minute health check per site.
 - Money: when each invoice is sent, payment terms (Proposed: 10 days for the start fee, monthly fee invoiced in advance - check legal norms, (unverified)), the non-payment steps (D-10) as a dated timeline with the Swedish text of the reminder and the written warning.
 - Cancellation and offboarding: confirmation message, last day of service, buy-out option (D-12), what is handed over for plan C or after buy-out (source files, content, images, a short instruction), domain stays with the customer, data deletion.
 - Tool stack for two people on a small budget: shared inbox and one phone number, a spreadsheet CRM, bookkeeping and invoicing software, password manager, uptime monitor, time log, file storage for customer assets - recommend categories and criteria, name well-known options only as examples with costs marked (unverified).
 - Weekly operations review (15 minutes every Friday): numbers to look at and decisions to take.`,
  },
  {
    key: 'risks',
    files: ['docs/risks.md'],
    brief: `YOUR DOCUMENT
${ROOT}/docs/risks.md - the risk register. Be blunt; the founders asked to be challenged. Sections:
 - The five risks most likely to kill the business in the first 6 months, each with one paragraph and the concrete actions for the first 30 days.
 - Full register as a table (at least 22 rows): ID, risk, likelihood (Low/Medium/High), impact (Low/Medium/High), early-warning signal, mitigation, owner (Sales lead / Tech lead / Both). Cover at least: no sales experience and "both do both" (D-31); the reputation of phone-sold websites in Sweden; a close rate below 2% (the finance model needs about 3%); no binding period leading to early cancellations (D-08) and plan B customers who pay 2,985 kr for 32 hours of work; cash - a 5,000-25,000 SEK budget against about 3,000 SEK/month of costs; personal liability in a handelsbolag (D-29); a founder dispute or one founder leaving; saturated 299-399 SEK/month competitors and AI site builders; "take everything" (D-16) - scope creep and webshops; customers slow to deliver content; breaking a customer's email during a DNS change; outreach law and GDPR on the lead list (D-25, D-26); copyright or trademark complaints about unsolicited designs that use a business's logo or photos; accessibility and cookie rules on delivered sites; dependence on one sales channel; Tyreso being too small a market (R09 estimates a home region lasts months, not years); restaurant bankruptcies; unpaid invoices; a security incident or accidental exposure of the lead list; platform or tool price changes (hosting, AI tools); decisions built on research that is still unverified; holiday timing of the launch; a name clash for "WSM"; burnout with two full-time founders and no income for months; support load growing past the included 60 minutes.
 - Assumptions we are betting on: a table of the 10 most important assumptions (close rate 3%, 40 minutes per approach, 10 hours delivery, 20 minutes support per site per month, monthly churn 4%, plan mix 60/25/15, fixed costs 3,000 SEK/month, 5 customers by the checkpoint, owners accept about 12,000 SEK in year 1, the developer-founder can keep AI-built sites reliable) with how and when each is tested and what result changes the plan.
 - Checkpoint rules: restate D-06 and propose what to look at on 9 April 2027 and the three possible outcomes (continue, change, stop).`,
  },
]

const WRITER_SCHEMA = {
  type: 'object',
  properties: {
    files: { type: 'array', items: { type: 'string' } },
    summary: { type: 'string', description: 'What the document(s) contain, max 150 words' },
    unverified_claims: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          claim: { type: 'string' },
          where_to_verify: { type: 'string' },
          priority: { type: 'string', enum: ['high', 'medium', 'low'] },
        },
        required: ['claim', 'where_to_verify', 'priority'],
      },
    },
    new_proposals: { type: 'array', items: { type: 'string' }, description: 'Choices you had to make that decisions.md does not cover' },
    questions_for_founders: { type: 'array', items: { type: 'string' } },
  },
  required: ['files', 'summary', 'unverified_claims', 'new_proposals', 'questions_for_founders'],
}

const REVIEW_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          file: { type: 'string' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          issue: { type: 'string' },
          fix_applied: { type: 'boolean' },
          detail: { type: 'string' },
        },
        required: ['file', 'severity', 'issue', 'fix_applied', 'detail'],
      },
    },
    summary: { type: 'string' },
  },
  required: ['findings', 'summary'],
}

phase('Draft')
const drafts = (await parallel(WRITERS.map(w => () =>
  agent(`${COMMON}\n${w.brief}`, { label: `write:${w.key}`, phase: 'Draft', schema: WRITER_SCHEMA })
    .then(r => r ? { ...r, key: w.key } : null)
))).filter(Boolean)
log(`Drafts done: ${drafts.length}/${WRITERS.length}`)
const failed = WRITERS.filter(w => !drafts.find(d => d.key === w.key)).map(w => w.key)
if (failed.length) log(`FAILED writers: ${failed.join(', ')}`)


// ---------------------------------------------------------------------------
// Reconcile: the drafts were written before research run 1 (R10-R13) arrived.
// ---------------------------------------------------------------------------
const R = `${ROOT}/docs/research`
const RECONCILE_COMMON = `
You are updating documentation for WSM: two founders in Tyreso, Sweden, who sell done-for-you websites to local small businesses by outbound sales (they contact a business with a design already made for it). The document(s) named below were drafted BEFORE new research arrived, so they contain statements marked "(unverified)" and miss several new decisions. Bring them up to date.

READ FIRST, IN FULL:
- ${ROOT}/docs/decisions.md - the source of truth. It was updated after the drafts were written: see the section "Added after research run 1" (D-40 to D-49), the rewritten D-25, the longer D-24, D-29, D-20, D-21, D-10, D-11, and the change log at the bottom.
- ${ROOT}/docs/business/offer-and-pricing.md - it now has SEVEN plain-language terms (the seventh is the 14-day right, D-40) and prices including moms.
- ${R}/13-sweden-verified-facts.md (R13) - fifteen legal and tax questions checked against the authorities' own pages, with a "Still unchecked" list at the end.
- ${ROOT}/plan.md - the dates.
Then read the research named for your document(s) below, and then your document(s).

DO THIS, editing in place (Edit tool; use Write when the changes are extensive):
1. Every statement marked "(unverified)": if R10, R11, R12 or R13 answers it, replace it with the checked fact, remove the mark and cite the report, e.g. "(R13 Q4)" or "(R10 section 8)". If the research contradicts the draft, correct the draft. Keep "(unverified)" ONLY where the research did not check the point (see R13 "Still unchecked" and each report's "Not researched" list). Do not invent facts and do not un-mark anything the research does not support.
2. Unmarked statements of law, tax, fees or deadlines that the research contradicts: correct them too. Corrections to look for: a business buyer, sole traders included, has NO statutory right of withdrawal (WSM offers 14 days voluntarily, D-40); registering a handelsbolag takes about 12 working days and F-skatt another 2-6 weeks, so the first invoice is late January or February 2027 and nothing can be invoiced before; HB fee about 1,800 kr plus 250 kr for the beneficial-owner filing; AB about 2,400 kr plus 250 kr and 25,000 kr share capital; the 450 kr late-payment compensation comes from lag (1981:739) 4 a paragraph; late interest is 10 % a year through 31 December 2026; e-mail to sole traders needs prior consent, e-mail to a company's general address does not, a named employee's work address is unsettled; phone calls are allowed unless the person has said no; NIX does not apply to a call aimed at an active firm; calls are never recorded (D-24); micro-enterprise services are exempt from the 2025 accessibility law, so never sell on legal fear; the .se domain holder is always the customer.
3. Apply the changed and new decisions wherever your document touches them: D-24, D-25, D-29, D-40 (seven terms, not six), D-41 (what an unsolicited design may contain; banner; deleted after 21 days - not 30), D-42 (lead tagging by company form and source, do-not-contact list, one-page legitimate-interest assessment, saying where the details came from), D-43 (at most four contacts in 14 days), D-44 (the first 100 approaches are an experiment: 50 with a level-1 image, 50 without), D-45 (getting paid), D-46 (insurance), D-47 (three clauses in the terms), D-48 (the DNS launch rule), D-49 (prices excl. and incl. moms; moms registration from the start).
4. Dates: organisation number about 30 December 2026 if the HB is filed by 11 December; F-skatt and moms number mid-January to mid-February 2027; no invoice before that; the pilot batch by 23 December 2026 is 30 phone calls only, said openly to come from a newly started company; full pace from Monday 11 January 2027; checkpoint Friday 9 April 2027; a government inquiry on telephone sales reports on 15 January 2027.
5. Make the document easier to use. Put a "Start here" box (at most 8 lines) directly under the Purpose paragraph: what to do first. Delete repetition and generic advice the founders would not act on. Do NOT delete checklists, tables, scripts, decisions or anything specific to WSM, and do not pad.
6. Change the status line to: "_Status: Draft v2, 9 December 2026, updated after research run 1 (R10-R13). Items still marked (unverified) are on the verification backlog._"

RULES: NO WEB SEARCH - do not call WebSearch or any fetch tool. decisions.md wins; never contradict it. Edit ONLY the file(s) assigned to you - not decisions.md, offer-and-pricing.md, plan.md, the research reports or anything else. Money in SEK excluding moms unless stated. Anything said or sent to a customer is in natural Swedish with correct å, ä, ö, followed by a short English gloss in italics. Legal and tax content keeps the sentence "This is preparation material, not legal or tax advice." No emojis. Do not run git commands. Then return the structured result.
`

const RECONCILERS = [
  {
    key: 'sales',
    files: ['docs/sales/outbound-playbook.md', 'docs/sales/scripts-sv.md'],
    research: `${R}/11-sweden-outreach-rules-reputation-and-payments.md (R11, all of it) and ${R}/12-outbound-demo-first-model.md (R12, all of it)`,
    extra: `For the playbook: rebuild the channel section around R11 section 6 (first touch, permission, demo, follow-up, offer, contract, invoice - one column for sole traders, one for AB/HB) and its Do / Do not lists; use R12 section 2 for prospect scoring, the demo ladder with minutes per level, the presentation steps, the cadence (D-43), the pipeline stages and the metrics and kill criteria; add the D-44 experiment and R12's funnel table; state plainly that nobody publishes a close rate for this method and that the one Swedish first-hand account found ended with two customers at 600 kr a month. The legal do/do-not section is no longer preliminary: write it from R13 Q1-Q3 and Q9.
For the scripts: every phone opener gives full name, WSM and Tyreso in the first sentence, says plainly that it is a sales call, asks for permission to send the picture or link, says nothing is decided on the phone and that there is no binding period, and offers to remove the business from the list (see the examples in R11 section 6). There is NO cold e-mail, SMS or DM script addressed to a sole trader - only "after they said yes on the phone" versions. The cold e-mail to an AB/HB says that it is advertising, who sends it, where the address was found, and how to opt out. The DM asks before sending a link. Never "referenskund", "utvald", "gratis" or "kampanjen slutar". The written offer and the order confirmation show the three plans excl. and incl. moms, the SEVEN plain-language terms including the 14-day right, and that the invoice comes only after written approval of the design. Add a short reply for "Var har ni fatt mitt nummer ifran?" and for "Spelar ni in samtalet?" (answer: no).`,
  },
  {
    key: 'company',
    files: ['docs/company/company-setup-sweden.md', 'docs/company/founder-agreement-outline.md'],
    research: `${R}/10-sweden-company-tax-and-legal.md (R10, all of it)`,
    extra: `For company set-up: replace the comparison table, fees, lead times, tax explanation, compliance calendar and first-year budget with R10's checked figures (sections 1-5, 10-12) and R13 Q4-Q8; use R10's decision tree and registration checklist; add the personal-situation check that must happen BEFORE filing (R10 section 6); explain the invoicing-company bridge and why it is only an emergency measure; state the AB triggers from D-29 and that there is no conversion - a new AB is formed and every contract moves (hence the assignment clause, D-47); point to NyforetagarCentrum / Start-Up Stockholm for free advice.
For the partnership agreement outline: use R10 section 7 (what the sources say such an agreement contains, prices of the options, Almi's free Avtalsguiden) and add clauses for: the AB conversion triggers, who owns the shared code library, the customer contracts and the lead list if one founder leaves, and how each founder's tax on undistributed profit is handled (each is taxed on half the profit whether or not it is taken out - R13 Q7).`,
  },
  {
    key: 'terms-compliance',
    files: ['docs/company/customer-terms-outline.md', 'docs/company/compliance-checklist.md'],
    research: `${R}/10-sweden-company-tax-and-legal.md (R10 sections 8 and 9), ${R}/11-sweden-outreach-rules-reputation-and-payments.md (R11 sections 2 and 5), ${R}/12-outbound-demo-first-model.md (R12 section 2.2)`,
    extra: `For the terms outline: add clauses for the 14-day right (D-40), the three clauses in D-47 (assignment to a successor company; written transfer of rights for plan C and buy-outs with a permanent licence to WSM's shared building blocks; liability cap), the late-payment ladder with the statutory tools (R13 Q10), the invoice fields required by law (R10 section 8), and the data-processing agreement (R10 section 9). The Swedish "plain-language terms" must now be the SEVEN points exactly as in offer-and-pricing.md.
For the compliance checklist: Part A (every customer site) now rests on R13 Q11-Q14 and R10 section 9 - identity details in the footer, no non-essential cookies and click-to-load embeds, data-processing agreement, accessibility as a quality point not a legal threat, domain in the customer's name. Part B (WSM's own operations) rests on R13 Q1-Q3 and Q15 and on D-41 and D-42 - the channel-by-company-form table, the content of every marketing e-mail, the do-not-contact list, the legitimate-interest assessment, telling people where their details came from, no call recording, and exactly what an unsolicited design may and may not contain.`,
  },
  {
    key: 'tech',
    files: ['docs/tech/architecture.md', 'docs/tech/showcase-site-spec.md'],
    research: `${R}/12-outbound-demo-first-model.md (R12 sections 2 and 4), ${R}/10-sweden-company-tax-and-legal.md (R10 section 9)`,
    extra: `For the architecture: the demo pipeline follows R12 section 2.3-2.4 - one artefact shown in steps (a starter kit plus one small data file per prospect renders a one-page draft; a phone-width screenshot of it is level 1; deploying it after a fact check is level 2); time targets 10 and 45 minutes; private link on a random path, noindex, not in any sitemap, banner, forms and booking buttons disabled, "this proposal has expired" page after 21 days (D-41); open tracking from server logs without cookies; the launch rule D-48 with R12 section 2.6; an identity footer component with the e-handelslagen details (R13 Q11) in every kit; no non-essential cookies and click-to-load embeds (R13 Q12). Cloudflare Pages free plan: 500 builds a month, unlimited preview deployments, 100 custom domains per project (R12, HIGH); other platform figures stay (unverified) until R04.
For the website spec: follow R12 section 4 - add the page "Har du fatt ett forslag fran oss?" (why we made it, where the details came from, how to have it deleted), the founders with faces, names, town and direct numbers, prices excl. and incl. moms (D-49), the SEVEN plain-language terms, an FAQ that answers scam fears (no binding, who owns the domain, what happens if I stop paying, do I decide on the phone - no, where did you get my number, do you record calls - no), a statement that WSM follows the industry code for phone sales between businesses (D-24), concept examples labelled as examples, one call to action (book a 15-minute call), and the warning about thin per-town pages. What the site says must match the phone script word for word.`,
  },
  {
    key: 'operations',
    files: ['docs/operations/delivery-sop.md'],
    research: `${R}/12-outbound-demo-first-model.md (R12 sections 2.4 to 2.7), ${R}/11-sweden-outreach-rules-reputation-and-payments.md (R11 sections 5 and 6), ${R}/10-sweden-company-tax-and-legal.md (R10 section 8)`,
    extra: `Bring in: the 14-day right in the order confirmation and what happens to a paid start fee if it is used (D-40); invoices only once the organisation number, F-skatt and moms number exist, with the required invoice fields (R10 section 8); the payment set-up in D-45 and the non-payment timeline with the statutory tools (R13 Q10: 10 % interest, 450 kr, 60 kr reminder if agreed, Kronofogden 300 kr); the DNS launch rule D-48 with R12 section 2.6 as the checklist; R12's yes-to-live timetable; demo deletion after 21 days; the data-processing agreement at onboarding; software price indications from R10 section 5 and payment fees from R11 section 5 (keep their confidence labels).`,
  },
  {
    key: 'risks',
    files: ['docs/risks.md'],
    research: `the "Key takeaways" and "What this means for us" sections of ${R}/10-sweden-company-tax-and-legal.md, ${R}/11-sweden-outreach-rules-reputation-and-payments.md and ${R}/12-outbound-demo-first-model.md`,
    extra: `Update likelihoods, signals and mitigations with what is now known: unlimited joint liability in the HB and each founder taxed on half the profit whether or not it is taken out; no invoice possible before late January or February 2027; the pilot runs before the company has an organisation number; the law gives the buyer nothing (oral yes binds, no withdrawal right) which is why trust is the whole game; the only Swedish first-hand account ended with two customers at 600 kr a month; nobody publishes a close rate; photos and logos in unsolicited designs (PMOD 2019:27); breaking e-mail by moving name servers; 15-25 % of invoices arriving late; a possible change in telephone-sales law after the inquiry of 15 January 2027; the conversion to an AB meaning a new organisation number. Add risks that the research surfaced and the register lacks. Point each mitigation at the decision that carries it (D-40 to D-49).`,
  },
]

const RECONCILE_SCHEMA = {
  type: 'object',
  properties: {
    files: { type: 'array', items: { type: 'string' } },
    changes_summary: { type: 'string', description: 'What changed, max 200 words' },
    corrected_facts: { type: 'array', items: { type: 'string' }, description: 'Statements that were wrong in the draft and are now corrected' },
    still_unverified: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          claim: { type: 'string' },
          where_to_verify: { type: 'string' },
          priority: { type: 'string', enum: ['high', 'medium', 'low'] },
        },
        required: ['claim', 'where_to_verify', 'priority'],
      },
    },
  },
  required: ['files', 'changes_summary', 'corrected_facts', 'still_unverified'],
}

phase('Reconcile')
const reconciled = (await parallel(RECONCILERS.map(r => () =>
  agent(`${RECONCILE_COMMON}
YOUR DOCUMENT(S):
${r.files.map(f => `- ${ROOT}/${f}`).join('\n')}

RESEARCH FOR YOU: ${r.research}

SPECIFIC TO YOUR DOCUMENT(S):
${r.extra}`, { label: `reconcile:${r.key}`, phase: 'Reconcile', schema: RECONCILE_SCHEMA })
    .then(x => x ? { ...x, key: r.key } : null)
))).filter(Boolean)
log(`Reconciled: ${reconciled.length}/${RECONCILERS.length}`)
const notReconciled = RECONCILERS.filter(r => !reconciled.find(x => x.key === r.key)).map(r => r.key)
if (notReconciled.length) log(`NOT reconciled (agent failed): ${notReconciled.join(', ')}`)

const stillOpen = reconciled.flatMap(x => (x.still_unverified || []).map(c => ({ ...c, from: x.key })))

phase('Review')
const REVIEW_COMMON = `
You are reviewing the documentation set of WSM, a two-founder start-up in Tyreso (Sweden) selling done-for-you websites to local small businesses by outbound sales. Use Glob to list every Markdown file under ${ROOT} (README.md, CLAUDE.md, plan.md, progress.md and everything under docs/). The research reports under docs/research/ whose names start with a number (01, 02, 08, 09, 10, 11, 12, 13) are source material: read them when you need to check a figure, but do NOT edit them. ${ROOT}/docs/decisions.md is the source of truth (49 decisions, D-01 to D-49), with ${ROOT}/docs/business/offer-and-pricing.md for prices and the SEVEN plain-language terms and ${ROOT}/docs/founder-interview.md for what the founders actually said. Report 13 (R13) holds fifteen legal and tax facts checked against the authorities. NO WEB SEARCH is available - do not call WebSearch. Do not run git commands.
`

const reviews = (await parallel([
  () => agent(`${REVIEW_COMMON}
ROLE: consistency auditor. Read decisions.md, offer-and-pricing.md, founder-interview.md, plan.md and R13 first, then every other document in full.
Find and FIX IN PLACE (Edit tool) every place where a document contradicts the source of truth or another document: prices (excl. and incl. moms), fees, percentages, the three plans, the no-binding rule, the 14-day right, the number of plain-language terms (seven), non-payment steps, buy-out figures, change allowance, follow-up rhythm (four contacts in 14 days), demo deletion (21 days), dates (organisation number about 30 December 2026, pilot of 30 phone calls by 23 December 2026, full pace 11 January 2027, telephone-sales inquiry 15 January 2027, checkpoint 9 April 2027, first invoice late January or February 2027), decision IDs that point to the wrong decision, roles, company form, scope, founders' answers misquoted, legal or tax facts that differ from R13, finance figures that differ from docs/business/finance-model.md, counts (49 decisions; which research reports are done), broken relative links between documents (check that each linked file exists), and arithmetic errors (re-do every sum you see). Do not change decisions.md, offer-and-pricing.md or founder-interview.md unless they contradict EACH OTHER - in that case do not edit, report it as high severity. Do not rewrite style. Report every finding with whether you fixed it.`,
    { label: 'review:consistency', phase: 'Review', schema: REVIEW_SCHEMA }),
  () => agent(`${REVIEW_COMMON}
ROLE: red team. You are an experienced owner of a small Swedish web agency who has sold websites to local businesses for ten years, sitting next to a sceptical investor. Read the whole documentation set, including research reports 10-13. Do NOT edit any file. Report, bluntly and specifically:
- where the plan is unrealistic (minutes per approach, close rate, 5 working days to live, two founders doing everything, the money, the dates around Christmas, selling before the company can invoice);
- contradictions and gaps between documents; steps that are missing between "owner says yes" and "money in the bank";
- anything in the sales playbook or scripts that would make a Swedish small-business owner distrust WSM, or that breaks WSM's own rules (D-18, D-24, D-25, D-41, D-42);
- advice that still rests on (unverified) legal or tax statements and should be softened or blocked until checked;
- where the documents are too long or too abstract for two founders who start calling in two weeks - name the sections to cut;
- the 10 changes that would most improve the plan, in priority order.
Each finding: file, severity, issue, detail with a concrete suggested fix. fix_applied is always false.`,
    { label: 'review:red-team', phase: 'Review', schema: REVIEW_SCHEMA }),
])).filter(Boolean)

const reviews2 = (await parallel([
  () => agent(`${REVIEW_COMMON}
ROLE: native Swedish editor with a background in B2B sales to small businesses. Review EVERY piece of Swedish text in the documentation set (mainly docs/sales/scripts-sv.md, but also Swedish lines in the playbook, the customer terms outline, the delivery SOP, the showcase site spec, the compliance checklist and offer-and-pricing.md). FIX IN PLACE with the Edit tool:
- unidiomatic, stiff or machine-translated Swedish; wrong word choice; anglicisms; wrong or missing å/ä/ö; inconsistent du/ni; sentences too long to say on a phone call;
- tone: a Swedish small-business owner should hear a calm, honest local person - no hype, no pressure, no "fantastiskt erbjudande", no exclamation marks in cold outreach;
- WSM's own rules: full name, WSM and Tyresö in the first sentence and "det här är ett säljsamtal" said plainly (D-24); never "referenskund", "utvald", "gratis" or "kampanjen slutar" in cold outreach (D-18); never ask for a decision on the phone, always offer to send it in writing; no cold e-mail, SMS or DM text addressed to a sole trader - only versions for after a logged yes (D-25); every cold e-mail to a company says it is advertising, who sends it, where the address was found and how to opt out; calls are not recorded; prices always "exkl. moms" with the amount "inkl. moms" beside it in written offers (D-49); no promises about Google rankings; nothing that tells an owner the law forces them to buy a site;
- prices and terms in Swedish text must match offer-and-pricing.md exactly (4 900 kr + 595 kr/mån; 995 kr/mån; 12 900 kr; ingen bindningstid; 14 dagar att ångra sig; seven points).
Keep each English gloss in sync with the Swedish you change. Do not edit decisions.md or the numbered research reports. Report each finding with whether you fixed it.`,
    { label: 'review:swedish', phase: 'Review', schema: REVIEW_SCHEMA }),
  () => agent(`${REVIEW_COMMON}
ROLE: unverified-claims auditor. Research reports R01, R02, R08, R09 (prices, market, business model) and R10, R11, R12, R13 (Swedish company and tax law, outreach rules and payments, the demo-first method, fifteen checked legal facts) are the only sources. Every OTHER factual statement in the documentation (law, tax, fees, lead times, platform prices, limits and terms, tool prices, statistics) comes from general knowledge and must be visibly marked.
1. Read every document (not the numbered research reports). For each factual statement that no report supports and that is NOT marked, add "(unverified)" inline with the Edit tool. Where a statement is marked "(unverified)" but R10-R13 clearly answer it, replace the mark with the citation (e.g. "(R13 Q6)") and correct the statement if it differs. Do not mark the founders' own decisions, WSM's own prices, or the finance model's stated assumptions. Spot-check 20 citations of R08-R13 against the reports and fix or flag any that misstate the report.
2. Write ${ROOT}/docs/research/verification-backlog.md: an H1 title, a status line "_Updated 9 December 2026 after research run 1. Items here have not been checked against a source._", a short explanation, then one table per priority (High = a wrong answer could cause legal trouble or a wrong company or price decision in the first month; Medium; Low) with columns: ID (V-001 ...), claim as written, document(s) where it appears, why it matters, where to check (authority or vendor name / root domain - do not invent deep URLs), status (Open). Merge duplicates. Include: every statement still marked "(unverified)" in the documents; every item in R13's "Still unchecked" list; the items in the "Not researched" lists of R10, R11 and R12 that affect a decision; and the items reported by the editors, listed below.
3. Add a section "Answered by research run 1" - a table of the most important questions that were open before and are now answered, each with the one-line answer and the R13 question number (Q1 to Q15).
4. End the file with a section "Research still to run": R03 customers and trades, R04 tech stack and delivery, R06 operations and tools, R07 AI builders and differentiation, a local-market report on Tyresö and its neighbours, and the independent fact-check of R01, R02, R08 and R09. Note that the planned R05 (sales and acquisition) is covered by R11 and R12.
Items reported by the editors (JSON):
${JSON.stringify(stillOpen).slice(0, 60000)}
Report findings (each newly marked or un-marked statement can be summarised per document rather than listed one by one).`,
    { label: 'review:unverified-claims', phase: 'Review', schema: REVIEW_SCHEMA }),
])).filter(Boolean)

return {
  drafts: drafts.map(d => ({ key: d.key, files: d.files, summary: d.summary, new_proposals: d.new_proposals, questions_for_founders: d.questions_for_founders })),
  failed,
  reconciled: reconciled.map(x => ({ key: x.key, files: x.files, changes_summary: x.changes_summary, corrected_facts: x.corrected_facts, still_unverified_count: (x.still_unverified || []).length })),
  notReconciled,
  reviews: [...reviews, ...reviews2],
}
