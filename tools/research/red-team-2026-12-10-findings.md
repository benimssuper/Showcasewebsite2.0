# Red-team review of 10 December 2026: findings and rulings

Each finding is the reviewer's text. Each RULING is the main session's decision on it and wins over the reviewer's suggested fix. decisions.md, plan.md, offer-and-pricing.md, open-questions.md and glossary.md were already updated to the rulings.


## RT-01 [high] docs/sales/outbound-playbook.md

**Issue.** The pilot lets a real order be taken before the company, the checked terms or a contract party exist.

**Detail and suggested fix.** Section 10 says a pilot owner who wants to buy gets the written offer S11 and then S13. Scripts 'Start here' 4 bans only S6, S12 and invoices. Delivery SOP section 3 then says 'start intake and build'. But S11's own note says the terms need a legal check before the first contract; Företagarna's legal line can only be used once the handelsbolag exists; who is bound by a yes given before registration is marked (unverified) in three documents; and R11's own playbook puts 'register the company and get F-skatt' before the first contact. A written yes on 22 December would bind two private persons, on unchecked terms, with unlimited liability. Fix: add a row to the pilot table and to scripts 'Start here' 4: 'No S11 in the pilot. An owner who wants to buy gets a holding message (link to prices and terms, the offer comes when the company is registered in January) and a booked meeting in the week of 11 January.' Allow S11 only from the day the organisation number and a read-through terms v1 exist.

**RULING.** ACCEPTED (D-21). No written offer, order confirmation or invoice text is used in the pilot. An owner who wants to buy gets a short holding message (new script) and a meeting in the week of 11 January.


## RT-02 [high] docs/sales/scripts-sv.md

**Issue.** S11 never makes the full terms part of the agreement, so the liability cap and the assignment clause would not be in the contract.

**Detail and suggested fix.** The customer answers yes to S11, which carries only the seven plain-language points. The liability cap, the assignment clause, the customer's responsibility for facts and permits (D-47) and the data-processing agreement exist only in an English outline; the terms outline lists 'three sentences to add to S12 once question 1 is answered'. The showcase spec promises 'De fullständiga avtalsvillkoren får ni med offerten', but S11 has no attachment and no such line. Terms first shown after the yes may not bind (unverified; it is question 1 for the lawyer). In a handelsbolag that leaves both founders personally exposed without the cap. Fix: (1) Claude drafts the two-page Swedish terms and the data-processing appendix now, from the outline; (2) add to S11 under 'SÅ SÄGER NI JA': 'Våra fullständiga villkor och personuppgiftsbiträdesavtalet är bifogade och är en del av erbjudandet.'; (3) S11 is blocked until both exist and an adviser has read them.

**RULING.** ACCEPTED (D-47). S11 gets the line that the full terms and the data-processing appendix are attached and are part of the offer. S11 is blocked until the organisation number exists and the Swedish terms have been read by an adviser. The Swedish terms and appendix themselves are NOT drafted in this pass (plan.md, Phase 1).


## RT-03 [high] docs/decisions.md

**Issue.** The 300-approach experiment (D-44) spends half of Tyresö's best leads on the pitch WSM says it must never use, and its outcome measure is undefined.

**Detail and suggested fix.** From 11 January every second lead 'in score order' gets level 0: a cold call whose only ask is to send a link to prices and terms. That is plain telesales, leading with price, without the one thing the offer says sets WSM apart, in a pool that may be 200-630 where one no is permanent. R12 section 3 models ask-first at half the orders per prospect (1.5 against 3 per 100) and says it 'burns twice as many prospects' in a small pool. On those numbers the experiment costs about two of the first nine expected orders, against a pass mark of five. The measure is also broken: the first 'conversation' happens before the picture is offered, and 150 against 150 can only show a difference of about two to one. Fix: keep level 0 for the pilot and for lower-scored or Haninge leads only; top-scored Tyresö leads always get the picture. Test the real cost question instead (Q-09): picture made before the call against picture within the hour, or a letter with the printed picture against a call. Define the measure as 'approaches that reach Möte or Offert'. Update playbook section 11 and S1's no-picture rows to match.

**RULING.** ACCEPTED. See the new D-44: best-scored Tyreso leads always get the picture; level 0 only in the pilot, on lower-scored leads and on Haninge leads; second comparison for sole traders (picture before the call against within the hour); measure = share of approaches that reach a booked meeting or a requested offer.


## RT-04 [high] docs/company/company-setup-sweden.md

**Issue.** Filing the handelsbolag by 11 December rests on an unverified premise and forces three rushed steps.

**Detail and suggested fix.** D-28 ('no AB, less than 25,000 kr available') follows from the founders' belief that share capital and running costs must both be found (interview answer 4). D-29 and section 1 admit that whether the 25,000 kr may be spent on running costs is (unverified) and say 'check it before answering Q-26', yet section 3 and Q-26 describe it as money 'that stays in the company', no task or owner exists for the check, and the plan files by 11 December. If the capital can pay the start costs (8,000-26,000 kr), an AB at about 27,650 kr is within reach of the top of the budget and removes unlimited personal liability, tax on profit left in the firm, and the forced re-registration in July (new organisation number, second F-skatt wait, second bank account, every contract moved). The same deadline has the partnership agreement (15 clauses and a buy-out formula) signed two days after the interview, and expects written answers from a-kassa or Arbetsförmedlingen by 10 December. Fix: add a task 'by 14 December: ask Bolagsverket, verksamt.se or NyföretagarCentrum (a) may share capital be used for running costs, (b) can a handelsbolag's first financial year run to 31 December 2027'; move the filing to 15-16 December; state in the plan that this costs about a week on an invoice date that F-skatt decides anyway, and that registration then lands in January, which also avoids the few-day 2026 financial year flagged in section 5. Then let the founders answer Q-26 again.

