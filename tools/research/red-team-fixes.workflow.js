export const meta = {
  name: 'wsm-red-team-fixes',
  description: 'Apply the 10 December red-team rulings to the WSM working documents and the finance model, re-check four legal facts, then verify Swedish and that every finding is closed',
  phases: [
    { title: 'Edit', detail: '7 editors apply the rulings to their files; 1 sceptic re-checks R13 Q16-Q19 (hard cap 20 searches)' },
    { title: 'Verify', detail: 'Swedish language review, then a closure and consistency audit of all 38 findings' },
  ],
}

const ROOT = '/home/user/Showcasewebsite2.0'
const SP = '/tmp/claude-0/s/833295127755/scratchpad'
const FINDINGS = `${ROOT}/tools/research/red-team-2026-12-10-findings.md`

const COMMON = `
You are editing working documents for WSM: two founders in Tyreso, Sweden, with no sales experience, who start phoning local small businesses next week to sell done-for-you websites. One founder is a developer. The documents are the manual they work from.

WHAT HAPPENED
A red-team review on 10 December 2026 found 38 gaps in the documents. The main session ruled on each one and has ALREADY updated the core documents: docs/decisions.md (see the last row of its change log), plan.md, docs/business/offer-and-pricing.md, docs/open-questions.md and docs/glossary.md. Your job is to bring your assigned file(s) in line with those rulings. This is a targeted edit, not a rewrite: change what the rulings require, leave the rest alone.

READ FIRST
1. ${FINDINGS} - the 38 findings (RT-01 ... RT-38). Read the ones assigned to you in full, including the RULING, which wins over the reviewer's suggested fix. Skim the others so you know what colleagues are changing.
2. ${ROOT}/docs/decisions.md - the source of truth. The rows revised today: D-06, D-09, D-11, D-12, D-14, D-18, D-20, D-21, D-24, D-25, D-29, D-32, D-35, D-40, D-41, D-43, D-44, D-47, D-48, D-51.
3. ${ROOT}/plan.md (Phase 0 is now three blocks; dated tasks live ONLY there) and ${ROOT}/docs/business/offer-and-pricing.md (prices, the seven terms, the founding-customer price, the canonical phone wording of the price).
4. Your assigned file(s), in full. Other files only where your brief names them. Do not read the numbered research reports unless you need to check a citation.

RULES
- Edit ONLY your assigned file(s), with the Edit tool (targeted replacements). Do not edit decisions.md, plan.md, offer-and-pricing.md, open-questions.md, glossary.md, progress.md, CLAUDE.md, README.md or the research reports. If one of them is wrong, say so in conflicts_found.
- Word budget per file is a HARD MAXIMUM. Check with wc -w when done; if over, cut duplicates and explanation first (RT-33 tells you what lives where). Never cut a checklist row, a Swedish script or a safety step to make room.
- One home per text (RT-33): docs/sales/scripts-sv.md = every Swedish text said or sent to a customer; offer-and-pricing.md = prices, the seven terms in English, the buy-out table; plan.md = the checkpoint table, every dated task, the start budget; docs/operations/delivery-sop.md = the launch checklist; decisions.md = the rules. Elsewhere: a one-line relative Markdown link, not a copy.
- No dated to-dos outside plan.md (RT-35). A "Start here" list says what to do first, without dates, and links to plan.md.
- Facts: a statement of law, tax, fee, deadline, platform limit or price cites a research report (R13 Q16 ...) or carries "(unverified)". Never invent a number, a law, a company, a register, a URL or a statistic. A reviewer's own estimate is written as "(reviewer's estimate, unverified)".
- Proposed decisions and open questions are named as such in a few words with the ID ("proposed, D-40"; "open, Q-52").
- Anything said or sent to a customer is natural, idiomatic Swedish with correct a-ring, a-umlaut and o-umlaut characters (å, ä, ö), short calm sentences, "du" to the person and "ni/er" about the business, no hype, no exclamation marks in cold outreach; followed by a short English gloss in italics. Never: "referenskund", "utvald", "gratis", "kampanj", a promise about Google rankings, or a claim that a law requires a website.
- Money in SEK excluding moms unless stated; "kr". Dates as "9 December 2026". Plans are always "A. Start + månad", "B. Bara månad", "C. Engångspris". No emojis.
- Status line of each file becomes: "_Status: v4, 10 December 2026, after research runs 1 and 2 and the red-team review. Items marked (unverified) are on the [verification backlog](RELATIVE-PATH/research/verification-backlog.md)._" (keep the existing relative link if there is one).
- NO WEB SEARCH. No git commands.
- Return the structured result: the final word count of each file, which RT findings you closed and how (one line each), which you could not close and why, and any conflict you found between the core documents.
`

const EDIT_SCHEMA = {
  type: 'object',
  properties: {
    files: { type: 'array', items: { type: 'object', properties: { path: { type: 'string' }, words: { type: 'number' }, within_budget: { type: 'boolean' } }, required: ['path', 'words', 'within_budget'] } },
    closed: { type: 'array', items: { type: 'object', properties: { finding: { type: 'string' }, how: { type: 'string' } }, required: ['finding', 'how'] } },
    not_closed: { type: 'array', items: { type: 'object', properties: { finding: { type: 'string' }, why: { type: 'string' } }, required: ['finding', 'why'] } },
    conflicts_found: { type: 'array', items: { type: 'string' } },
  },
  required: ['files', 'closed', 'not_closed', 'conflicts_found'],
}

