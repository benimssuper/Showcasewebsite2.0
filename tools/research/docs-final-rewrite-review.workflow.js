export const meta = {
  name: 'wsm-docs-final-rewrite-and-review',
  description: 'Rewrite the ten WSM working documents to hard word budgets, applying research run 2 and the revised decisions; then four reviewers (consistency, Swedish, unverified-claims backlog, red team)',
  phases: [
    { title: 'Rewrite', detail: '6 editors: apply run 2 and the revised decisions, cut to a word budget' },
    { title: 'Review', detail: 'consistency audit, Swedish language review, unverified-claims backlog, red team' },
  ],
}

const ROOT = '/home/user/Showcasewebsite2.0'
const R = `${ROOT}/docs/research`

const COMMON = `
You are editing working documents for WSM: two founders in Tyreso, Sweden, with no sales experience, who start phoning local small businesses in two weeks to sell done-for-you websites. They contact each business with a design already made for it. One founder is a developer. The documents are the manual they will work from.

THE PROBLEM YOU ARE FIXING
The current drafts are far too long (10,000-24,000 words each) and predate the latest research. Nobody will read them. Rewrite your document(s) so that a founder can read each one in 15-20 minutes and act on it. The word budget below is a HARD MAXIMUM - count the words when you are done (wc -w) and cut again if you are over.

READ FIRST, IN FULL (these are the source of truth and they are short):
- ${ROOT}/docs/decisions.md - 51 decisions, D-01 to D-51. Many were revised today; read every row and the change log at the bottom. This file wins over everything, including the draft you are rewriting.
- ${ROOT}/docs/business/offer-and-pricing.md - prices, what is included, the SEVEN plain-language terms, the falling buy-out table, and "What sets WSM apart - and what does not".
- ${ROOT}/plan.md - dates, tasks, the start budget.
- ${R}/summary.md - what all thirteen research reports found, with report numbers.
- ${R}/13-sweden-verified-facts.md - fifteen legal and tax facts checked against the authorities (cite as R13 Q1 ... Q15).
- ${ROOT}/docs/open-questions.md - what is still for the founders to decide (Q-01 to Q-50).
Then read the research named for your document(s), then the current draft(s).

HOW TO REWRITE
1. Keep what a founder DOES or SAYS: checklists, tables, scripts, steps, numbers, decisions. Cut what merely explains, repeats another document, restates research, hedges, or describes the document itself. Where research backs a rule, give the rule and the citation - "(R13 Q1)", "(R04 section 1.3)" - not the research.
2. Do not repeat content that lives in another document: link to it with a relative Markdown link. Prices and terms live in offer-and-pricing.md; decisions in decisions.md; dates in plan.md.
3. Tables for anything with three or more parallel items. One idea per bullet. Short sentences. Plain words. No emojis, no filler, no "it is important to note".
4. Structure: H1 title; the line "_Status: v3, 9 December 2026, after research runs 1 and 2. Items marked (unverified) are on the verification backlog._"; a "Purpose" paragraph of at most 3 lines; a "Start here" list of at most 6 lines saying what to do first; then the sections given below. No table of contents.
5. Facts. A statement of law, tax, fee, deadline, platform limit or price must either cite a research report or carry "(unverified)". Keep "(unverified)" only where no report answers the point. Never invent a number, a law, a company or a URL. Legal and tax documents keep the sentence "This is preparation material, not legal or tax advice."
6. Where a decision is still marked Proposed, or a question is open, say so in a few words with the ID ("proposed, D-40"; "open, Q-38") and state the working default - do not present it as settled, and do not discuss it at length.
7. Anything said or sent to a customer is in natural, idiomatic Swedish with correct å, ä, ö (short sentences, calm, honest, "du" to the person, no hype, no exclamation marks in cold outreach), followed by a short English gloss in italics.
8. Money in SEK excluding moms unless stated; written offers show the amount including moms too (D-49).
9. Edit ONLY the file(s) assigned to you (Write the whole new file). Do not edit decisions.md, offer-and-pricing.md, plan.md, the research reports or any other file. NO WEB SEARCH - do not call WebSearch. Do not run git commands.
10. Return the structured result with the final word count of each file.

WHAT CHANGED TODAY THAT YOUR DRAFT DOES NOT KNOW (apply wherever your document touches it)
- Positioning: every price WSM charges is matched by a competitor (595 kr/month; 995 kr/month with no start fee and no binding; 12,900 kr one-off; an AI-built offer at 5,000 kr + 500 kr/month). "No binding", "free sketch" and "built with AI" are standard claims. WSM leads with: two named people in Tyreso, the design is already made, written terms. Never lead with price, no binding or AI. Prepared answer to "I found the same for 500 a month" is in offer-and-pricing.md.
- Why owners have no site (2019 survey): 62 % doubt it brings sales, 46 % say nobody has time, 18 % too expensive. "We do all of it" answers the second. The old "only 4 % say too expensive" is wrong.
- D-09: the first invoice is sent at design approval with 10 days to pay and the site goes LIVE WHEN IT IS PAID. No invoice before WSM has organisation number, F-skatt and moms number (late January or February 2027; a bank account takes a further 5-15 banking days).
- D-12: the buy-out price falls every month (table in offer-and-pricing.md).
- D-14: WSM pays the yearly fee for a NEW .se domain, registered in the customer's name; a customer with an existing domain keeps paying it. The Google Business Profile leads the list of what is included; correct facts are promised, never rankings; the customer owns the profile.
- D-18: founding customers get the discount for permission to show their site; a Google review is asked for afterwards and is never a condition.
- D-20: level-1 picture by company form - a company gets it in the first e-mail; a sole trader only after a yes on a call, or on paper at a visit or in a letter.
- D-23: visits are a planned route to sole traders with premises (if the founders agree, Q-10).
- D-24: no reference to an industry code; WSM lists its own promises. Calls are never recorded.
- D-25: a sole trader's yes is logged with date, time and words used, or the owner sends the first message.
- D-35: Astro 7 + TypeScript, one repository; customer sites deployed to Cloudflare Pages by uploading built files from GitHub Actions; ALL proposals in ONE project on WSM's own domain with WSM's own no-index header; one shared form handler on the paid Workers plan (5 USD/month). Limits: 100 projects per account, 500 builds/month on the free plan, 200 hostnames on the free spam check.
- D-39: trades kit first, with a ROT / RUT / none switch (covers cleaning); salon and restaurant kits as far as the lead count justifies; a plain one-page kit fourth.
- D-41: additionally - authorisations as text only after a register check, never a badge; no AI-generated people, premises, finished work or food; WSM's own no-index header; deleted after 21 days.
- D-43: a contact is a conversation or a delivered message; at most three dial attempts in a round; four contacts in 14 days; one no ends everything.
- D-44: the first 300 approaches are the experiment (alternate picture / no picture); the first 100 are read for direction only.
- D-45: invoicing program chosen after a trial; automatic reminders on; direct debit at 15-20 customers; card only on request (about 18 kr per plan A payment); no credit-check rule for now.
- D-46: insurance is disaster cover (excess about 59,000 kr per claim); get three quotes with four written questions before deciding.
- D-47: four clauses - assignment, written transfer of rights with a licence to shared building blocks, liability cap worded like insurance terms (no indirect loss, no delay damages), customer answers for permits and trade-specific legal content.
- D-48: the launch rule is rewritten - when the customer keeps their DNS, the main address is www. pointed with one record, the bare domain is redirected at the customer's DNS host, mail records and name servers are not touched; name servers move only for a new domain or with a written yes and a full copy of the records; the whole path is tested once with a real .se domain before the pilot.
- D-50: register a longer company name that contains WSM; keep WSM as the brand (a welding firm is registered as WSM AB) - see docs/company/name-check-wsm.md.
- D-51: Haninge is the second area; its list is started in January 2027.
- D-05: the Base scenario is a target, not a forecast; plan personal money on the Low scenario.
- Dates: handelsbolag filed by 11 December 2026; organisation number about 30 December; pilot of 30 phone calls by 23 December, to businesses WSM can afford to lose; full pace from Monday 11 January 2027; telephone-sales inquiry reports 15 January 2027; checkpoint Friday 9 April 2027.
`