**RULING.** MODIFIED. The two facts were checked today (R13 Q16: share capital may be spent, half-capital rule; R13 Q17: first financial year may run to 31 December 2027). D-29 now says: file as soon as Q-08, Q-26, Q-28 are answered, at the latest Wednesday 16 December; organisation number about 8 January or later; first invoice realistically February. Five clauses of the partnership agreement are signed before filing, the rest within a month (plan.md Block 1).


## RT-05 [high] plan.md

**Issue.** Phase 0 cannot be done in ten working days, and its own preconditions push the pilot to 22-23 December.

**Detail and suggested fix.** Between 10 and 22 December two people are to confirm 36 proposed decisions, answer about 37 questions, sign a partnership agreement, file a company, question banks and insurers, write customer terms, a legitimate-interest assessment and a privacy notice, build a repository, a kit, a picture tool and a website, test a DNS launch, tag and score the lead list, rehearse, and make 30 calls. The playbook makes the website (22 December), the rehearsal and the DNS test conditions 'before the first call', so the pilot can only run on Tuesday 22 and Wednesday 23 December, the two worst days of the year to reach a shop, salon, restaurant or tradesman, while progress.md lists pilot weeks starting 14 and 21 December. D-43's follow-ups then fall on 24 December, 27-30 December and 5 January; the plan says 'first working week of January' (which has a public holiday on the 6th); a picture sent on 22 December expires on 12 January. Fix: pilot conditions = a minimal one-page site (names, photos, number, prices, 'under registrering'), the assessment, 60 tagged leads, one call card. Start calls 15-18 December. Move the DNS test (D-48 says 'before the pilot'; it is only needed before the first launch) to the end of January, and take the kit and picture tool out of the pilot path: make the first ten pictures by hand. No outreach contact from 23 December to 8 January; one follow-up call in the week of 11 January; count the 21 days from that call. Correct the pilot rows in progress.md.

**RULING.** ACCEPTED. plan.md Phase 0 is rewritten as three blocks; pilot calls 15-18 December; no outreach contact 23 December - 8 January; DNS test by 29 January (D-48); first ten pictures by hand.


## RT-06 [high] docs/business/finance-model.md

**Issue.** 'Cash is not the problem' is wrong, and the model hides the cash low point, the founding discounts and the hours actually spent.

**Detail and suggested fix.** Point 4 and the summary show a lowest cumulative point of +2,141 kr (Base) and -3,000 kr (Low). The tables start on 11 January, book a start fee in the month the customer signs, and leave out start-up costs. The plan's own budget says 8,000-26,000 kr is needed before the first customer pays, against 5,000-25,000 kr available; fixed costs run from December; no invoice can be sent before late January or February, with 10 days to pay and a bank account still to open, so first cash is realistically late February or March. Not in the model either: five founding customers at half start fee (up to 12,250 kr, Q-12), the Q-12 default of two free months on plan B, 14-day refunds, late payers (15-25 %, D-45) and the annual-prepayment discount. The 'founder hours used' column shows 0 of 280 in a month with no sale, although about 90 hours of outreach are spent whatever the result. risks.md 1.4 says the opposite of point 4. Fix: delete point 4; add a month-by-month cash table from December to June with start-up costs, the invoicing gap, the founding discounts and one refund (in tools/finance_model.py, then regenerate); replace the hours column with hours spent (approaches x 40 minutes + deliveries + support).

**RULING.** ACCEPTED. Finance editor: delete 'cash is not the problem'; add a month-by-month cash table December-June with start-up costs, the invoicing gap, the founding discounts and one refund; replace the hours column with hours spent.


## RT-07 [high] plan.md

**Issue.** The checkpoint counts unpaid orders, and on the plan's own numbers five customers by 9 April is a coin flip even if the 3 % guess is right.