const REVIEW_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    findings: { type: 'array', items: { type: 'object', properties: { file: { type: 'string' }, severity: { type: 'string', enum: ['high', 'medium', 'low'] }, issue: { type: 'string' }, fix_applied: { type: 'boolean' }, detail: { type: 'string' } }, required: ['file', 'severity', 'issue', 'fix_applied', 'detail'] } },
    closure: { type: 'array', items: { type: 'object', properties: { finding: { type: 'string' }, status: { type: 'string', enum: ['closed', 'deferred', 'open'] }, where: { type: 'string' } }, required: ['finding', 'status', 'where'] } },
  },
  required: ['summary', 'findings'],
}

const SCRIPTS = `
YOUR FILE: ${ROOT}/docs/sales/scripts-sv.md - at most 5,500 words (raised from 4,500 on purpose: the scripts are what the founders use most).
YOUR FINDINGS: RT-01, RT-02, RT-03, RT-08, RT-09, RT-14, RT-15, RT-16, RT-17, RT-19, RT-20, RT-21, RT-29, RT-30, RT-31, RT-36, RT-38.

WHAT TO DO
- S1 (RT-09): replace the substitution table with THREE complete call cards a nervous first-time caller can read straight off: (1) company, picture offered; (2) company, level 0 - link to prices and terms only; (3) sole trader. Each card: the first two sentences D-24 requires (full name, WSM, Tyresö, "det här är ett säljsamtal"), one sentence, the ask. At most about 45 words before the owner can speak. No invitation to end the call, no "listan". "Du bestämmer ingenting i telefon, allt kommer skriftligt" moves to after the yes. Where true, add the alternative ask to come by and show it. Add the pilot lines (RT-29): the web address is said in every call; "Vi är nya, så det finns inte mycket att hitta om oss än. Därför betalar du ingenting förrän du har sett och godkänt sidan."; and a true status line for before and after the company filing ("bolaget registreras just nu" only once the application is filed).
- The same-day check of the observation ("ni har ingen egen hemsida") is required before every call card, as S2 requires for its own observation.
- Sole traders (RT-15, D-25): the default is that the owner sends the first message (for example a text to WSM's number); the ask covers what is actually sent ("Får jag sms:a bilden och höra av mig om den?"); every follow-up to a sole trader is by phone unless the owner has replied in writing. By SMS: the picture and what to search for; a link only on request (RT-36). Never mention that a link was opened.
- S3 objections (RT-08, RT-30, RT-31): add scripted replies for: references ("Har ni några referenser?"), F-skatt, "what happens to my site if you close down" (D-11: the customer gets the site and the files at no cost), "call me later" (a call-back with two concrete times, logged as a call-back, not a no), "I must talk to my partner", "a friend does that kind of thing". Replace the per-trade opening questions in S3a with ONE neutral question ("Hur hittar nya kunder er i dag?") and one scripted bridge back to the picture.
- Price wording (RT-20): use the canonical sentence in offer-and-pricing.md everywhere; remove every "ungefär en tusenlapp".
- Pilot (RT-01): in "Start here" and wherever the pilot is described: no S11, S12, S13 or invoice text in the pilot. Add a short holding message for an owner who wants to buy during the pilot (thanks, link to prices and terms, the written offer comes when the company is registered in January, a booked meeting in the week of 11 January).
- S11 written offer (RT-02, RT-16, RT-17, RT-19): add under how to say yes: "Våra fullständiga villkor och personuppgiftsbiträdesavtalet är bifogade och är en del av erbjudandet." Add a note above S11: it may not be sent until the organisation number exists and an adviser has read the Swedish terms (D-47). The founding-customer price is a plain line in ordinary type with nothing asked in return (plan A half start fee; plan C 2,450 kr less; nothing on plan B); no "I gengäld", no block capitals. Offer valid 30 days. The agreed next call is written in ("Jag ringer [dag] kl. [tid]."). Term 2: on plan A the first invoice carries the start fee and the first month. Term 5: the D-12 formula as in offer-and-pricing.md plus "Om WSM upphör med tjänsten får ni sidan och filerna utan kostnad." Term 7: the 14 days run from the day the site goes live on the customer's domain. The seven Swedish terms must say exactly what the seven English terms in offer-and-pricing.md say.
- 14 days from launch (RT-17): S3b, S12, S14, S15 and every other text that mentions the 14 days.
- Handover S14 (RT-16): remove the review request from it. Ask permission to show the site as an example on its own line, with no price attached, of every customer. Add a NEW short message: the review request, sent three to four weeks after launch to every customer, with no "är ni nöjda" condition.
- Add a NEW script (RT-21): a one-page letter to a sole trader with the printed picture enclosed, followed by a call two days later. It must carry: who WSM is, that it is marketing, where the address was found, how to say no.
- S7 (RT-38): opens with the name, WSM and what the earlier contact was about.
- Number new scripts after the existing ones (do not renumber existing scripts; other documents cite them). List every script number and title in a short index at the top so other documents can link by number.
- Do not draft the customer terms or the data-processing appendix themselves.
`