const DOCS = [
  {
    key: 'sales',
    note: `NOTE: an earlier run of this task was interrupted after it had already written a v3 of both files (the playbook at about 4,470 words, the scripts at about 4,990 words - 490 over budget). Do not start again from nothing. Read both current files against the sources and the section list above, fix what is wrong or missing, cut scripts-sv.md to at most 4,500 words, and confirm the playbook is complete and within budget.`,
    research: `${R}/11-sweden-outreach-rules-reputation-and-payments.md (sections 1.4, 2.1, 6), ${R}/12-outbound-demo-first-model.md (sections 2 and 3), ${R}/03-what-each-trade-needs.md (the hook, objection and opening question per trade), ${R}/07-ai-builders-and-differentiation.md ("What this means for us"), ${R}/14-local-market-tyreso.md ("What this means for us")`,
    files: [
      {
        path: 'docs/sales/outbound-playbook.md', budget: 4500,
        sections: `Sections, in this order: (1) What we lead with and what we never say - six lines from "What sets WSM apart", plus the never-say list (D-18, D-24). (2) Who to contact: the scoring table from R12 section 2.1, who to skip, and the call order inside Tyreso from R14. (3) Channel by company form: one table, columns sole trader / AB or HB, rows first touch, permission and how the yes is logged, picture, live demo, follow-up, offer, contract, invoice (D-25, D-20, D-09). (4) The demo ladder: levels, minutes, when (D-20, D-41 in one line with a link to the compliance checklist). (5) The call: structure of the first 30 seconds, the one ask, an opening question per trade (R03) in a small table, Swedish with gloss - full scripts stay in scripts-sv.md. (6) Follow-up rhythm and the do-not-contact list (D-43, D-42). (7) Objections: one table of at most 14 rows - objection in Swedish, reply in Swedish, gloss - including "vi behöver ingen hemsida", "ingen tid", "för dyrt", "jag hittade samma för 500 kr i månaden", "jag gör det själv med AI", "vi har Instagram/Bokadirekt", "är det här en bluff?", "var har ni fått mitt nummer ifrån?", "vi är bundna hos en annan leverantör", "skicka information". (8) Pipeline stages and the fields to record after every call (include company form, source of each detail, the logged yes, minutes spent). (9) The week: targets (31 approaches a week at 3 %; one afternoon of visits), a timetable for two founders, the Friday review. (10) The pilot: 30 calls by 23 December - who to call, what to say about being newly started, what to learn. (11) The experiment and the numbers that decide: D-44, the triggers from R12 section 2.7 and the finance model, and the checkpoint rules (D-06, open Q-36). (12) Legal limits in eight lines with R13 citations.`,
      },
      {
        path: 'docs/sales/scripts-sv.md', budget: 4500,
        sections: `Ready-to-use Swedish texts, each with an English gloss, numbered S1, S2 ...: rules for every text (at most 10 lines); placeholders; phone opener - no website; phone opener - outdated website; opening questions per trade (R03); "is this a scam?"; "where did you get my number?"; "do you record calls?" (no); "I found the same for 500 a month"; "I will do it myself with AI"; "no time"; voicemail; text message to a sole trader AFTER a yes on the phone; first e-mail to a company address (marketing notice, sender, where the address was found, opt-out); follow-up e-mail to a company; the last message; what to say at a visit when handing over a printed proposal; the written offer e-mail (three plans excl. and incl. moms, what is included with the Google profile first, the seven terms, the falling buy-out in one line, invoice after approval and live on payment); order confirmation (the written yes; 14 days); "your invoice will come when our registration is complete" for customers who say yes before WSM can invoice (open, Q-38); handover message at launch; reminder and written warning for an unpaid invoice; cancellation confirmation. Every opener: full name, WSM and Tyresö in the first sentence, "det här är ett säljsamtal", the one ask, nothing decided on the phone. There is NO cold e-mail, SMS or DM addressed to a sole trader.`,
      },
    ],
  },
  {
    key: 'company',
    research: `${R}/10-sweden-company-tax-and-legal.md (sections 1-7 and 10-12), ${R}/06-operations-and-tools.md (banks, insurance, Företagarna, accounting programs), ${ROOT}/docs/company/name-check-wsm.md`,
    files: [
      {
        path: 'docs/company/company-setup-sweden.md', budget: 3500,
        sections: `Sections: (1) Where things stand: D-28, D-29, D-50 in five lines, and the open questions that block filing (Q-08, Q-26, Q-27, Q-28). (2) Check before filing anything: the personal-situation table from R10 section 6. (3) The options in one table: handelsbolag / aktiebolag / two sole-trader firms / invoicing company - cost, time to first invoice, liability, tax, yearly duties, what switching later involves (R10, R13 Q4-Q8). (4) What the handelsbolag means in practice: unlimited joint liability, taxed on half the profit whether taken out or not, no invoice before registration; the triggers for moving to an aktiebolag and that it is a new company, not a conversion. (5) Step by step with lead times and dates: name (link to name-check), partnership agreement, filing, F-skatt and moms, beneficial owner, bank account (R06: time and possible start fee; ask two banks), accounting program (trial first, D-45), insurance quotes (D-46), Företagarna, the AI-tool and hosting terms to read (D-34, D-35). Mark what can be done before the organisation number exists and what must wait. (6) The first invoice: required fields (R10 section 8), and the emergency bridge through an invoicing company. (7) First-year calendar: moms returns, preliminary tax and the profit estimate (Q-44), year-end accounts, each partner's tax form - mark (unverified) where not in R10. (8) Money: link to the start budget in plan.md and give only the company-specific lines with R10 section 11 and R06 figures; what 15,000 and 35,000 kr a month in profit mean per founder before tax, the method for after tax, (unverified) where it is. (9) Free help: NyföretagarCentrum / Start-Up Stockholm, Företagarna's phone line, verksamt.se.`,
      },
      {
        path: 'docs/company/founder-agreement-outline.md', budget: 2500,
        sections: `One table as the core: clause / what it settles / starting position for WSM / the question to answer together. Clauses: parties and purpose; 50/50 ownership and what each puts in (D-30, D-33); roles and time (D-31, D-32); decisions and how a 50/50 deadlock is broken; spending rule (D-33); taking money out, and how the tax each partner owes on undistributed profit is covered (R13 Q7); bookkeeping and access to every account; ownership of code, customer contracts and the lead list; the 9 April 2027 checkpoint - who decides to continue, change or stop (D-06, Q-20, Q-36); one founder needs to take a job (Q-23); leaving, illness, death - buy-out and a simple valuation rule; no competing, no taking customers; the move to an aktiebolag and its triggers (D-29); the registered name (D-50); disputes. Then: the three ways to get it written and what they cost (R10 section 7: Almi's free guide, an online document, a lawyer; Företagarna's phone line per R06), and "ten questions to answer together before signing".`,
      },
    ],
  },
  {
    key: 'terms-compliance',
    note: `NOTE: an earlier run of this task was interrupted after it had already written a v3 of customer-terms-outline.md (about 3,970 words) but before it touched compliance-checklist.md (still the old 14,000-word draft). Check the terms outline against the sources and the section list above and fix only what is wrong or missing; then do the full rewrite of the compliance checklist.`,
    research: `${R}/10-sweden-company-tax-and-legal.md (sections 8 and 9), ${R}/11-sweden-outreach-rules-reputation-and-payments.md (sections 2 and 5.3), ${R}/12-outbound-demo-first-model.md (section 2.2), ${R}/03-what-each-trade-needs.md (trade-specific legal content), ${R}/07-ai-builders-and-differentiation.md (AI images), ${R}/04-tech-stack-and-delivery.md (analytics and cookies; no-index), ${R}/06-operations-and-tools.md (signing, templates, insurance wording)`,
    files: [
      {
        path: 'docs/company/customer-terms-outline.md', budget: 4000,
        sections: `An outline for a lawyer or Företagarna's legal phone line to check - not final legal text. (1) The clause table: clause / what it says in plain language / decision ID / open legal question. Clauses: parties; what is delivered and what is extra (D-14, D-15); prices, moms, invoicing, paid before launch (D-07, D-09, D-49); no binding and how to cancel (D-08); the 14-day right - when the clock starts and what is returned (D-40, Q-25); late payment ladder with the statutory tools and suspension steps (D-10, R13 Q10); ownership and licence (D-11); falling buy-out and free handover after 24 months, and what the monthly fee is afterwards (D-12); change allowance and what counts as new work (D-13); the customer's responsibilities, including permits and trade-specific legal content (D-47); domain and Google profile - the customer is holder and owner, WSM is manager, handover on exit (D-11, D-14, Q-47); WSM's responsibilities (best-effort hosting, backups, answer within 2 working days); third-party services; personal data and the data-processing agreement (R10 section 9); liability cap worded like insurance terms (D-47); assignment to a successor company (D-47); price changes with notice; WSM ending the agreement; governing law. (2) In Swedish with gloss: the SEVEN plain-language terms exactly as in offer-and-pricing.md; one paragraph "what happens when you cancel"; the order-confirmation wording that makes the written yes the agreement (D-24, D-40). (3) Invoice fields required by law (R10 section 8). (4) How agreements are signed: e-mailed yes for plans A and B, one signed document for plan C and buy-outs (R06). (5) Questions for the lawyer, at most 12.`,
      },
      {
        path: 'docs/company/compliance-checklist.md', budget: 3000,
        sections: `Two checklists as tables with columns: item / what to do / why (citation) / done. Part A - every customer site before launch: identity details in the footer (R13 Q11); no non-essential cookies, embeds load on click (R13 Q12); analytics only on request and named in the privacy text (R04; unsettled - say so); contact form and privacy notice, data-processing agreement signed (R10 section 9); what the trade must show - one row per trade from R03 (trades: F-skatt, insurer, authorisations as text after a register check; restaurants: allergen line; dental: price list; clinics: care-provider register; driving schools: permit) with the customer answerable (D-47); accessibility basics as a quality point, never a legal threat (R13 Q13); images - the customer's own or licensed, no AI-generated people, premises, finished work or food (D-41, R07); fonts and icons licensed; domain holder is the customer (R13 Q14); launch rule followed and e-mail tested (D-48). Part B - WSM's own operations: channel by company form (R13 Q1-Q2); what every marketing e-mail contains; the logged yes; do-not-contact list; one-page legitimate-interest assessment covering the list and the proposal pages; telling people where their details came from; retention periods (open, Q-48); the lead list outside git with a recorded source per detail (D-26, D-42); no call recording; what an unsolicited proposal may contain (D-41) as a short may / may not table; WSM's own site duties (identity details, privacy text, published terms); honest marketing (no ranking promises, concepts labelled, no invented customers or reviews, review never a condition of a discount - D-18).`,
      },
    ],
  },
  {
    key: 'tech',
    research: `${R}/04-tech-stack-and-delivery.md (all of it), ${R}/12-outbound-demo-first-model.md (sections 2.3, 2.4, 2.6 and 4), ${R}/03-what-each-trade-needs.md (the starter-kit specifications and prospect-file fields), ${R}/07-ai-builders-and-differentiation.md (section 4 on Google and AI assistants; "What this means for us")`,
    files: [
      {
        path: 'docs/tech/architecture.md', budget: 4500,
        sections: `For the developer-founder and for Claude Code sessions. (1) Goals in numbers: picture in 10 minutes, live proposal in 45, written yes to ready in 5 working days, a change in minutes, about 20-30 kr a month per live site. (2) The stack and why (D-35), in one table: layer / choice / reason / limit to watch. (3) Repository layout as a tree with one line per folder; an example site config (TypeScript) with the prospect-file fields from R03, marking which come from public facts and which need the owner. (4) Starter kits: build order (D-39), shared sections, the ROT / RUT / none switch with percentages in one shared file, the identity footer, the facts block identical to the Google profile, structured business data, three to five answered customer questions (R07). (5) Proposals: one project on WSM's domain, random paths, WSM's own no-index header and meta tag, banner text in Swedish, forms and booking buttons off, the "proposal has expired" page after 21 days, opens counted from server logs without cookies, the page "Har du fått ett förslag från oss?" (D-41). (6) Going live: the D-48 path as a numbered checklist, the test to run before the pilot, what to do when the customer's DNS host cannot redirect the bare domain (open - say so), new domains registered in the customer's name (registrar options from R04 section 6). (7) Forms, spam check, e-mail sending, analytics, cookies - choices and limits from R04. (8) Booking, ordering, shops: link by default, embed on request and loaded on click (D-37, D-17). (9) Deploying: GitHub Actions builds and uploads; one pinned Astro version; quality gates (performance and accessibility budgets, link check, the compliance checklist). (10) Change requests: message -> branch -> preview link -> founder check -> deploy; minutes logged per site. (11) Limits and when they bite: a table from R04 (100 projects, 500 builds, 200 spam-check hostnames, Actions minutes, uptime monitor) with the site count and the fix. (12) Security and data: nothing private in git, two-factor everywhere, both founders on every account, the terms to read (D-34, D-35). (13) Cost per site at 10, 50 and 200 sites from R04 section 11. (14) Milestones M0-M4 with the dates in plan.md. (15) Open technical questions, at most 8.`,
      },
      {
        path: 'docs/tech/showcase-site-spec.md', budget: 3500,
        sections: `WSM's own website. In an outbound model it is where an owner checks WSM after a call - not a shop. (1) The three questions it answers in ten seconds: are these real people here in Tyresö, what does it cost, what am I tied to. What it must match word for word: the phone script. (2) Page list as a table: Swedish name, URL, English mirror, purpose in one line - Hem, Exempel, one page per starter kit (R03, D-19), Priser, Så funkar det, Om oss, Vanliga frågor, "Har du fått ett förslag från oss?", Kontakt, Villkor, Integritetspolicy. (3) For each page: headline and sub-line in Swedish with gloss, the blocks on it, the call to action. Lead with who WSM is and that the design is made first; never with price, no binding or AI. The Google Business Profile appears as the first thing included. Prices excl. and incl. moms; the SEVEN terms word for word. (4) Trust elements: founders' real names, photos, direct numbers, Tyresö, the registered company name and organisation number when they exist (D-50), what to show before they exist. (5) The FAQ: the questions an owner afraid of a scam asks, each with a two-line Swedish answer and gloss - who are you, is this a binding call, what does it cost in total, what am I tied to, who owns the domain and the site, what happens if I stop paying, where did you get my details, do you record calls, do you use AI (an honest answer), can I get my proposal deleted. (6) Examples before there are customers: concept sites for invented businesses, labelled "Konceptdesign", no invented customers or reviews; after: founding customers with permission (D-18). (7) What must not be on the site. (8) Technical requirements: static, fast, accessible, no non-essential cookies, identity details in the footer, Swedish first with /en/. (9) Scope by date: one page live by 22 December 2026 (list exactly what is on it), full version by 11 January 2027, later pages per trade and area only where there is something real to show. (10) Acceptance checklist.`,
      },
    ],
  },
  {
    key: 'operations',
    research: `${R}/12-outbound-demo-first-model.md (sections 2.5 to 2.7), ${R}/06-operations-and-tools.md (all of it), ${R}/04-tech-stack-and-delivery.md (sections on domains, DNS and launch), ${R}/03-what-each-trade-needs.md (intake checklist per trade), ${R}/11-sweden-outreach-rules-reputation-and-payments.md (section 5.3)`,
    files: [
      {
        path: 'docs/operations/delivery-sop.md', budget: 5000,
        sections: `From a written yes to a live site, to changes, to the end. (1) The flow in one table: stage / owner (Sales lead or Tech lead, D-32) / target time / done when. Stages: written offer; written yes and order confirmation; intake; build; one review round; first invoice at approval; ready and waiting for payment; payment; launch; Google profile; handover; care; monthly invoice; late payment; cancellation or buy-out. (2) Targets: yes to ready in 5 working days; live when paid (D-09); a change answered within 2 working days; at most 3 builds at once. (3) Before WSM can invoice (open, Q-38): what to do with a customer who says yes in January. (4) Intake: the questionnaire in Swedish with gloss, at most 14 questions, including existing domain and who controls it, existing e-mail addresses, booking system, who has the Google profile login, and the trade checklist from R03; how WSM writes the text from a 10-minute call. (5) Build: start from a kit; definition of done as a checklist, linking to the compliance checklist. (6) Launch: the D-48 path as a numbered checklist - record current DNS, www record, bare-domain redirect, https on both, test e-mail before and after, never touch mail records; new domain registered in the customer's name; who pays (D-14). (7) Google Business Profile: the steps as far as known, with the customer as owner and WSM as manager - mark the verification process and its lead time (unverified, not researched) and do not promise a date to the customer. (8) Handover: the message (Swedish, gloss), how to ask for changes (one e-mail address, one number), what is included (D-13). (9) Changes: the routine step by step, logging minutes, what happens past 60 minutes, recurring work to steer away from (weekly lunch menus - R03). (10) Money: which invoice goes when; the accounting program chosen by trial (D-45); automatic reminders; the late-payment timeline as dated steps with what may be charged (R13 Q10) and the two Swedish texts - reminder and written warning - in short form. (11) Cancellation, the 14-day right (D-40) and buy-out (D-12): what is said, what is handed over and within how many days, what is deleted. (12) Tools for month 1 and at 20 customers: two small tables with monthly cost from R06 and R04, against the 3,000 kr a month in the finance model. (13) The Friday review: the numbers and the one decision.`,
      },
    ],
  },
  {
    key: 'risks',
    research: `the "Key takeaways" and "What this means for us" sections of every report in ${R}/ numbered 03, 04, 06, 07, 10, 11, 12 and 14, and the Verification logs of 08 and 09`,
    files: [
      {
        path: 'docs/risks.md', budget: 3500,
        sections: `Be blunt; the founders asked to be challenged. (1) The five risks most likely to end this in six months, three lines each plus what to do in the next 30 days: nobody knows whether owners buy this way (the close rate is a guess; the one Swedish account ended at two customers); two founders with no sales experience and no named owner of the outreach number; nothing WSM charges or promises is unique except the ready design and two local people; money and time - no invoice before February, a budget of 5,000-25,000 kr against 8,000-26,000 kr of start costs, the Base scenario is a target; the home market is small (about 630 prospects, perhaps 200). (2) The register: one table, at most 26 rows, one line per cell - ID, risk, likelihood, impact, early sign, what limits it (decision ID), owner. Cover: the phone-sales reputation; a close rate under 2 %; plan B customers leaving after three months; cancellations above the model; personal liability in the handelsbolag and an insurance excess of about 59,000 kr; founder disagreement at the checkpoint; AI-built rivals at the same price and owners who say they will do it themselves; scope creep from "every kind of business" and webshops; owners slow with content and approval; breaking a customer's e-mail at launch, and the bare-domain problem; e-mailing a sole trader without consent, and a yes that cannot be evidenced; the scraped list's sources cannot be documented; photos, logos or AI images in a proposal; restaurants failing; late payers; launch slipping because the invoice is unpaid; a new phone number labelled as a seller by caller-ID apps (unverified); the name WSM refused at registration; the hundred-project limit and other platform limits; the AI tool's terms or price changing; decisions resting on reports that are not fact-checked (R03, R04, R06, R07); a change in telephone-sales law after 15 January 2027; the Google profile taking weeks to verify (unverified); burnout with no income. (3) What we are betting on: a table of the ten assumptions in the finance model and plan (close rate 3 %, 40 minutes per approach, 10 hours per delivery, 20 minutes of support per site, 4 % cancellations, plan mix 60/25/15, 3,000 kr a month fixed, five customers by 9 April, owners accept about 12,000 kr in year 1, Tyresö holds 630 prospects) - what the research says about each, when WSM's own number replaces it, and what result changes the plan. (4) The checkpoint: D-06, the three outcomes from plan.md, what is still undefined (Q-36), and the prepared fallback product.`,
      },
    ],
  },
]