**Detail and suggested fix.** The founders' rule is 'fewer than 5 paying customers'. The working default in the plan, the playbook, the risk register and clause 9 of the partnership agreement counts a written yes with an invoice sent: unpaid, possibly inside the 14 days, at half price. By 9 April invoicing will have been possible for at least six weeks. The arithmetic is weaker than shown: '400 approaches by 9 April' assumes 13 full weeks with no ramp-up, winter school holiday or Easter (Good Friday is 26 March 2027); an approach made after early March cannot run its 14 days, a meeting, an offer, a written yes and an invoice by 9 April, so only about 250 approaches can produce a counted customer; half of the first 300 sit in the weaker experiment arm. At 3 % for the picture arm and R12's 1.5 % for the other, 250 approaches give five or six customers (reviewer's arithmetic). Fix: define paying as 'first invoice paid by 9 April'; a customer who used the 14 days does not count; report the close rate on approaches made up to 5 March; answer Q-36 before the partnership agreement is signed, because clause 9 writes the default into a contract; raise the volume (see the weekly-rhythm finding) or say plainly that five is unlikely on Tyresö volume alone.

**RULING.** ACCEPTED (D-06 evidence, Q-36 default). Paying = first invoice paid by 9 April and the 14 days not used. Close rate read on approaches made up to 5 March. Milestones are Fridays (5 Feb, 5 Mar, 9 Apr).


## RT-08 [high] docs/sales/outbound-playbook.md

**Issue.** The objections a new two-person firm hears first have no scripted reply.

**Detail and suggested fix.** Section 7 and S3 script eleven replies but not these: (1) 'Har ni några referenser? Vilka har ni gjort sidor åt?' - no answer anywhere, with zero customers; (2) 'Har ni F-skatt?' - a routine question from a Swedish business buyer, and in the pilot the answer is no; (3) 'Vad händer med min sida om ni lägger ner?'; (4) 'Det passar dåligt, ring senare' - S1 invites exactly this and has no row for it; (5) 'Jag måste prata med min kompanjon'; (6) 'Jag har en bekant som gör sådant'. Reply 7's 'Kolla gärna upp oss först' has no pilot form, although there is nothing to find yet. Fix: add rows, for example: 'Nej, inga än. Vi är nya, och ni skulle bli en av våra första kunder. Därför får ni se sidan färdig innan ni betalar något.' / 'Inte än. Bolaget registreras nu, och vi skickar ingen faktura förrän F-skatt och momsnummer finns.' / 'Inga problem. När passar det bättre: i eftermiddag efter tre eller i morgon förmiddag?' (logged as a call-back, not as a no). The answer about closing down needs a term first (see the customer-terms finding). Have the Swedish reviewer check the wording; change S3 first, then the playbook.

**RULING.** ACCEPTED. Add the six replies to S3 first (references, F-skatt, what if you close down, call me later, must ask my partner, a friend does that), then mirror in the playbook by reference. 'What if you close down' uses the new D-11 promise.


## RT-09 [high] docs/sales/scripts-sv.md

**Issue.** S1 is too long, invites a no, talks about 'the list', and must be assembled from sixteen variants by a first-time caller.

**Detail and suggested fix.** After 'Är det du som driver [Företag]?' S1 is about 75 words before the owner can speak, opens with an invitation to end the call ('säg till direkt om det passar dåligt'), and tells a stranger he is on 'listan'. A nervous caller will read it fast and collect reflex 'nej tack'; under D-42 each one removes a business for good from a pool that may be 200-630. The caller must also build the right text from a substitution table: pilot line or not, picture half or not, picture made or not, S1 or S2. And the script never uses a claim the playbook says to lead with: that the founders can come by. Fix: keep what D-24 requires in the first two sentences (full name, WSM, Tyresö, 'det här är ett säljsamtal'), then one sentence and the ask; move 'du bestämmer ingenting i telefon, allt kommer skriftligt' to after the yes; replace 'stryker jag er från listan' with 'då hör vi inte av oss igen'; add the alternative ask 'eller ska jag komma förbi och visa den? Det tar fem minuter.'; require the same-day check for 'ni har ingen egen hemsida' as S2 does for its observation. Write out three complete call cards for the pilot (sole trader, picture within the hour; sole trader, link only; company) instead of the table.

**RULING.** ACCEPTED. S1 becomes three complete call cards for the pilot and after (company with picture offered; company level 0 / link only; sole trader). Keep D-24's first two sentences. Add 'eller ska jag komma forbi och visa den?' where true. Replace 'stryker jag er fran listan' with 'da hor vi inte av oss igen'.


## RT-10 [medium] docs/sales/outbound-playbook.md

**Issue.** No funnel with stage targets, no outcome codes, and no definition of what counts as a no.

**Detail and suggested fix.** The founders get one number (31 approaches a week) and one trigger (under 5 % replies at 100). Nothing says how many dials, reached owners, yeses to send, second conversations, meetings and offers a normal week holds, so after week one they cannot tell whether they are on track. R12 section 3 has a base funnel (per 100: 15 replies, 8 conversations, 3 orders, which means closing three of eight conversations - high for cold local leads in the reviewer's experience, not sourced), but the playbook does not show it. Nothing separates 'det passar dåligt', 'inte just nu', a hang-up and 'inte intresserad'; only the last is an objection that must end all contact. 'Skicka information' is logged as a yes, though it is usually a polite brush-off, so the pilot's main measure ('how many let us send something') will flatter. Fix: add one funnel table with planning ranges marked as guesses; add outcome codes (no answer, voicemail, staff answered, call back at a set time, yes to send, explicit no, meeting booked), each with the next action; measure the second conversation, not the permission.

**RULING.** ACCEPTED. One funnel table (planning ranges marked as guesses, sourced to R12 section 3 where a figure exists; write 'no figure - fill in from the pilot' where none exists; invent nothing). Outcome codes with next action. The definition of a no is in D-43.


## RT-11 [medium] docs/sales/outbound-playbook.md

**Issue.** The weekly rhythm cannot reach owners, the volume is too low to learn from, and the Sales lead carries nearly everything.

**Detail and suggested fix.** In section 9 the Sales lead's first calls all sit on Tuesday and day-2 follow-ups on Wednesday; nothing schedules the second and third dial for a business that did not answer, although D-43 says three dials are normal. Trades, salons and restaurants answer at different hours. In the delivery SOP the Sales lead owns 11 of the 15 stages (offer, yes, intake and text, invoices, payments, Google profile, handover, late payers, cancellations) plus the books, the lead list and 19 of the 31 approaches: one illness stops selling and invoicing together. Meanwhile the finance model uses 33-99 of 280 hours in months 1-3, and about 400 approaches is too few to read a rate of 1.5-3 %. Fix: two call blocks every working day for both founders (for example 10.30-12.00 and 15.00-16.30), with dials counted; move invoices and payment checks, or intake, to the Tech lead; raise the target to about 60 approaches a week from February by starting Haninge earlier than D-51 proposes (D-01 already says 'Tyresö and neighbouring areas'), using Haninge to learn and keeping Tyresö's best leads for the pitch that has been shown to work.

**RULING.** ACCEPTED IN PART. Two call blocks every working day for both founders, call attempts counted. The Tech lead sends invoices and checks payments (D-32). Raising the weekly number above 31 is Q-52 (default yes, towards 45-60 from February with Haninge leads) - do NOT change the 31 or the finance model's scenarios.


## RT-12 [medium] docs/decisions.md

**Issue.** D-24 contradicts D-25 and the playbook on the written offer.

**Detail and suggested fix.** D-24 promises 'a written offer by email after every call'. D-25 forbids e-mail to a sole trader who has not said yes. The playbook quietly narrows it to 'after every interested call or meeting'. The source of truth disagrees with itself and with the working document. Fix: reword D-24 to 'a written offer by e-mail after every call or meeting where the owner has asked for one or agreed to receive it', and note the change in the log as wording only.

**RULING.** DONE in decisions.md (D-24 reworded). Working documents must match.


## RT-13 [medium] docs/glossary.md

**Issue.** 'Approach' has two definitions, and the close rate, the 40 minutes, the pool estimate and the pilot size depend on which one is meant.

**Detail and suggested fix.** Glossary: an approach is one business worked (qualifying, design, first contact, follow-ups). Playbook section 8: a lead 'counts as one approach' only at the first conversation or delivered message. A business that was qualified, pictured and dialled three times without an answer is an approach in one reading and nothing in the other. The 3 %, the 1.5 % trigger, R14's '630 prospects = 20 weeks at 31 a week' and the checkpoint's 390 all shift with it. The pilot is '30 approaches' in the plan and '30 phone calls' in the playbook and the risk register; 30 dials would give about ten conversations. Fix: one definition in the glossary, 'a business where the owner was reached or a message was delivered'; state in the finance model that minutes per approach include time spent on leads never reached; restate the pilot as 30 reached owners (about 90 dials at three dials per reach, R12 section 1.2).

**RULING.** ACCEPTED. One definition (glossary): an approach is a business where the owner was reached or a message was delivered. The pilot is 30 reached owners, about 90 call attempts.


## RT-14 [medium] docs/tech/showcase-site-spec.md

**Issue.** The public promise 'at most four times in two weeks' does not match the dialling rule in D-43.

**Detail and suggested fix.** 'Har vi ringt er?' will say 'vi hör av oss högst fyra gånger på två veckor'. D-43 does not count unanswered calls and allows three dials 'in a round'; a sole trader's follow-ups are all by phone. Depending on what a round is, an owner can see up to twelve missed calls from the same number in 14 days, or the four phone contacts cannot be made inside three dials. Either way the promise and the rule disagree, and repeated missed calls are what gets a number reported as a nuisance (RK-19). Fix: one hard cap in D-43, the playbook and the site, for example at most six call attempts, one voicemail and four conversations or messages per business in 14 days, and define 'round'.

**RULING.** ACCEPTED. See the new D-43: four contacts, six call attempts, at most one unanswered attempt a day, one voicemail per business in 14 days. The public text on WSM's site states the same cap.


## RT-15 [medium] docs/sales/scripts-sv.md

**Issue.** The sole-trader message flow rests on an unverified point, and the follow-up messages go beyond the yes that was asked for.

**Detail and suggested fix.** Whether a yes on a call is valid consent for the SMS or e-mail that follows is marked (unverified) in the playbook, the compliance checklist and R12. At least a third of the pool are sole traders. The ask is for one picture ('Får jag mejla eller sms:a bilden?'), but S8 ('also for an owner who agreed to e-mail'), the day 5-7 link and S10 then send up to three more marketing messages on that yes. Fix until it is checked: make the owner-writes-first row the default for sole traders ('Sms:a bild till det här numret'); keep every follow-up to a sole trader by phone unless the owner has replied in writing; widen the ask to what is sent: 'Får jag sms:a bilden och höra av mig om den?'. Put the question first in research run 3.

**RULING.** ACCEPTED (D-25). Default for a sole trader: the owner sends the first message. Every follow-up to a sole trader is by phone unless the owner has replied in writing. Widen the ask to what is actually sent.


## RT-16 [medium] docs/sales/scripts-sv.md

**Issue.** The founding-customer block and the review request read like the reference-customer pitch that D-18 and the playbook ban.

**Detail and suggested fix.** 'NI ÄR EN AV VÅRA FEM FÖRSTA KUNDER ... halverar vi startavgiften ... I gengäld får vi visa er sida som exempel' is 'utvald' and 'referenskund' in other words: a chosen few, a discount, your site as our example. With 'Offerten gäller till och med [datum]' it also becomes a deadline discount. S14 then asks only the discounted customers for a review, in the same bullet as the deal, with 'Är ni nöjda ...'; the plan makes 'first Google reviews from founding customers by 7 March' a milestone, and Phase 3 says 'ask every happy customer'. That looks like a discount tied to a review and like asking only satisfied customers (what Google's rules say is unverified). Fix: call it an introductory price for everyone who orders before a fixed date, in ordinary type; ask for permission to show the site on a separate line with no price attached; move the review request to its own message three to four weeks after launch, sent to every customer; delete the 7 March review milestone and the word 'happy'; give offers a neutral validity of 30 days.

**RULING.** MODIFIED (D-18). It stays 'the first five customers', as a plain price in ordinary type with nothing asked in return: half the start fee on plan A, 2,450 kr off plan C, nothing on plan B. Permission to show the site and the review request are separate, go to EVERY customer, and are tied to no price. The review request is its own message three to four weeks after launch. Offers are valid 30 days. No 'i gengald'.


## RT-17 [medium] docs/business/offer-and-pricing.md

**Issue.** The 14 days run from the written yes, so the promise is nearly empty, and for early orders its date passes before the order is confirmed.

**Detail and suggested fix.** In the standard flow (ready on day 5, invoice with 10 days to pay, live when paid) the 14 days end about when the first payment arrives, so 'få tillbaka allt ni har betalat' covers almost nothing; a careful owner will notice. For every yes given before WSM can invoice, the period ends before any invoice exists, and S12, sent later when the organisation number arrives, states a last day that has already passed. Fix (founders decide, Q-25): start the 14 days on the day the site goes live on the customer's domain; change term 7, S3b, S12, S14, S15, clause 5 of the terms outline and SOP section 11 in one sitting. It costs more, and it is the only version that means something.

**RULING.** ACCEPTED as the new default (D-40, Q-25): the 14 days run from the day the site goes live on the customer's domain. Before the first invoice is paid an order can be cancelled at no cost. Change term 7, S3b, S11, S12, S14, S15, clause 5 of the terms outline and the SOP together.


## RT-18 [medium] docs/business/offer-and-pricing.md

**Issue.** The buy-out term punishes founding customers, is far worse than the competitor the decision log cites, and leaves the fee afterwards undecided.

**Detail and suggested fix.** (1) The formula deducts 'the start fee paid' ('start fee actually paid' in clause 8), so a founding customer who paid 2,450 kr owes 6,850 kr after 12 months, not the 4,400 kr in the published table: the discount is taken back. (2) D-12's own evidence: a competitor at plan B's price sells the site for 1,995 kr after 6 months and gives it away after 12; WSM asks 9,900 kr and 6,900 kr. A term meant to answer 'rented website' advertises the lock instead. (3) Term 5 says the monthly fee continues after a buy-out; the terms outline admits nobody has decided whether that is 595/995 kr or the 295 kr care plan. Fix: deduct the list start fee of 4,900 kr for everyone; decide the fee after a buy-out and add it to Q-14; show the founders the competitor's figures beside their own before they confirm D-12, with 'free after 12 paid months on plan B' as the alternative.

**RULING.** ACCEPTED (D-12). Plan A: 8,000 kr minus 300 kr per month paid, for everyone (the list start fee is deducted, not the fee paid). Plan B: 12,900 kr minus 500 kr per month paid. After a buy-out the customer pays the 295 kr care plan or moves the site. The published table is unchanged.


## RT-19 [medium] docs/open-questions.md

**Issue.** The Q-12 default breaks the paid-before-launch rule, and the offer contains a discount that exists in no decision.

**Detail and suggested fix.** Q-12's default gives a founding customer on plan B 'first two months free'. Under D-09 a site goes live when the first invoice is paid; with two free months there is no first invoice, so the weakest plan launches unpaid and the customer can leave after month two having paid nothing for about 32 hours of work. It also uses a word the scripts ban. Separately, 'Discount rules' in offer-and-pricing.md says the founding offer is 'the only standing discount' and on the next line adds 'annual prepayment: 2 months free'. That price element is in no decision, not in S11, not on the price page in the site spec and not in the finance model; it appears only in clause 4 of the terms outline. Fix: change the Q-12 default to the same amount in kronor on every plan (2,450 kr off, with a first invoice paid before launch); either record annual prepayment as a proposed decision and add it to S11 and the price page, or delete it from the offer and from clause 4.

**RULING.** ACCEPTED. Q-12 default: plan B gets no founding discount. The annual-prepayment discount is deleted everywhere (it was removed from offer-and-pricing.md; remove it from terms outline clause 4 and anywhere else).


## RT-20 [medium] docs/sales/scripts-sv.md

**Issue.** 'About a thousand kronor a month' hides the 4,900 kr start fee of the plan WSM leads with.

**Detail and suggested fix.** Rule 6, S6, playbook section 5 and card 2 of the site all say 'ungefär en tusenlapp i månaden första året, exklusive moms'. The lead offer is 4,900 kr up front and 595 kr a month. An owner who heard 'a thousand a month' and then opens an offer that begins with 6,125 kr including moms will feel handled; a monthly-equivalent price is how phone sellers talk. R11's own example e-mail states the two real figures. Fix: say the real prices everywhere: 'Antingen 995 kr i månaden utan startavgift, eller 4 900 kr i start och 595 kr i månaden. Exklusive moms.'

**RULING.** ACCEPTED. The canonical phone wording of the price is now in offer-and-pricing.md ('Antingen 995 kronor i manaden utan startavgift, eller 4 900 kronor i start och 595 kronor i manaden. Allt exklusive moms. Det finns ocksa ett engangspris.'). Use it everywhere; no 'ungefar en tusenlapp'.


## RT-21 [medium] docs/business/offer-and-pricing.md

**Issue.** The 'design already made' difference is overstated, is not true at first contact for sole traders, and the letter route has no script.

**Detail and suggested fix.** 'Yes. Nobody was found doing this in Sweden' (also 'Lead with it' in the playbook) rests on one Swedish search in R07 ('that is one search, not proof'; the tools cost USD 20 a month) and on R12, which lists Swedish use as not researched. D-20's own evidence says a demo 'is not an advantage in itself'. For a sole trader the picture is by default made after the call and cannot be seen before a yes. What the owner then sees is a kit screenshot with the name in type, stock pictures labelled 'Exempelbild' and a banner: close to what any AI builder produces. The routes where the design really arrives first are the visit and the addressed letter, and no letter text exists (D-20 and playbook section 3 both name the letter). Fix: reword the row to 'Probably rare and easy to copy; not found in one search'; add S17, a one-page letter with the printed picture for sole traders, followed by a call two days later, and measure it; before the pilot show five pictures to five owners the founders know (Q-13) and ask whether it would make them take the call.

**RULING.** ACCEPTED. The offer row is reworded ('probably, and easy to copy'). Add one new script: a one-page letter to a sole trader with the printed picture, followed by a call two days later. Do not claim that nobody else does this.


## RT-22 [medium] docs/operations/delivery-sop.md

**Issue.** Steps are missing between the written yes and money in the bank.

**Detail and suggested fix.** (1) No check of the buyer before work starts: that the firm exists and is active, who may order, obvious payment trouble. The earlier credit rule was dropped (D-45) and nothing replaced it. (2) The domain: most target customers have none, yet the section 1 table has no row, owner or day for choosing, confirming and registering one; the registrar is 'not chosen'; how WSM pays the yearly fee on a domain in the customer's own account is unanswered. (3) No 'ready to invoice' gate with a date: bank account, bankgiro, program set up, template with every field. (4) Plan A's first invoice: the SOP says it is 'not decided anywhere' whether the first month is on it, so the customer gets two invoices within two weeks and goes live with the month unpaid. (5) Booking the launch call when the invoice is sent; the customer or their login is needed at the DNS host. (6) An approved but unpaid first invoice: 'both founders decide' is not a rule. (7) A credit note when a 14-day refund is paid. (8) Follow-up on an open offer: the most valuable call in the pipeline has no script, the meeting ends with 'take no yes in the room' and no next step, and D-43 does not say whether its cap applies to an owner who asked for an offer. Fix: add each as a row with an owner and a day; start fee and first month on one first invoice for plan A; private link removed and order closed 30 days after an unpaid first invoice; agree the next call in the meeting and write it into S11 ('Jag ringer [dag] kl. [tid]').

**RULING.** ACCEPTED -> delivery SOP. Rulings: buyer check before work starts (the firm exists and is active, the person may order); a domain row with owner and day; a 'ready to invoice' gate; ONE first invoice on plan A carrying start fee and first month (D-09); the launch call is booked when the invoice is sent; an approved but unpaid first invoice closes the order and removes the private link 30 days after the invoice date (D-09); a credit note when a refund is paid (mark the bookkeeping detail unverified); the next call is agreed in the meeting and written into the offer (D-43).


## RT-23 [medium] docs/operations/delivery-sop.md

**Issue.** The launch checklist exists twice and the two versions differ on a safety step.

**Detail and suggested fix.** SOP section 6 and architecture section 6 each list 13 launch steps, numbered differently. Architecture step 3 (stop if an MX record points at the bare domain, because the redirect would move the mail) is missing from the SOP, which is the list a launch is run from. So are the re-checks of certificate, mail and redirects on day 2 and day 7. The warning about the old web host is step 13 in one and step 1 in the other. Fix: one checklist, in the SOP, holding the union of both; architecture keeps only the commands and links to it.

**RULING.** ACCEPTED. One launch checklist, in the delivery SOP, holding the union of both lists (including: stop if an MX record points at the bare domain; re-checks on day 2 and day 7). architecture.md keeps only the commands and links to it.


## RT-24 [medium] docs/operations/delivery-sop.md

**Issue.** Five working days to ready and ten hours per delivery will not hold for the first customers, and the target is worded three ways.

**Detail and suggested fix.** The SOP defines five working days 'of WSM's time' with the clock stopped while waiting for the customer; the plan and architecture M3 say 'ready within 5 working days of the yes'. The customer's content sets the calendar (R07 says so too): the definition of done forbids placeholders and example images, the target customer has no photos at hand, and intake is a ten-minute call. The first builds run on an untested kit, with 20 compliance rows, a privacy notice and a data-processing agreement per site, a Google profile nobody here has set up before, and a DNS change with the customer on the phone. Plan 20-30 hours each for the first five (reviewer's experience, not sourced). Fix: make intake a 45-minute visit on site in the home area: photos, logo, logins to Google and the domain, facts confirmed. That is the local advantage in practice and answers Q-39. Set the target for the first five customers to 10 working days from the yes, measure it, and use one wording in plan, SOP and architecture.

**RULING.** ACCEPTED. Target for the first five customers: ready within 10 working days of the yes, one wording everywhere. Intake is a 45-minute visit on site in the home area (photos, logo, logins to Google and the domain, facts confirmed). The finance model's 10 delivery hours stays as an assumption; note that the first five will take more (reviewer's estimate 20-30 hours, unverified).


## RT-25 [medium] docs/tech/architecture.md

**Issue.** The build scope before the first sale is far too large.

**Detail and suggested fix.** By 10 January the Tech lead is to deliver a monorepo, four kits, six command-line tools, a proposals project with expiry and open counting, a shared form handler with a spam check, CI gates for performance, cookies, secrets and identity numbers, and a 13-page website in two languages, while making 12 approaches a week and 15 pilot calls. Sections 11 and 13 plan for limits at 50-250 sites and costs at 200 sites. The first sentence of the research summary is that nothing shows this will sell. Fix: M0 = one kit and a hand-made phone screenshot; level 2 = the same page deployed by hand with a calendar reminder to delete it on day 21; no open counting; forms, export, DNS snapshot and the paused page are built when the first customer has paid. Ask the founders whether the English mirror (D-38 is decided; its date is not) can wait until after the checkpoint. Move sections 11 and 13 to an appendix.

**RULING.** ACCEPTED (D-35 'build order follows sales'). M0 = one kit and a hand-made phone screenshot; level 2 = the same page deployed by hand with a calendar reminder to delete it on day 21; no open counting; forms, export, DNS snapshot, paused page and CI gates when the first customer has paid. Scale sections become a short appendix. English version: Q-51 (default: after the checkpoint).


## RT-26 [medium] docs/business/offer-and-pricing.md

**Issue.** The Google Business Profile leads the offer, but nobody has researched or done the process.

**Detail and suggested fix.** The profile is the first item in the included list, in S11 and on the site (D-14). How a profile is claimed, verified and shared with a manager, and how long that takes, is '(unverified, not researched)' in SOP section 7; the evidence for leading with it is R07, which is not fact-checked; neither founder has done one. Verification is in Google's hands and can outlast the launch (RK-25). Fix: before 11 January do one from start to finish (WSM's own, or the business of an owner the founders know) and time it. Until then keep it in the list but not first, and write 'vi hjälper er att skapa eller se över' instead of 'vi skapar den'.

**RULING.** ACCEPTED (D-14). The profile is in the included list but not first until WSM has done one end to end (plan.md, Phase 1). Wording: 'vi hjalper er att skapa eller se over'.


## RT-27 [medium] docs/sales/outbound-playbook.md

**Issue.** 'No tag, no contact' has no method, and the pilot calls from a list whose lawfulness is the top open research question.

**Detail and suggested fix.** Section 2 requires company form, source and 'firm active' per lead but does not say where to look them up, what to do with sole traders registered only with Skatteverket (R09 section 1), or which sources of a phone number are acceptable. The research summary names 'where a lawful phone number for a sole trader comes from, and whether the existing scraped list may be kept' as the most useful open question, and Q-03 is unanswered, yet the pilot uses that list within two weeks. Fix: add a three-line how-to (where company form and status are checked, with the date noted; not found means do not call). For the pilot, call only AB and HB leads, whose details are not personal data (R13 Q3), and re-read each number on the business's own published page the day before, recording that as the source.

**RULING.** ACCEPTED (D-21, D-42). Add a three-line how-to for checking company form and status (name the register or service only if a research report names it - R09, R11; no invented URLs; 'not found = do not call'). The pilot calls companies only, each number re-read on the business's own page the day before.


## RT-28 [medium] plan.md

**Issue.** The working papers the founders need on day one are described but do not exist.

**Detail and suggested fix.** The plan gives founders with no legal or sales background a week to produce: the legitimate-interest assessment and privacy notice (by 16 December; the documents say 'no template was found' and 'wording not researched'), the Swedish customer terms and data-processing appendix, the partnership agreement text, the pipeline spreadsheet, call cards, the invoice template and the transfer-of-rights document. Only outlines in English exist. Fix: add Claude tasks this week to draft each in Swedish from the outlines: an empty spreadsheet template with the playbook section 8 columns and outcome codes (no data, so it may sit in the repository), the assessment, the privacy notice, the terms, the appendix. The founders correct them; an adviser reads them.

**RULING.** PARTLY. Create tools/pipeline-template.csv (header row only, no data). The Swedish terms, data-processing appendix, legitimate-interest assessment and privacy notice are Phase 1 tasks in plan.md and are NOT drafted in this pass.


## RT-29 [medium] docs/sales/scripts-sv.md

**Issue.** In the pilot an owner who 'looks WSM up' finds nothing, or a welding company.

**Detail and suggested fix.** The trust kit tells owners to check the caller. In the pilot there is no organisation number, no F-skatt, no customer, a website a few days old, a mobile number that will be in a private person's name (R06 asks in whose name the number is until the handelsbolag exists; the question never reached open-questions.md), and a three-letter name that is hard to catch on the phone and leads a search to WSM AB. S3b's fallback ('registreras just nu hos Bolagsverket') may only be said once the application is filed. Fix: decide Q-05 and the name to register before the first call; say the web address in every call and print the calling number on the site; add the pilot line 'Vi är nya, så det finns inte mycket att hitta om oss än. Därför betalar du ingenting förrän du har sett och godkänt sidan.'; add a true line for the days before the filing.

**RULING.** ACCEPTED. Add the pilot line ('Vi ar nya, sa det finns inte mycket att hitta om oss an...'), say the web address in every call, and a true line for the days before the filing ('bolaget registreras' may only be said once the application is filed).


## RT-30 [medium] docs/sales/scripts-sv.md

**Issue.** The trade opening questions in S3a imply benefits WSM says it never promises, and lead nowhere.

**Detail and suggested fix.** 'Vad betalar ni per förfrågan hos Offerta eller Servicefinder i dag?' asks a stranger about his costs and implies the site will replace bought leads. 'Var hamnar de: hos er eller på Bokadirekts lista' implies a better place on Google, which D-14 forbids promising. The Foodora question points at an ordering function WSM does not build (D-37). They come from R03, which is not fact-checked, and none has a next sentence, so a new caller is stranded after the answer. Fix: one neutral question for every trade, 'Hur hittar nya kunder er i dag?', and one scripted bridge back to the picture; the same change in playbook section 5.

**RULING.** ACCEPTED. One neutral question for every trade ('Hur hittar nya kunder er i dag?') and one scripted bridge back to the picture. Same change in the playbook.


## RT-31 [medium] docs/company/customer-terms-outline.md

**Issue.** Nothing protects a plan A or B customer if WSM itself stops, and the risk register says otherwise.

**Detail and suggested fix.** A two-person firm with 6-12 months of runway will be asked what happens to the site if it closes. Today the answer is bad: on plans A and B WSM owns design and code (D-11); clause 18 lets WSM end the agreement with three months' notice while the customer 'may buy out meanwhile'; risks.md section 4 says 'customers keep what they paid for', which is not true for them. Fix (founders decide): add to clause 18, and to plain-language point 5, 'Om WSM upphör med tjänsten får ni sidan och filerna utan kostnad.', with a matching scripted reply. It costs nothing while WSM lives and removes the strongest reason not to buy from a new firm. Correct the sentence in risks.md.

**RULING.** ACCEPTED as a proposal (D-11, Q-53): if WSM stops offering the service, plan A and B customers get the site and its files at no cost. Add to clause 18 and to term 5; add the scripted reply; correct the sentence in risks.md.


## RT-32 [medium] docs/company/company-setup-sweden.md

**Issue.** Several pieces of advice still rest on unverified or single-source statements and should be softened or blocked.

**Detail and suggested fix.** Soften: (1) the first-year calendar in section 7 prints exact moms dates (12 May, 17 August, 12 November 2027, 14 February 2028) and preliminary-tax days it calls unverified; a dated calendar will be trusted, so write 'as stated in Skatteverket's decision'. (2) The 35 % tax drawing in clause 6 of the partnership agreement outline and the after-tax figures in section 8 are 'our rough arithmetic' on the way into a contract; run Skatteverket's calculator first. (3) '5-15 banking days' for a bank account is one seven-month-old page written for sole traders (R06 section 3) and is repeated as a lead time in about eight documents; write 'ask the bank; allow up to a month'. (4) Cloudflare's agency terms are 'reported to bar white-label use' at low confidence, and the documents disagree on when to read them (plan and architecture: before registration; this document: before the first customer site; SOP: before the first launch); read them before any deploy tooling is built. Block: S11 until the terms are read; written messages to sole traders until the consent question is checked; any ROT or RUT percentage on a customer site until read at Skatteverket (architecture already says so; make it a build failure).

**RULING.** ACCEPTED. Soften: tax calendar dates -> 'as stated in Skatteverket's decision'; the 35 % drawing -> run Skatteverket's calculator first; bank lead time -> 'ask the bank; allow up to a month'; Cloudflare's agency terms -> read before any deploy tooling is built. Block: S11 until the terms are read; written messages to sole traders until V-001 is settled (owner writes first); any ROT or RUT percentage on a customer site until read at Skatteverket.


## RT-33 [medium] docs/sales/scripts-sv.md

**Issue.** The same texts and tables are kept in two to ten places.

**Detail and suggested fix.** Named duplicates: S14 in full in scripts and SOP section 8; the seven terms in offer-and-pricing (English), S11 and terms outline section 2; objections in playbook section 7 and S3; trade questions in playbook section 5 and S3a; the checkpoint table in plan.md, playbook section 11 and risks section 4; 'What sets WSM apart' in the offer and playbook section 1; S13 and the organisation-number reply in company set-up sections 5-6 and the scripts; reminder and warning in SOP section 10 and S16; the proposal rules in D-41, playbook section 4, compliance B12-B13 with its table, and architecture section 5; the banner text in compliance and architecture; the registration timeline in about ten documents; the start budget in plan.md, company set-up section 8 and SOP section 12. Fix: scripts-sv.md is the only home of Swedish texts, offer-and-pricing.md of prices and the seven terms, plan.md of the checkpoint table, dates and budget; every other document carries a one-line link.

**RULING.** ACCEPTED. One home per text: scripts-sv.md = every Swedish text said or sent to a customer; offer-and-pricing.md = prices, the seven terms in English, the buy-out table; plan.md = the checkpoint table, every dated task, the start budget; delivery-sop.md = the launch checklist; decisions.md = the rules. Every other document carries a one-line link instead of a copy. AMENDED after the closing check: texts sent during delivery stay in delivery-sop.md and website copy in showcase-site-spec.md; each text still has exactly one home.


## RT-34 [medium] docs/risks.md

**Issue.** Sections that are still too long or too abstract for two people starting next week.

**Detail and suggested fix.** risks.md section 2 (26 register rows after the five that matter: cut to ten, drop platform limits and tool-price risks) and section 3 (repeats the finance model's assumption table). architecture.md sections 11, 13 and 14. compliance-checklist.md part A: 20 rows of prose per site, which needs a one-page tick list for launch day. customer-terms-outline.md section 1: 19 clauses with legal questions, in English, when two pages of Swedish are needed. founder-agreement-outline.md: 15 clauses and a valuation formula to settle in two days; reduce to the five that cannot wait (money in, signing and the 500 kr rule, tie-break, leaving, the AB promise) and add the rest within a month. open-questions.md: 50 questions, about 37 due within a week; mark the eight that block the filing and the pilot and park the rest.

**RULING.** ACCEPTED in moderation: risks.md register cut to the ten that matter and no repeat of the finance model's assumptions; compliance part A gets a one-page tick list for launch day; the partnership outline marks the five clauses that cannot wait; architecture scale sections become an appendix.


## RT-35 [medium] progress.md

**Issue.** Dated tasks live in four kinds of place and already disagree.

**Detail and suggested fix.** Dated to-dos are in plan.md Phase 0, progress.md 'Next actions', risks.md 'Next 30 days' and 'Before the checkpoint', and the 'Start here' list of ten documents: about 60 dated lines outside the plan. They already conflict: Q-20 and Q-23 are due 'by 11 December' in risks.md and 'before the checkpoint' in open-questions.md; Q-36 is due 16 December but is written into an agreement due 11 December. With 36 proposals and 50 questions on top, the founders cannot see which list is the checklist, and the first slipped date means editing fifteen files. Fix: dates only in plan.md; 'Start here' lists say what to do first, without dates, and link to the plan; risks.md keeps early signs and limits, no tasks; progress.md lists only what is blocked and what was done.

**RULING.** ACCEPTED. Dated tasks live only in plan.md. 'Start here' lists say what to do first without dates and link to the plan; risks.md keeps early signs and limits, no tasks.


## RT-36 [low] docs/tech/architecture.md

**Issue.** Three small things in the proposal flow that an owner can read as dishonest or intrusive.

**Detail and suggested fix.** (1) The banner on a live level-2 page says 'Inte publicerat', although the page sits on a public address; write 'Syns inte i sökmotorer. Bara ni har länken.' (also in compliance-checklist.md and D-41's wording). (2) Opens are counted per link, which for a sole trader is personal data and feels like being watched if a founder mentions it; add the rule 'never say on a call that a link was opened', or drop the counting until there are customers. (3) S5 sends a link by SMS from an unknown number, which is what owners are told not to tap; send the picture and the name to search for, and the link only when asked.

**RULING.** ACCEPTED (D-41). Banner: say that it is a proposal from WSM, not the business's site, not shown in search engines, and that only they have the link; never 'Inte publicerat'. No open counting until there are customers; never mention on a call that a link was opened. By SMS: the picture and what to search for; a link only on request.


## RT-37 [low] docs/sales/outbound-playbook.md

**Issue.** Nothing covers whether WSM's own cold e-mails will be delivered.

**Detail and suggested fix.** S6 goes from a domain registered in December, with an image attached, to info@ addresses. Neither the playbook nor compliance row B8 mentions the sending domain's own SPF, DKIM and DMARC records, sending by hand in small daily numbers, or a delivery test to the common mailbox providers first. New domains that send attachments tend to land in junk (reviewer's experience, not sourced). Fix: five lines in playbook section 3 and one row in B8; send the first twenty by hand and check where they land before judging the reply rate.

**RULING.** ACCEPTED. Five lines in the playbook and one row in compliance B8 (sending domain's own SPF, DKIM, DMARC; first twenty by hand; check where they land). Mark as reviewer's experience, (unverified).


## RT-38 [low] README.md

**Issue.** Housekeeping errors found on the way.

**Detail and suggested fix.** (1) docs/research/verification-backlog.md did not exist when this review ran, although seven files link to it and ten status lines send readers there (the audit entry dated 10 December in the decision log suggests it is being written; check that it lands). (2) progress.md says the interview had 32 questions; founder-interview.md has 27 rows. (3) README's 'Make calls tomorrow' contradicts the conditions in the playbook. (4) The change log in decisions.md is not in date order (run 2 is listed above run 1). (5) plan.md's 'By 7 Feb' and 'By 7 Mar' are Sundays; use the Fridays. (6) S7 does not repeat that the call is a sales call, though D-24 says 'on every contact'; either add half a sentence or narrow D-24 to first contacts. Several files were being edited by another reviewer between 01:00 and 01:02 UTC; the lines quoted in these findings were re-read after that.

**RULING.** Housekeeping done by the main session, except: S7 must open with the name, WSM and what the earlier contact was about (D-24 as reworded).