const PLAYBOOK = `
YOUR FILES: ${ROOT}/docs/sales/outbound-playbook.md - at most 4,500 words; and CREATE ${ROOT}/tools/pipeline-template.csv (one header row only, comma-separated, no data rows: the columns of the pipeline sheet including company form, where and when it was checked, source of the phone number, lead score, experiment arm, date of each call attempt, outcome code, next action and date, the owner's own words, do-not-contact flag).
YOUR FINDINGS: RT-01, RT-03, RT-08, RT-10, RT-11, RT-13, RT-14, RT-15, RT-20, RT-21, RT-27, RT-28, RT-29, RT-30, RT-33, RT-35, RT-37.
READ ALSO: ${ROOT}/docs/sales/scripts-sv.md, which a colleague finished just before you started. It is the only home of Swedish texts: link to its script numbers, do not copy its texts. ${ROOT}/docs/glossary.md for the definitions of approach, call attempt, level 0, paying customer.

WHAT TO DO
- Pilot (RT-01, RT-13, RT-27): 15-18 December; 30 reached owners, about 90 call attempts; companies only (AB, HB), each number re-read on the business's own page the day before and that recorded as the source; conditions before the first call = the minimal one-page site, 60 tagged leads, the call cards rehearsed; no offer, order or invoice; an owner who wants to buy gets the holding message and a meeting in the week of 11 January. No outreach contact 23 December - 8 January.
- "No tag, no contact" (RT-27): a three-line how-to for checking company form and that the firm is active, with the date noted. Name a register or service only if R09, R11 or D-42 names it (D-42: the free Bolagsverket and SCB company data); no URLs you cannot find in a report; "not found = do not call".
- Funnel (RT-10): one table from call attempts to paid invoice with planning ranges, each marked as a guess and sourced to R12 section 3 where a figure exists (per 100 approaches: 15 replies, 8 conversations, 3 orders); where no figure exists write "no figure - fill in from the pilot". Outcome codes (no answer, voicemail, staff answered, call back at a set time, yes to send, explicit no, meeting booked, offer requested), each with its next action. The definition of a no comes from D-43; "skicka information" is logged as yes-to-send and judged on the second conversation, not on the permission.
- Cap (RT-14): D-43 as revised - four contacts, six call attempts, at most one unanswered attempt a day, one voicemail per business in 14 days; an owner who asked for an offer or booked a meeting is outside the cap and gets an agreed day and time.
- Weekly rhythm (RT-11): two call blocks every working day for both founders, call attempts counted; second and third attempts scheduled at a different time of day; the Tech lead sends invoices and checks payments (D-32). Volume above 31 a week is open (Q-52): from February, Haninge leads for the experiment and extra volume.
- Experiment (RT-03): D-44 as revised, with the measure.
- Sole traders (RT-15) and the letter route (RT-21): link to the scripts. Do not claim that nobody else in Sweden opens with a finished design.
- Objections (RT-08, RT-30): replace the copied reply texts with a compact table of objection -> script number in scripts-sv.md, plus the one rule per objection a caller must remember.
- Deliverability (RT-37): five lines on WSM's own sending domain (SPF, DKIM, DMARC on the sending domain; the first twenty e-mails by hand; check where they land before judging the reply rate), marked "(reviewer's experience, unverified)".
- Remove from the playbook: the checkpoint table (link to plan.md), prices and terms (link to the offer), every dated to-do (RT-35).
`

const SOP = `
YOUR FILE: ${ROOT}/docs/operations/delivery-sop.md - at most 5,000 words.
YOUR FINDINGS: RT-17, RT-22, RT-23, RT-24, RT-26, RT-33, RT-35, RT-36.
READ ALSO: ${SP}/architecture-before.md, section 6 (a snapshot of the architecture document's launch checklist taken before a colleague edits it): your launch checklist must hold the UNION of that list and your own.

WHAT TO DO
- Yes-to-money (RT-22): add each missing step as a row with an owner and a day-number relative to the yes (not a calendar date): buyer check before work starts (the firm exists and is active; the person may order - same look-up as the playbook's company-form check); the domain (choose, confirm with the customer, register in the customer's name; who pays, D-14; mark what is still open); a "ready to invoice" gate (organisation number, F-skatt, moms number, bank account, invoicing program, template with every required field); ONE first invoice on plan A carrying the start fee and the first month (D-09); the launch call booked when the invoice is sent (the customer or their login is needed at the DNS host); an approved but unpaid first invoice: private link removed and the order closed 30 days after the invoice date (D-09); a credit note when a 14-day refund is paid (the bookkeeping detail is unverified); the open offer: the next call is agreed in the meeting and written into the offer (D-43). Owners follow D-32 as revised: the Tech lead sends invoices and checks payments.
- One launch checklist (RT-23): the union, including "stop if an MX record points at the bare domain" and the re-checks of certificate, mail and redirects on day 2 and day 7. Say at its top that this is the only launch checklist.
- Targets (RT-24): for the first five customers, ready within 10 working days of the yes (one wording). Intake is a 45-minute visit on site in the home area: photos, logo, logins to Google and the domain, facts confirmed. Note that the first five builds will take more than the model's 10 hours (reviewer's estimate 20-30 hours, unverified).
- 14 days (RT-17, D-40): counted from the day the site goes live; before the first invoice is paid an order can be cancelled at no cost; the refund steps.
- Google Business Profile (RT-26, D-14): "created or reviewed together with the owner"; the process is unverified until WSM has done one end to end.
- Duplicates (RT-33): remove the full copies of the handover message, the reminder and the warning; link to the script numbers in ${ROOT}/docs/sales/scripts-sv.md (a colleague is editing that file now: existing script numbers do not change; new scripts are added at the end - the review request three to four weeks after launch is one of them, cite it as "the review-request message in scripts-sv.md"). Remove the start-budget copy (link to plan.md). No dated to-dos (RT-35).
- Proposal handling (RT-36, D-41): no open counting until there are customers; the level-2 page is deployed by hand with a calendar reminder to delete it on day 21 until the tooling exists (D-35).
`