const REWRITE_SCHEMA = {
  type: 'object',
  properties: {
    files: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          path: { type: 'string' },
          words: { type: 'integer' },
          within_budget: { type: 'boolean' },
        },
        required: ['path', 'words', 'within_budget'],
      },
    },
    cut: { type: 'string', description: 'What was removed and where that content now lives, max 120 words' },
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
    conflicts_found: { type: 'array', items: { type: 'string' }, description: 'Places where decisions.md, offer-and-pricing.md, plan.md or the research disagree with each other' },
  },
  required: ['files', 'cut', 'still_unverified', 'conflicts_found'],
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

phase('Rewrite')
const rewritten = (await parallel(DOCS.map(d => () =>
  agent(`${COMMON}
YOUR DOCUMENT(S) AND WORD BUDGETS
${d.files.map(f => `- ${ROOT}/${f.path} - at most ${f.budget} words\n  ${f.sections}`).join('\n\n')}

RESEARCH FOR YOU: ${d.research}${d.note ? '\n\n' + d.note : ''}`, { label: `rewrite:${d.key}`, phase: 'Rewrite', schema: REWRITE_SCHEMA })
    .then(x => x ? { ...x, key: d.key } : null)
))).filter(Boolean)
log(`Rewritten: ${rewritten.length}/${DOCS.length} document sets`)
const notDone = DOCS.filter(d => !rewritten.find(x => x.key === d.key)).map(d => d.key)
if (notDone.length) log(`NOT rewritten (agent failed): ${notDone.join(', ')}`)
const over = rewritten.flatMap(x => x.files).filter(f => !f.within_budget)
if (over.length) log(`OVER BUDGET: ${over.map(f => `${f.path} (${f.words})`).join(', ')}`)