const TECH = `
YOUR FILES: ${ROOT}/docs/tech/architecture.md - at most 4,500 words (it should get shorter); ${ROOT}/docs/tech/showcase-site-spec.md - at most 3,500 words.
YOUR FINDINGS: RT-14, RT-17, RT-20, RT-23, RT-25, RT-26, RT-29, RT-32, RT-33, RT-34, RT-35, RT-36.

WHAT TO DO - architecture.md
- Build order follows sales (RT-25, D-35): M0 = one kit and a hand-made phone screenshot; level 2 = the same page deployed by hand with a calendar reminder to delete it on day 21; no open counting. Forms, export, the DNS snapshot, the paused page and the CI gates are built when the first customer has paid. Rewrite the milestone list to say so. Move the sections on platform limits at scale and costs at 200 sites into ONE short appendix.
- Launch checklist (RT-23): remove the step list; keep the commands and technical notes; link to the launch checklist in ../operations/delivery-sop.md as the only one.
- D-35 evidence as revised: whether an upload from GitHub Actions counts against the 500-build limit was not found (R04 section 1.2); Cloudflare's agency terms are read before any deploy tooling is built (V-012). D-48: the launch path is tested before the first launch, by the end of January, on WSM's own domain (the date itself lives in plan.md).
- Banner and proposals (RT-36, D-41): the banner says it is a proposal from WSM, not the business's own site, that it is not shown in search engines and that only they have the link - never "Inte publicerat". Give the Swedish text once here ONLY if scripts-sv.md does not hold it; otherwise link. No open counting; a founder never mentions that a link was opened.
- Replace the example domain "www.foretag.se" with a placeholder such as "www.[domän]" everywhere (it may be a real registered domain).
- ROT/RUT (RT-32): no percentage or amount is printed on a customer site until read at Skatteverket; say it is a build failure.
- No dated to-dos (RT-35).

WHAT TO DO - showcase-site-spec.md
- Define the MINIMAL one-page site needed before the pilot (plan.md, Phase 0, Block 2): Swedish only; who the two founders are, with photos; the number WSM calls from, printed so an owner who looks it up finds WSM (RT-29); prices excl. and incl. moms; the seven terms; "Har vi ringt er?" with how to be removed; a true line about the company's status before and after the filing. Everything else is version 1, after the pilot. The English version waits for the founders' answer to Q-51 (default: after the checkpoint).
- "Har vi ringt er?" (RT-14): the public promise states the D-43 cap exactly as revised (four conversations or messages, six call attempts, one voicemail, in 14 days; then we stop; one no ends everything).
- The seven terms, the founding-customer price, the 14 days from launch, the price sentences (RT-17, RT-20): match offer-and-pricing.md; no "ungefär en tusenlapp"; no annual-prepayment discount. If the spec says the full terms come with the offer, that is now true (D-47) - keep it.
- Google Business Profile wording (RT-26): "vi hjälper er att skapa eller se över".
- No dated to-dos (RT-35).
`

const FINANCE = `
YOUR FILES: ${ROOT}/tools/finance_model.py and ${ROOT}/docs/business/finance-model.md (no word budget, but keep the prose short).
YOUR FINDINGS: RT-06, RT-07, RT-13, RT-19, RT-24.

WHAT TO DO
- Read tools/finance_model.py and run it (python3 tools/finance_model.py) before changing anything. The existing tables and their numbers must NOT change (Base: 42 signed, about 36 live sites, 34,940 kr profit in month 12; month 1 Base profit 2,141 kr): other documents quote them. You ADD to the model.
- Add a month-by-month CASH table, December 2026 to June 2027, for the Low and Base scenarios (RT-06). It must include: start-up costs before the first customer (take the items and ranges from the "Start budget" table in plan.md; show a low and a high case or state clearly which figures you used); fixed costs from December; no revenue possible before F-skatt (first invoices in February at the earliest, 10 days to pay, so first cash late February or March - make the invoicing delay a named assumption at the top of the script); the founding-customer price for the first five customers (D-18: half the start fee on plan A, 2,450 kr off plan C, nothing on plan B, applied with the model's plan mix; at most 12,250 kr); one refund under the 14-day rule (D-40) as a named assumption; a share of invoices paid a month late (D-45 says plan on 15-25 %). Show the cumulative cash position and its lowest point, and compare it with the founders' 5,000-25,000 kr (D-33).
- Replace the "founder hours used" column with hours SPENT: approaches x minutes per approach + deliveries x delivery hours + support minutes, so that a month with no sale still shows the outreach hours (RT-06). State that minutes per approach include time spent on leads that were never reached (RT-13, glossary definition of an approach).
- In finance-model.md: delete the point that says cash is not the problem and replace it with what the cash table shows; say that the delivery assumption of 10 hours will not hold for the first five customers (reviewer's estimate 20-30 hours, unverified; RT-24); in the checkpoint arithmetic use D-06 as revised: paying = first invoice paid; about 250 approaches can finish by 9 April; at 3 % that is seven or eight customers, at 2 % five.
- Every number in the document's generated block must come from the script: regenerate the block between the "<!-- GENERATED" and "<!-- END GENERATED -->" markers from the script's output, exactly. Then run python3 -m py_compile tools/finance_model.py and python3 tools/finance_model.py once more and check by hand: one row of the cash table, and that the old tables are unchanged (git diff is not allowed; compare with the numbers quoted above and in plan.md).
- Python standard library only. Keep the script readable: assumptions at the top, one function per table.
- Version line of finance-model.md: v1.2, 10 December 2026.
`

const COMPANY = `
YOUR FILES: ${ROOT}/docs/company/company-setup-sweden.md - at most 3,500 words; ${ROOT}/docs/company/founder-agreement-outline.md - at most 2,500 words.
YOUR FINDINGS: RT-04, RT-07, RT-32, RT-33, RT-34, RT-35.
READ ALSO: ${ROOT}/docs/research/13-sweden-verified-facts.md - only the "Addendum, 10 December 2026" (Q16-Q19).

WHAT TO DO - company-setup-sweden.md
- Company form (RT-04, D-29, Q-26): replace every statement that the 25,000 kr "stays in the company" or is locked. The checked facts: the share capital may be spent in the business; when equity falls below half the share capital (12,500 kr) the board must at once draw up a control balance sheet and can become personally liable if it does not (R13 Q16, medium confidence); so an aktiebolag on the minimum would reach that line within months at WSM's start costs. Present the choice fairly in one short table (handelsbolag now / aktiebolag now) and say the founders should answer Q-26 again on these facts. The default is unchanged: handelsbolag (D-28 is the founders' decision).
- Filing (D-29): file as soon as Q-08, Q-26 and Q-28 are answered; choose a first financial year that ends on 31 December 2027 (R13 Q17), which removes the worry about a first year of a few days; organisation number about 12 working days later, longer around year-end; F-skatt 2-6 weeks after that. Dated tasks live only in plan.md: link to it, no dates of your own.
- Orders before registration (R13 Q18, low to medium confidence): probably bind the founders personally; WSM takes none (D-21). Remove or correct any text that describes taking a written yes in December.
- Soften (RT-32): the first-year tax calendar gives no exact dates - "as stated in Skatteverket's decision"; the 35 % set-aside and the after-tax figures are rough arithmetic - "run Skatteverket's calculator first"; the bank account - "ask the bank; allow up to a month"; Cloudflare's agency terms - read before any deploy tooling is built.
- The move to an aktiebolag: the customer notice must be true - a new company with a new organisation number takes over the agreement; the bankgiro number changes; nothing else changes for the customer. The Swedish text of that notice lives in docs/sales/scripts-sv.md if it is there (check; a colleague is editing that file - do not edit it); if it is only in your file, keep it here, corrected, with an English gloss.
- Duplicates (RT-33): remove copies of scripts that live in scripts-sv.md (link by script number), the start-budget table (link to plan.md) and anything dated (RT-35).

WHAT TO DO - founder-agreement-outline.md
- Mark the FIVE clauses that are signed before the company is filed - money in; who signs and the 500 kr rule; the tie-break; leaving; the promise to move to an aktiebolag - in a short table at the top, and say the rest are agreed within a month (RT-34, plan.md Block 1). Keep the clause numbers: other documents cite 4, 5, 6, 9, 10, 11 and 13.
- Clause 9 (checkpoint, RT-07): "paying customer" = first invoice paid by 9 April 2027 and the 14 days not used; founding customers count (working default, Q-36); the close rate is read on approaches made up to 5 March.
- Clause 6 or wherever the tax set-aside is: "run Skatteverket's calculator first" (RT-32).
- No dated to-dos of your own (RT-35).
`

const TERMS = `
YOUR FILES: ${ROOT}/docs/company/customer-terms-outline.md - at most 4,000 words; ${ROOT}/docs/company/compliance-checklist.md - at most 3,000 words; ${ROOT}/docs/risks.md - at most 3,500 words (it should get shorter).
YOUR FINDINGS: RT-02, RT-17, RT-18, RT-19, RT-31, RT-32, RT-33, RT-34, RT-35, RT-36, RT-37.

WHAT TO DO - customer-terms-outline.md
- D-47 as revised: the full terms and the data-processing appendix go out WITH the written offer as part of it; no offer is sent until they exist in Swedish and an adviser has read them. Remove the plan to add sentences to the order confirmation afterwards.
- Clause 4 (RT-19): delete the annual-prepayment discount and its refund rule. One first invoice on plan A carrying the start fee and the first month; an approved but unpaid first invoice closes the order 30 days after the invoice date (D-09).
- Clause 5 (RT-17, D-40): the 14 days run from the day the site goes live on the customer's domain; before the first invoice is paid an order can be cancelled at no cost.
- Clause 8 (RT-18, D-12): plan A 8,000 kr minus 300 kr per month paid, for everyone (the LIST start fee is deducted, also for a founding customer); plan B 12,900 kr minus 500 kr per month paid; free after 24 paid months; after a buy-out the 295 kr care plan or the customer moves the site.
- Clause 18 (RT-31, D-11): if WSM stops offering the service, plan A and B customers get the site and its files at no cost (proposed, Q-53).
- The seven plain-language terms (RT-33): do not print a second Swedish copy. Link to S11 in ../sales/scripts-sv.md (Swedish) and to ../business/offer-and-pricing.md (English), and keep only the table that maps each term to its clause.
- The founding-customer price (D-18): a price, nothing in return; permission to show the site is a separate, optional consent of every customer.
- Keep the sentence "This is preparation material, not legal or tax advice."

WHAT TO DO - compliance-checklist.md
- Part A (RT-34): add at the top a one-page tick list for launch day - one line per row, the detail stays in the table below. If the budget does not allow both, shorten the prose in the table rows.
- B8 (RT-37): one row on WSM's own sending domain (SPF, DKIM, DMARC; first twenty e-mails by hand; check where they land), "(reviewer's experience, unverified)".
- Proposal rules (RT-36, D-41): banner wording as revised - a proposal from WSM, not the business's own site, not shown in search engines, only they have the link; never "Inte publicerat". No open counting until there are customers. By SMS the picture and what to search for; a link only on request. Do not keep a copy of the rules that live in D-41: link, and keep only the checks.
- Blocks (RT-32): no written message to a sole trader until V-001 is settled unless the owner wrote first (D-25); no ROT or RUT percentage on a customer site until read at Skatteverket; no written offer before the terms are read (D-47).

WHAT TO DO - risks.md
- Cut the register to the TEN risks that matter in the first four months, each with an early sign and a limit - no tasks, no dates (RT-34, RT-35). Drop platform-limit and tool-price risks. Remove the repeat of the finance model's assumption table (link to ../docs/business/finance-model.md with the right relative path) and the checkpoint table (link to ../plan.md with the right relative path).
- Correct: "customers keep what they paid for" - true for plan C; for plans A and B the new D-11 promise applies if WSM stops (proposed, Q-53). Cash: the finance model no longer says cash is not a problem; the cash table is being added today - say that money runs out before the first customer pays unless the start costs are cut (plan.md start budget against D-33), and link.
- New or sharpened risks from the review, each in one row: an order taken before the company exists (D-21); the pilot burning the small local pool (D-44); five paying customers by 9 April being far from certain even at 3 % (D-06); the first builds taking 20-30 hours each (reviewer's estimate, unverified).
- Clause references to the partnership outline: it is clause 6, not "6a".
`