const stillOpen = rewritten.flatMap(x => (x.still_unverified || []).map(c => ({ ...c, from: x.key })))
const conflicts = rewritten.flatMap(x => (x.conflicts_found || []).map(c => `${x.key}: ${c}`))

phase('Review')
const REVIEW_COMMON = `
You are reviewing the documentation set of WSM, a two-founder start-up in Tyreso (Sweden) selling done-for-you websites to local small businesses by outbound sales. Use Glob to list every Markdown file under ${ROOT} (README.md, CLAUDE.md, plan.md, progress.md and everything under docs/). The research reports under docs/research/ whose names start with a number (01-04, 06-14) are source material: read them when you need to check a figure, but do NOT edit them. ${ROOT}/docs/decisions.md is the source of truth (51 decisions, D-01 to D-51; read its change log), with ${ROOT}/docs/business/offer-and-pricing.md for prices, the SEVEN plain-language terms and the falling buy-out table, ${ROOT}/plan.md for dates, and ${ROOT}/docs/founder-interview.md for what the founders actually said. ${R}/13-sweden-verified-facts.md holds fifteen checked legal and tax facts; ${R}/summary.md summarises all research. NO WEB SEARCH - do not call WebSearch. Do not run git commands.
`

const reviews = (await parallel([
  () => agent(`${REVIEW_COMMON}
ROLE: consistency auditor. Read decisions.md, offer-and-pricing.md, founder-interview.md, plan.md, summary.md and R13 first, then every other document in full (including README.md, CLAUDE.md, progress.md, docs/glossary.md, docs/open-questions.md, docs/research/README.md, docs/business/finance-model.md, docs/company/name-check-wsm.md).
Find and FIX IN PLACE (Edit tool) every place where a document contradicts the source of truth or another document: prices excl. and incl. moms; the three plans; year-1 and year-2 totals; the falling buy-out (12,900 kr minus the start fee, minus 300 kr a month on plan A or 500 kr on plan B, free after 24 months); no binding; the 14-day right; the number of plain-language terms (seven); "live when the first invoice is paid" (D-09); who pays the domain (D-14); the non-payment steps; the change allowance; follow-up rhythm (D-43); proposals deleted after 21 days; the experiment over 300 approaches (D-44); the launch rule around www (D-48); the stack (D-35); kit order (D-39); dates (filed by 11 December 2026; organisation number around the turn of the year - about 30 December if filed on 10 December, the first week of January if filed a day later; pilot of 30 phone calls by 23 December; full pace 11 January 2027; inquiry 15 January 2027; checkpoint 9 April 2027; first invoice late January or February 2027); D-47 has FOUR clauses; the insurance excess is one price base amount (57,300 kr in 2024, current amount unverified), not a firm 59,000 kr; accounting programs cost about 350-400 kr a month; the checkpoint counts customers signed (a written yes plus an invoice sent as soon as WSM can invoice - a working default, Q-36), with 1.5 % as the close-rate line; the nearest NyforetagarCentrum offices are Nynashamn-Haninge and Botkyrka-Huddinge; insurance is decided on three quotes, not simply bought; any leftover claim that WSM's prices sit in an empty or uncontested band, that only 4 % find a site too expensive, that a business buyer has a right of withdrawal, that WSM follows an industry code, or that a review is a condition of a discount; decision IDs that point to the wrong decision; question IDs (Q-01 to Q-50) that point to the wrong question; counts (51 decisions; 13 research reports, R08-R14 fact-checked); finance figures that differ from docs/business/finance-model.md; broken relative links (check that each linked file and each anchor exists); arithmetic (re-do every sum you see). Also report every document over its word budget (playbook 4,500; scripts 4,500; company set-up 3,500; partnership outline 2,500; terms outline 4,000; compliance 3,000; architecture 4,500; site spec 3,500; delivery procedure 5,000; risks 3,500) - do not cut it yourself.
Do not change decisions.md, offer-and-pricing.md or founder-interview.md unless they contradict EACH OTHER - then do not edit, report it as high severity. Do not rewrite style. The rewrite editors reported these conflicts - check each:
${JSON.stringify(conflicts).slice(0, 12000)}
Report every finding with whether you fixed it.`,
    { label: 'review:consistency', phase: 'Review', schema: REVIEW_SCHEMA }),
  () => agent(`${REVIEW_COMMON}
ROLE: native Swedish editor with a background in B2B sales to small businesses. Review EVERY piece of Swedish text in the documentation set (mainly docs/sales/scripts-sv.md, and the Swedish lines in the playbook, the customer terms outline, the delivery procedure, the showcase site spec, the compliance checklist and offer-and-pricing.md). FIX IN PLACE with the Edit tool:
- unidiomatic, stiff or machine-translated Swedish; wrong word choice; anglicisms; wrong or missing å/ä/ö; inconsistent du/ni; sentences too long to say on a phone call;
- tone: a Swedish small-business owner should hear a calm, honest local person - no hype, no pressure, no "fantastiskt erbjudande", no exclamation marks in cold outreach;
- WSM's own rules: full name, WSM and Tyresö in the first sentence and "det här är ett säljsamtal" said plainly (D-24); never "referenskund", "utvald", "gratis" or "kampanjen slutar" in cold outreach (D-18); never ask for a decision on the phone, always offer to send it in writing; no cold e-mail, SMS or DM text addressed to a sole trader - only versions for after a yes (D-25); every cold e-mail to a company says it is advertising, who sends it, where the address was found and how to opt out; calls are not recorded; prices always "exkl. moms" with the amount "inkl. moms" beside it in written offers (D-49); no promises about Google rankings; nothing that tells an owner the law forces them to buy a site; a review is never a condition of a discount; nothing that leads with price, "ingen bindningstid" or AI as the reason to choose WSM;
- prices and terms in Swedish text must match offer-and-pricing.md exactly (4 900 kr + 595 kr/mån; 995 kr/mån; 12 900 kr; ingen bindningstid; 14 dagar att ångra sig; seven points; sidan publiceras när första fakturan är betald).
In offer-and-pricing.md and decisions.md you may correct Swedish wording only, never the meaning. Keep each English gloss in sync with the Swedish you change. Report each finding with whether you fixed it.`,
    { label: 'review:swedish', phase: 'Review', schema: REVIEW_SCHEMA }),
])).filter(Boolean)