const FACTCHECK = `
You are an independent, sceptical fact-checker for WSM, a two-person start-up in Tyreso, Sweden, that is about to register a company. Today the main session answered four follow-up questions from search extracts and wrote them into ${ROOT}/docs/research/13-sweden-verified-facts.md under "Addendum, 10 December 2026" (Q16-Q19). Decisions now rest on them. Your job is to check them independently.

METHOD
1. Do NOT read the addendum first. For each question below, search for the authority's own page or the law text first (bolagsverket.se, verksamt.se, skatteverket.se, riksdagen.se, konsumentverket.se, imy.se, lagen.nu for law text), then reputable secondary sources. Write down your own answer with sources and a confidence (HIGH = authority page or law text read in an extract; MEDIUM = reputable secondary source; LOW = single or weak source).
2. Only then read the addendum and compare. Where it is wrong or overstated, correct it in place (Edit tool). Where you confirm it, raise or keep the confidence and add your source.
3. HARD CAP: at most 20 WebSearch calls in total, counted by you. Stop at 20 even if a question is open. Direct page fetching is blocked in this environment; work from search extracts and say so. Never write an answer from memory as if it were checked: if the searches do not answer a question, write "not found".

QUESTIONS, in priority order
Q16. May a Swedish aktiebolag's 25,000 kr share capital be spent on running costs after registration? What exactly happens when equity falls below half the registered share capital (aktiebolagslagen 25 kap. 13-18 §§): who must do what, and when does personal liability arise?
Q17. May a handelsbolag with natural persons as partners, whose bookkeeping duty starts in December 2026 or January 2027, have a first financial year that ends on 31 December 2027 (bokforingslagen 3 kap. 1 and 3 §§)? Is anything different for tax (the partners' own returns)?
Q19. Under marknadsforingslagen 19 §, is a sole trader's spoken yes on a phone call valid prior consent for an e-mail or SMS that follows, and who has to prove the consent? Look for Konsumentverket guidance, the preparatory works (prop. 2003/04:43) and court practice.
Q18. Who is bound by an order taken in the name of a handelsbolag before it is registered?
EXTRA, only if searches remain: how a Google Business Profile is claimed, verified and shared with an outside manager, and how long verification takes (Google's own help pages). This is row V-019 in the backlog.

WRITE
- In ${ROOT}/docs/research/13-sweden-verified-facts.md: correct the addendum rows in place where needed, and add directly under the addendum table a short "Verification log, 10 December 2026" - one line per question: confirmed / corrected / not found, your sources (full URLs exactly as the search results gave them - never construct a URL), the number of searches you ran.
- In ${ROOT}/docs/research/verification-backlog.md: update the Status cell of rows V-001, V-004, V-013 and (if you reached it) V-019 to say what is now known and what is still open, citing R13 Q16-Q19. Keep the table format of that file exactly (pipes without spaces). Do not exceed 2,600 words in that file.
- Edit no other file. No git commands.

RETURN the structured result: one finding per question (file = the R13 path; severity high if the addendum was wrong on a point a decision rests on, medium if overstated, low if confirmed; fix_applied; detail with your answer, confidence and sources), and a summary that states plainly, for the founders, what is now safe to rely on and what is not.
`

const SWEDISH = `
You are a native-level Swedish editor with experience of business-to-business sales texts for small local firms. Colleagues have just edited the Swedish scripts of WSM (two founders in Tyreso who sell done-for-you websites by phone, e-mail and visits) to apply a review. Check every Swedish text that was added or changed today, and fix it in place.

READ
- ${FINDINGS} - skim; the RULING lines say what was meant to change.
- ${ROOT}/docs/decisions.md rows D-18, D-21, D-24, D-25, D-40, D-41, D-43 and ${ROOT}/docs/business/offer-and-pricing.md (the seven terms in English, the canonical phone wording of the price, the founding-customer price).
- ${ROOT}/docs/sales/scripts-sv.md in full. Then the Swedish lines in: docs/sales/outbound-playbook.md, docs/tech/showcase-site-spec.md, docs/tech/architecture.md, docs/company/compliance-checklist.md, docs/company/company-setup-sweden.md, docs/company/customer-terms-outline.md, docs/operations/delivery-sop.md.

CHECK AND FIX
1. Idiom: natural spoken Swedish for the call cards (read them aloud in your head: a 20-something founder calling a 50-year-old plumber), natural written Swedish for letters and e-mails. No anglicisms, no translated English word order, correct å, ä, ö. "Du" to the person, "ni/er" about the business.
2. The three call cards: at most about 45 words before the owner can speak; the first two sentences contain full name, WSM, Tyresö and "det här är ett säljsamtal"; no invitation to hang up; no "listan".
3. Honesty rules: no "referenskund", "utvald", "gratis", "kampanj", no deadline pressure, no promise about Google rankings, no claim that anything is required by law, no claim that a proposal exists when it has not been made, no statement about the company's registration that is not true on the day it is said (two variants: before and after the filing).
4. The seven Swedish terms in S11 say exactly what the seven English terms in offer-and-pricing.md say (term 2: plan A's first invoice carries the start fee and the first month; term 5: the buy-out formula and "Om WSM upphör med tjänsten får ni sidan och filerna utan kostnad."; term 7: 14 days from the day the site goes live). Every other place that mentions the 14 days, the buy-out or the price says the same.
5. Every cold e-mail to a company says that it is marketing, who sends it, where the address was found and how to opt out. Nothing written is addressed to a sole trader who has not written first or said yes (D-25).
6. Each Swedish text has a short English gloss in italics that matches it after your edits.
7. The same Swedish text must not exist in two files: scripts-sv.md is the home. Where another file carries a copy, replace the copy with a link to the script number - unless it is a UI text of the website (those live in showcase-site-spec.md).
8. Word budgets after your edits (wc -w): scripts-sv.md 5,500; outbound-playbook.md 4,500; showcase-site-spec.md 3,500; architecture.md 4,500; compliance-checklist.md 3,000; company-setup-sweden.md 3,500; customer-terms-outline.md 4,000; delivery-sop.md 5,000. If your edits push a file over, cut English explanation in that file, not Swedish scripts.

Do not edit decisions.md, plan.md, offer-and-pricing.md, open-questions.md, progress.md, CLAUDE.md or the research reports. NO WEB SEARCH. No git commands.
RETURN the structured result: one finding per problem (file, severity, issue, fix_applied, detail with the before and after wording for the important ones) and a summary of at most 250 words, including anything a founder must decide.
`

const CLOSURE = `
You are the final auditor for WSM's documentation set (two founders in Tyreso, Sweden; done-for-you websites sold by outbound contact). A red-team review found 38 gaps; the main session ruled on each; editors have applied the rulings; a Swedish editor has gone over the Swedish. You check that the job is actually done, fix what is small, and report what is not.

READ
- ${FINDINGS} - all 38 findings with their RULINGS.
- ${ROOT}/docs/decisions.md (source of truth), ${ROOT}/plan.md, ${ROOT}/docs/business/offer-and-pricing.md, ${ROOT}/docs/open-questions.md, ${ROOT}/docs/glossary.md - the core documents, already updated by the main session.
- Then every working document: docs/sales/scripts-sv.md, docs/sales/outbound-playbook.md, tools/pipeline-template.csv, docs/operations/delivery-sop.md, docs/tech/architecture.md, docs/tech/showcase-site-spec.md, docs/business/finance-model.md, tools/finance_model.py, docs/company/company-setup-sweden.md, docs/company/founder-agreement-outline.md, docs/company/customer-terms-outline.md, docs/company/compliance-checklist.md, docs/risks.md, docs/research/summary.md, docs/research/README.md, README.md, progress.md.

PART 1 - CLOSURE. For each of RT-01 ... RT-38 decide: closed (name the file and section that closes it), deferred (name the open question, backlog row or plan.md task that carries it), or open. Be sceptical: a finding is closed only if a founder following the documents would now do the right thing. Open and small -> fix it in place. Open and large -> report it.

PART 2 - CONSISTENCY with the revised decisions. Search every document (grep) for leftovers of the old rules and fix them in the working documents:
- "tusenlapp"; an annual-prepayment discount ("pay for 10", "10 månader", "2 months free"); "Inte publicerat"; "referenskund"; "I gengäld" / "in return for";
- 14 days counted from the written yes (must be from the day the site goes live, D-40);
- buy-out "minus the start fee paid" (must be the list start fee, D-12);
- "three dial" / "three dials in a round" (D-43 is now six call attempts, one unanswered attempt a day, one voicemail);
- pilot described as 22-23 December, as "30 calls", or as allowing an offer or order (D-21: 15-18 December, 30 reached owners, companies only, no offer);
- "by 11 December" / "11 Dec" as the filing date, "about 30 December" as the organisation-number date, a first invoice in "late January" (D-29: file by 16 December, number about 8 January or later, first invoice realistically February);
- 25,000 kr "stays in the company" or "locked" (R13 Q16);
- "5 working days" as the delivery target for the first customers (10 working days for the first five);
- "happy customer", "founding customers" tied to reviews, a review milestone;
- the checkpoint counting a written yes or an invoice sent (D-06 default: first invoice paid);
- "before the pilot" for the DNS test (D-48: before the first launch);
- "alternate" picture / no picture on all leads (D-44: never on the best-scored Tyresö leads);
- Q-01 to Q-50 (now Q-53); dated to-dos outside plan.md; "S1-S15"/"S1-S16" style ranges that no longer match the script index; references to script numbers or sections that do not exist.
For docs/research/summary.md, docs/research/README.md, README.md: fix only statements that now contradict decisions.md. Do NOT edit decisions.md, plan.md, offer-and-pricing.md, open-questions.md, glossary.md, CLAUDE.md, progress.md or the numbered research reports: report what is wrong in them instead (the main session fixes those).

PART 3 - MECHANICAL CHECKS (run them, do not assume):
- wc -w against the budgets: scripts-sv 5,500; outbound-playbook 4,500; delivery-sop 5,000; architecture 4,500; showcase-site-spec 3,500; company-setup-sweden 3,500; founder-agreement-outline 2,500; customer-terms-outline 4,000; compliance-checklist 3,000; risks 3,500; verification-backlog 2,600. Over budget -> cut explanation and duplicates in that file until it fits.
- Every relative Markdown link in every .md file resolves to an existing file (write a small script).
- python3 -m py_compile tools/finance_model.py; python3 tools/finance_model.py runs; the generated block in docs/business/finance-model.md equals the script's output; the old headline numbers are unchanged (Base: 42 signed, 34,940 kr in month 12; month 1 Base 2,141 kr).
- tools/pipeline-template.csv has a header row and no data rows.
- The seven Swedish terms in S11 match the seven English terms in offer-and-pricing.md in substance.
- Add a row to docs/research/verification-backlog.md (Medium) for each NEW "(unverified)" or "(reviewer's estimate, unverified)" statement the editors introduced today that has no row yet (keep that file's table format: pipes without spaces).

NO WEB SEARCH. No git commands.
RETURN the structured result: closure = one entry per finding RT-01 ... RT-38 (status and where); findings = every inconsistency or failed check (file, severity, issue, fix_applied, detail); summary of at most 300 words: what is closed, what is deferred to the founders, what is still open, final word counts, and anything wrong in the core documents that the main session must fix.
`