const reviews2 = (await parallel([
  () => agent(`${REVIEW_COMMON}
ROLE: unverified-claims auditor. The thirteen research reports (R01-R04, R06-R14) are the only sources; R08-R14 are fact-checked, R03, R04, R06 and R07 are not (cite them, but a legal or price fact that rests only on one of those four should say "(R04, not fact-checked)" on first use in each document).
1. Read every document (not the numbered research reports). For each factual statement of law, tax, fee, deadline, platform limit, tool price or statistic that no report supports and that is NOT marked, add "(unverified)" inline with the Edit tool. Where a statement is marked "(unverified)" but a report clearly answers it, replace the mark with the citation and correct the statement if it differs. Do not mark the founders' own decisions, WSM's own prices, or the finance model's stated assumptions. Spot-check 25 citations across the documents against the reports and fix or flag any that misstate the report.
2. Write ${R}/verification-backlog.md: an H1 title; the line "_Updated 9 December 2026 after research runs 1 and 2. Nothing on this list has been checked against a source._"; three lines of explanation; then one table per priority (High = a wrong answer could cause legal trouble or a wrong company, price or technical decision in the first month; Medium; Low) with columns: ID (V-001 ...), the open point, where it appears, why it matters, who can answer it (research / a supplier by phone / a lawyer / only WSM's own first approaches), status (Open). Merge duplicates. Include: every statement still marked "(unverified)" in the documents; R13's "Still unchecked" list; the decision-relevant items in the "Not researched" lists of R03, R04, R06, R07, R10, R11, R12 and R14; the gaps named at the end of ${R}/summary.md; and the items the editors reported, listed below. Keep the file under 2,500 words.
3. Add a section "Answered so far": a table of the questions that were open and are now answered, each with a one-line answer and its citation (R13 Q1 to Q15, plus the main corrections the fact-checks made - see ${R}/README.md "What the fact-checks changed").
4. End with "Research still to run": the fact-check of R03, R04, R06 and R07 (and R01, R02); lawful sources of phone numbers for sole traders and whether the scraped list may be kept; the bare-domain launch path; the Google Business Profile process and lead time; reviews and discounts; typical liability caps; what the telephone-sales inquiry proposed (after 15 January 2027).
Items reported by the editors (JSON):
${JSON.stringify(stillOpen).slice(0, 50000)}
Report findings (summarise per document).`,
    { label: 'review:unverified-claims', phase: 'Review', schema: REVIEW_SCHEMA }),
  () => agent(`${REVIEW_COMMON}
ROLE: red team. You are an experienced owner of a small Swedish web agency who has sold websites to local businesses for ten years, sitting next to a sceptical investor. Read the whole documentation set. Do NOT edit any file. Report, bluntly and specifically:
- what two founders with no sales experience would still get wrong or not know how to do on their first day of calls, after reading these documents;
- where the plan is unrealistic (minutes per approach, close rate, five working days to ready, two founders doing everything, the money, the dates around Christmas, selling before the company can invoice);
- contradictions and gaps between documents; steps missing between "owner says yes" and "money in the bank";
- anything in the playbook or scripts that would make a Swedish small-business owner distrust WSM, or that breaks WSM's own rules (D-18, D-24, D-25, D-41, D-42);
- advice that still rests on (unverified) or not-fact-checked statements and should be softened or blocked until checked;
- sections that are still too long, too abstract or duplicated - name them;
- the 10 changes that would most improve the documents, in priority order.
Each finding: file, severity, issue, detail with a concrete suggested fix. fix_applied is always false.`,
    { label: 'review:red-team', phase: 'Review', schema: REVIEW_SCHEMA }),
])).filter(Boolean)

return {
  rewritten: rewritten.map(x => ({ key: x.key, files: x.files, cut: x.cut, conflicts_found: x.conflicts_found, still_unverified_count: (x.still_unverified || []).length })),
  notDone,
  over,
  reviews: [...reviews, ...reviews2],
}