phase('Edit')
const sales = async () => {
  const a = await agent(`${COMMON}\n${SCRIPTS}`, { label: 'edit:scripts', phase: 'Edit', schema: EDIT_SCHEMA })
  const b = await agent(`${COMMON}\n${PLAYBOOK}`, { label: 'edit:playbook', phase: 'Edit', schema: EDIT_SCHEMA })
  return [a ? { ...a, key: 'scripts' } : null, b ? { ...b, key: 'playbook' } : null]
}
const edited = (await parallel([
  sales,
  () => agent(`${COMMON}\n${SOP}`, { label: 'edit:delivery-sop', phase: 'Edit', schema: EDIT_SCHEMA }).then(x => x ? [{ ...x, key: 'delivery-sop' }] : [null]),
  () => agent(`${COMMON}\n${FINANCE}`, { label: 'edit:finance', phase: 'Edit', schema: EDIT_SCHEMA }).then(x => x ? [{ ...x, key: 'finance' }] : [null]),
  () => agent(`${COMMON}\n${TECH}`, { label: 'edit:tech', phase: 'Edit', schema: EDIT_SCHEMA }).then(x => x ? [{ ...x, key: 'tech' }] : [null]),
  () => agent(`${COMMON}\n${COMPANY}`, { label: 'edit:company', phase: 'Edit', schema: EDIT_SCHEMA }).then(x => x ? [{ ...x, key: 'company' }] : [null]),
  () => agent(`${COMMON}\n${TERMS}`, { label: 'edit:terms-risks', phase: 'Edit', schema: EDIT_SCHEMA }).then(x => x ? [{ ...x, key: 'terms-risks' }] : [null]),
  () => agent(FACTCHECK, { label: 'factcheck:r13-q16-q19', phase: 'Edit', schema: REVIEW_SCHEMA }).then(x => x ? [{ ...x, key: 'factcheck' }] : [null]),
])).flat().filter(Boolean)

const editors = edited.filter(x => x.key !== 'factcheck')
const factcheck = edited.find(x => x.key === 'factcheck') || null
log(`Edited: ${editors.map(x => x.key).join(', ')}`)
const over = editors.flatMap(x => x.files || []).filter(f => !f.within_budget)
if (over.length) log(`OVER BUDGET after editing: ${over.map(f => `${f.path} (${f.words})`).join(', ')}`)
const notClosed = editors.flatMap(x => (x.not_closed || []).map(n => `${x.key}: ${n.finding} - ${n.why}`))
const conflicts = editors.flatMap(x => (x.conflicts_found || []).map(c => `${x.key}: ${c}`))

phase('Verify')
const swedish = await agent(SWEDISH, { label: 'verify:swedish', phase: 'Verify', schema: REVIEW_SCHEMA })
const closure = await agent(`${CLOSURE}

WHAT THE EDITORS REPORTED AS NOT CLOSED:
${notClosed.length ? notClosed.map(x => `- ${x}`).join('\n') : '- nothing'}

CONFLICTS THE EDITORS REPORTED IN THE CORE DOCUMENTS:
${conflicts.length ? conflicts.map(x => `- ${x}`).join('\n') : '- none'}

WHAT THE FACT-CHECKER CONCLUDED ABOUT R13 Q16-Q19:
${factcheck ? factcheck.summary : 'The fact-check agent did not return a result.'}`, { label: 'verify:closure', phase: 'Verify', schema: REVIEW_SCHEMA })

return {
  editors: editors.map(x => ({ key: x.key, files: x.files, closed: (x.closed || []).length, not_closed: x.not_closed, conflicts_found: x.conflicts_found })),
  factcheck,
  swedish,
  closure,
}
