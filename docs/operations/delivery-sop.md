# Delivery SOP: from written yes to live site, to changes, to the end

_Status: v4, 10 December 2026, after research runs 1 and 2 and the red-team review. Items marked (unverified) are on the [verification backlog](../research/verification-backlog.md)._

## Purpose

What the two founders do from a customer's written yes to a live site, through changes and invoices, to the day the customer leaves. Selling before the yes: [outbound playbook](../sales/outbound-playbook.md). Prices and terms: [offer and pricing](../business/offer-and-pricing.md). This is preparation material, not legal or tax advice.

## Start here

1. Before any offer, and before the first invoice: section 3.
2. Before the first launch: section 6, printed.
3. With a written yes in hand: section 1, row by row.
4. Every Friday: section 13.

Dates are in the [plan](../../plan.md), and only there.

Most decisions cited are still proposed (Q-01); [decisions](../decisions.md) wins. "Default" marks this document's own working rule. S-numbers are texts in the [scripts](../sales/scripts-sv.md). R03, R04 and R06 are not fact-checked.

## 1. The flow in one table

Owners follow D-32 (proposed; roles open, Q-02): the Tech lead sends invoices and checks payments. Day 0 is the working day the written yes arrives. Day numbers outside section 2 are defaults.

| Stage | Owner | Day | Done when |
|---|---|---|---|
| Written offer | Sales lead | Within 24 hours of the meeting | S11 sent, terms attached (D-47). The next call, with day and time, was agreed in the meeting and is written into the offer (D-43) |
| Open offer | Sales lead | The agreed time | Each call ends with a yes, a no or a new agreed time (D-43) |
| Written yes | Sales lead | Day 0 | The yes is saved. S12 sent, and S13 while WSM cannot invoice |
| Buyer check | Sales lead | Day 0, before work starts | The firm exists and is active: the company-form look-up in the [playbook](../sales/outbound-playbook.md), section 2, dated. The person may order: the owner or a partner, or the owner confirms in writing (default). If not, no work starts |
| Ready to invoice | Tech lead | Day 0 | Section 3 ticked, or the customer told a period |
| Intake | Sales lead | Sheet day 0; visit by day 3 | Section 4: answers confirmed; photos, logo, logins |
| Domain | Tech lead | Confirmed at the visit; a new one registered by day 5 | In the customer's name (D-11); section 6 |
| Build | Tech lead | Private link by day 7 | Definition of done (section 5) |
| One review round | Tech lead | Corrections within 1 day; approval by day 10 | One written reply approves design and facts: the site is "ready" |
| First invoice | Tech lead | Approval day | One invoice, 10 days to pay (D-09; section 10). The launch call is booked in the same message, as S12 says: the customer or their login is needed at the DNS host |
| Waiting for payment | Tech lead | Bank checked every working day | Site on the private link. Launch steps 1 to 3 done |
| Unpaid first invoice | Tech lead; the Sales lead phones | Reminder 5 days after the due date, a call a week later (defaults); 30 days after the invoice date | Paid, or the private link is removed, the order closed and the customer told in writing (D-09; S16) |
| Launch | Tech lead | Within 1 working day of payment, at the booked call | Section 6. For the first customer the form handler and launch tooling are built from the written yes (D-35) |
| Google profile | Sales lead | Access at the visit; link at launch | Created or reviewed with the owner, who owns it (D-14; section 7) |
| Handover | Sales lead | Launch day | S14 sent, with the last day of the 14 days (D-40) |
| Review request | Sales lead | Three to four weeks after launch | S19, to every customer (D-18) |
| Care | Tech lead | Answer within 2 working days | Request logged, done, confirmed; minutes logged |
| Monthly invoice | Tech lead | Automatic, in advance | Payments matched every Friday |
| Late payment | Tech lead; the Sales lead phones | Days 5, 14, 30, 60 after the due date (D-10) | Paid, or site closed. Domain and e-mail never touched |
| Cancellation, the 14 days, buy-out | Sales lead; the Tech lead refunds, invoices, exports | Confirmed the same day; handover within 5 working days (Q-47 default) | Section 11 |

Restaurants pay before launch like everyone else (D-17).

## 2. Targets

| Target | Number | Status |
|---|---|---|
| Written yes to ready (design approved) | For the first five customers: ready within 10 working days of the yes | [Plan](../../plan.md), Phase 2 |
| Ready to live | When the first invoice is paid | D-09 (proposed) |
| A change request answered | Within 2 working days | Default |
| Builds at once | At most 3, counted from the yes to the approval | Default |

- The count does not stop while WSM waits for the customer. Log who was waited for, and how long.
- After the fifth customer, set the target from the days measured (default).
- Tell the customer a target day, never a guaranteed one.
- A build that has waited 5 working days for the customer is parked and frees its slot.
- A fourth yes gets its order confirmation the same day, with a later start date.
- Log real hours per site. The [finance model](../business/finance-model.md) assumes 10 delivery hours; the first five builds will take more, 20–30 hours each (reviewer's estimate, unverified).

## 3. Ready to invoice (gate, D-09)

No invoice is sent until every box is ticked. Owner: Tech lead. Lead times: [plan](../../plan.md).

- [ ] Organisation number.
- [ ] Approved for F-skatt.
- [ ] Moms registration number.
- [ ] Business bank account in the company's name.
- [ ] Invoicing program chosen after a trial of two; recurring invoices in advance and automatic reminders tried (D-45).
- [ ] Invoice template with every required field ([terms outline](../company/customer-terms-outline.md), section 3; R10 §8), read by both founders.

- **No organisation number, or terms no adviser has read:** no written offer, no order (D-21, D-47). It would probably bind the founders personally (R13 Q18). An owner who wants to buy gets the holding message (S18) and a meeting.
- **Both, but a box is not ticked:** offers and orders, with S13 for the wait. Build and get the approval. No invoice, no payment, no launch (open, Q-38).
- Tell the customer a period ("i februari", _in February_), never a date.
- Never take a payment to a private account or private Swish.
- Emergency bridge: one invoice through an invoicing company, about 4–6 % of the amount (R13 Q8): [company set-up](../company/company-setup-sweden.md), section 6.

## 4. Intake

WSM pre-fills the sheet from public facts only, never the customer's texts, photos or reviews (D-41), and sends it on day 0 with a day and a time for the visit.

1. Vad heter företaget, precis som det ska stå på sidan? Vad gör ni, och för vilka? _Name exactly as it should appear; what you do, for whom._
2. Vilka tjänster eller rätter ska med, och vilka priser vill ni visa? Är priserna inklusive moms? _Services or dishes; prices to show; with or without moms._
3. Vilka öppettider gäller, även på helgdagar och på sommaren? _Opening hours, holidays and summer too._
4. Vilken besöksadress ska stå på sidan? Vilka områden åker ni ut till? _Visiting address; areas you travel to._
5. Vilket nummer ska kunderna ringa? Vart ska meddelanden från kontaktformuläret skickas? _Number to call; where form messages go._
6. Vad vill ni helst att besökaren gör: ringer, bokar, ber om offert, beställer eller kommer förbi? _The one thing a visitor should do._
7. Använder ni något bokningssystem, till exempel Bokadirekt? Tar ni beställningar via Foodora, Wolt eller en egen sida? Klistra gärna in länkarna, även till Instagram och Facebook. _Booking system; ordering pages; links, social accounts too._
8. Har ni en egen domän (webbadress) i dag? Var är den registrerad, i vems namn, och vem har inloggningen? Om inte: vilken adress vill ni ha? _Existing domain: where, in whose name, who has the login; or the address wanted._
9. Har ni mejladresser på domänen, till exempel info@? Vilka, och var läser ni mejlen? _E-mail addresses on the domain; where they are read._
10. Har ni en företagsprofil på Google? Vem kan logga in på den? _Google Business Profile; who can log in._
11. Skicka logotyp och egna bilder, mobilbilder går bra. Vem har tagit bilderna, och har de som syns på dem sagt ja? _Logo and own pictures; who took them; have the people shown agreed?_
12. Frågorna för er bransch (nedan). _The trade questions below._
13. Till sidfoten och fakturan: registrerat företagsnamn, organisationsnummer, momsregistreringsnummer och mejladress för fakturor. _Footer and invoice details._

Question 12, the trade checklist (R03 §3):

- **Trades and cleaning.** Är ni godkända för F-skatt? Hos vilket bolag har ni ansvarsförsäkring? Vilka registreringar eller auktorisationer har ni, till exempel hos Elsäkerhetsverket eller Säker Vatten? Gör ni jobb med ROT- eller RUT-avdrag? _F-skatt; liability insurer; registrations and authorisations; ROT or RUT._
- **Restaurant and café.** Skicka menyn, ett foto går bra. Hur får gäster som är allergiska veta vad rätterna innehåller? _The menu; how guests learn about allergens._
- **Clinic or driving school.** Vilka tillstånd, legitimationer och registreringar har ni, och hos vilken myndighet? Vilken patientförsäkring har ni? Skicka er prislista. _Permits, licences, registrations and the authority; patient insurance; price list._

Rules:

- Never skip 8, 9 and 10: they decide the launch route and the Google step.
- 11: photos need the rights holder's permission, and a person shown must consent (R13 Q15).
- 13: a business site must show these details (R13 Q11). Tell a sole trader first that the organisation number is their personal identity number ([compliance checklist](../company/compliance-checklist.md), A1).
- Check an authorisation in the public register, then write it as text, never as a badge (D-41).
- The customer answers for permits and trade content (D-47).

**The intake visit: 45 minutes on site, in the home area.** Outside it: a video call, and the customer sends photos (default).

1. Facts: read each answer aloud; the owner confirms or corrects. No recording (D-24).
2. Photos and logo: take phone photos of premises, work and people who agree; collect the logo file. Whether photos stay included after the first five customers is open (Q-39).
3. Logins: the owner signs in to Google and to the domain's DNS host while you are there, and adds WSM as a manager of the profile (section 7). Note who holds each login.
4. Domain: agree the address and get the spelling confirmed in writing (section 6).
5. Write the text the same day: "du" to the visitor, short sentences, no superlatives, no promise about rankings (D-14).
6. Guess nothing. Mark a missing fact and ask about it with the preview.
7. Material still missing on day 5: remind, naming it. Build what is confirmed.

## 5. Build

- Start from a kit, always (D-39). Only the first kit exists before the first written yes (D-35): another trade means building a kit first, so name a later target day. If a level-2 page exists, continue on it.
- Scope: one long page or up to about 5 pages (D-14). More is an extra, priced in writing first (D-15).
- Not built: booking, ordering, payments (D-37), a customer login (D-36). A webshop is a separate quote (D-17).
- How: [architecture](../tech/architecture.md).

**Definition of done, before the customer gets the private link:**

- [ ] Every agreed section has real, confirmed content. No placeholder, example image, example price or proposal banner.
- [ ] Facts match the intake sheet, read by the founder who did not write them.
- [ ] The trade's one action (call, book, order, ask for a quote) is one tap from every screen (R03 §1).
- [ ] Checked on a real phone: menu, call button, booking link, map, and a form message that arrives. On the first site the form is tested at launch (D-35).
- [ ] The kit's automated checks pass. Until they exist (D-35), the founder who did not build the site checks it by hand.
- [ ] [Compliance checklist](../company/compliance-checklist.md) A1 to A17 done, or listed as questions for the customer.
- [ ] No AI-generated people, premises, finished work or food (D-41).
- [ ] The private link carries WSM's own no-index header (D-41).

**One review round.** Send the private link with this:

```text
Ämne: Er hemsida är klar att titta på

Hej [Förnamn],

Nu är sidan för [Företag] klar att granska: [länk]. Länken är privat och sidan syns inte på Google.

Stämmer priser, öppettider, adress, telefon och företagsuppgifterna längst ner? Är ni nöjda med designen? Samla allt ni vill ändra i ett mejl.

När allt stämmer svarar ni "Godkänt". Då skickar vi den första fakturan, och när den är betald lägger vi ut sidan på [domän].

Vänliga hälsningar
[signatur]
```

_Ready to review on a private link. Check facts and design; one e-mail with every change. Reply "Godkänt" (approved): we invoice, and the site goes live when paid._

- Before WSM can invoice, use the invoice sentence from S13 instead.
- Save the approval outside git.
- A wish that adds scope is an extra (D-15). It does not hold up the launch.

**Proposal pages until the tooling exists (D-35, D-41).** A level-2 page is deployed by hand. The day the link is sent, set a calendar reminder to delete the page on day 21; delete it the same day on a no. Opens are not counted until WSM has customers, and a founder never mentions that a link was opened.

## 6. Launch

**This is the only launch checklist.** Commands and technical notes: [architecture](../tech/architecture.md), section 6.

Before the first launch: the path is tested once on WSM's own .se domain (D-48; date in the [plan](../../plan.md)), and the insurance decision is taken on the three quotes (D-46).

### The customer keeps their DNS (D-48)

Gate: written approval saved; first invoice paid; [compliance checklist](../company/compliance-checklist.md) part A passed; launch call booked.

1. Know who hosts the DNS and where the mailboxes live (intake questions 8 and 9). Tell the customer in writing not to cancel the old web host until WSM confirms that no e-mail lives there.
2. Save a full copy of the DNS: export or screenshot every record.
3. **Stop if an MX record points at the bare domain itself:** redirecting the bare domain would move the mail too. Offer the name-server route.
4. Send a test e-mail to the customer's address and get a reply.
5. Publish the production build, status live, to the customer's Pages project.
6. Add `www.[domän]` as a custom domain in that project, before step 7. A DNS record created first gives error 522 (R04 §1.3).
7. At the customer's DNS host, add one CNAME record: `www` to the project's `pages.dev` address. The customer does it with WSM on the phone, or gives WSM the login.
8. At the same host, redirect the bare domain to `https://www.[domän]`.
9. Touch nothing else: no mail record (MX, SPF, DKIM, DMARC), no name server, no registrar move.
10. Open four addresses: http and https, with and without `www`. All end at `https://www.[domän]` with a valid certificate.
11. Send the test e-mail again and get a reply. Compare the DNS with step 2: only `www` and the bare domain's web record differ.
12. On a phone, on mobile data: every page, call button, booking link, map, one real form message.
13. Nothing is left from the proposal: banner, example images, no-index header, the proposal page (compliance checklist, A20).
14. Google profile: the website link is the www address and the facts match the site (section 7).
15. Uptime check on; recurring invoice created; S14 sent; hours logged.
16. Day 2 and day 7 after launch: check certificate, mail and redirects again.

- Whether a DNS host's redirect answers on https is untested (V-008). If step 8 or 10 fails: stop, restore the values from step 2, offer the name-server route. If the customer says no: no launch and no promised date (default).
- Nobody knows who controls the domain: stop. The holder recovers the login at the registrar. No launch needs a registrar move (R12 §2.6).

### Moving name servers

Only for a new domain, or with the customer's written yes (D-48). The change starts from an empty zone and copies nothing (R12 §2.6).

1. Copy every record into the new zone first, mail records included.
2. Both founders compare old and new, line by line.
3. Switch on an evening; allow up to 48 hours (R12 §2.6, medium to low confidence).
4. Test e-mail before and after.

### The domain, and who pays (D-14)

- Register a new domain after the written yes and the customer's written confirmation of the spelling, never before; by day 5 (Tech lead).
- Holder: the customer's name, organisation number and own e-mail address. WSM is never the holder (D-11; R13 Q14). A person types a sole trader's organisation number at the registrar: it is a personal identity number (R13 Q3).
- Put a new domain's DNS on Cloudflare, so both addresses work (R04 §13).
- New .se domain: WSM pays the yearly fee, 223–329 kr found (R04 §6).
- Existing domain: the customer keeps paying it. If the DNS host charges for editing records, as Loopia does (R04 §1.3), that is the customer's cost (default).
- **Still open:** which registrar (Loopia's reseller interface can order a domain into the customer's own account, R04 §6); how WSM pays the yearly fee for a domain in the customer's own account; whether that fee is kept back from a 14-day refund (Q-25).

## 7. Google Business Profile

The profile is created or reviewed together with the owner (D-14). How a profile is claimed, verified and shared with a manager, and how long that takes, is (unverified, V-019) until WSM has done one from start to finish ([plan](../../plan.md), Phase 1). Promise the customer no date.

- **Day 0.** Ask who can log in (intake question 10).
- **Intake visit, the owner can log in.** The owner adds WSM's shared account as a manager.
- **Nobody can log in.** The owner asks Google for access. Launch does not wait.
- **No profile.** Create it in the customer's own Google account, with the customer present. Never in WSM's account.
- **Before launch.** Clean up: name, address or service area, phone, opening hours, category and description exactly as on the site; the customer's own pictures only.
- **Launch day.** Set the website link to the www address, and the booking link.

Rules:

- The customer owns the profile. WSM is a manager and removes itself when the agreement ends (Q-47 default).
- WSM promises correct facts, never a ranking (D-14), and never writes or orders a review. The review request and the permission to show the site as an example are two separate questions, put to every customer and tied to no price (D-18).

> Profilen är er och förblir er. Vi behöver bara läggas till som ansvariga, så att vi kan se till att uppgifterna stämmer. Google bestämmer själva hur och när en profil verifieras, så något datum kan vi inte lova.

_The profile stays yours; we only need to be added as managers. Google decides how and when it is verified, so we cannot promise a date._

## 8. Handover

Send the handover message on launch day: S14 in the [scripts](../sales/scripts-sv.md).

- The last day of the 14 days is launch day plus 14 (D-40). Write the date into S14.
- Send its DNS line only when launch steps 4 and 11 were done.
- **Asking for a change:** one e-mail address and one mobile number, the same as in every offer (Q-11 default). A request that arrives any other way is forwarded there the same day.

What is included (D-13):

- **In the 60 minutes a month:** new opening hours, a price or menu update, a swapped photo, a rewritten paragraph.
- **Quoted in writing first (D-15):** a new page, language, design or function; time beyond 60 minutes.
- **Never charged:** WSM's own mistakes; security updates.

## 9. Changes

1. Log the request: date, site, the customer's own words, who takes it.
2. Answer within 2 working days: done, or the day it will be done.
3. Classify it with the list in section 8.
4. Check the minutes used this month. If the change would pass 60: stop and send the text below.
5. Make the change in the site's files (D-36). Copy facts from the message; if it can be read two ways, ask. Prices, menus and allergens are never guessed.
6. Publish. Open the live page on a phone.
7. Tell the customer it is done, with the link.
8. Log the real minutes.

**Logging.** Minutes count per site and calendar month and are not saved up (D-13). WSM's own mistakes are logged but not counted. Review the limit at 10 live sites (R06).

**Past 60 minutes.** Nothing extra is done or invoiced without a written OK. The rate is 750 kr an hour (D-15).

```text
Hej [Förnamn]! Den här månaden är de 60 minuter som ingår redan använda. Den nya ändringen tar ungefär [30] minuter. Välj hur du vill ha det:
1. Vi gör ändringen den [1 mars], när en ny månad börjar. Det kostar inget extra.
2. Vi gör ändringen nu för [375] kr exklusive moms ([468,75] kr inklusive moms).
Hälsningar [Förnamn], WSM
```

_The 60 included minutes are used. 1: on [1 March], free. 2: now, for [375] kr excl. moms ([468.75] kr incl. moms)._

**A weekly lunch menu** uses up the allowance (R03). Default, said at intake:

> En lunchmeny som byts varje vecka äter upp ändringstiden. Vi föreslår ett stående luncherbjudande på sidan – dagar, tider och pris – och en länk till den sida där ni redan lägger ut veckans meny.

_A weekly lunch menu uses up the change time. We suggest a standing lunch offer and a link to where you already post the week's menu._

## 10. Money

Amounts: [offer and pricing](../business/offer-and-pricing.md). Invoice fields: section 3.

| Invoice | Sent | To pay |
|---|---|---|
| First, one invoice: start fee and first month (A), first month (B) or one-off price (C) | The day the design is approved in writing | 10 days; live when paid; order closed if unpaid 30 days after the invoice date (D-09) |
| Monthly fee, A and B; care plan, C after 12 months and after a buy-out (D-12) | Recurring, created on launch day | In advance |
| Extras, and time beyond 60 minutes | After a written OK, when delivered | 10 days (default) |
| Buy-out | On a written request, at that month's price (D-12) | 10 days (default) |
| Credit note | The day a refund is paid (section 11) | — |

- Not decided anywhere: whether months follow the calendar or the launch date. Default: the first, paid month starts on launch day; the recurring invoice starts with month two.
- The first five customers pay the founding price: start fee 2,450 kr on plan A, 10,450 kr on plan C, no discount on plan B (D-18, proposed; Q-12).
- Plan B's first three months on one invoice: open, Q-49. D-09 says the first month.
- Program and payment: D-45 (R06 suggests Spiris, then Fortnox). Automatic reminders on from the first invoice.

**Late payment (D-10).** Days count from the due date (Q-17 default); a weekend step moves to the next working day.

- **Day 5 (default).** Automatic reminder, no fee (WSM's choice).
- **Day 14 (default).** Written warning naming day 30 and day 60. Phone the same day.
- **Day 30.** Both founders check the bank. A neutral page replaces the site: "Sidan är tillfälligt otillgänglig." (_The site is temporarily unavailable._) Notice the same day. Paid later: back the next working day (default).
- **Day 60.** Site closed; the agreement ends; the debt remains. Final notice. Handover as in section 11.

Notes:

- The reminder and the written warning are S16 in the [scripts](../sales/scripts-sv.md).
- What may be charged: [offer and pricing](../business/offer-and-pricing.md) (R13 Q10). The 60 kr reminder fee applies only because it stands in the offer and the terms. From a customer's second late invoice: the statutory 450 kr instead, never both (Q-32 default). Kronofogden: both founders decide.
- The texts name the law, never a percentage: the 2027 reference rate is not set yet.
- No statute covers taking a site down for non-payment. Do it only when the steps stand in the customer's terms.
- An unpaid first invoice follows section 1, not these steps: the site was never live.

## 11. Cancellation, the 14 days and buy-out

| Case | Say | Do |
|---|---|---|
| Before the first invoice is paid (D-40) | S15's variant for it, the same day | Cancelled at no cost. Stop work, remove the private link, close the order; a credit note if an invoice was sent |
| Inside the 14 days, counted from the day the site goes live on the customer's domain (D-40, proposed; open, Q-25) | S15's 14-day variant, the same day | The refund steps below |
| Cancellation (D-08, D-09) | S15, the day the e-mail arrives. Do not argue. Ask why, once | Service to the end of the paid month. Stop the recurring invoice |
| Buy-out (D-12, proposed) | The price in writing, excl. and incl. moms; S15 has the line | Invoice that month's price ([offer and pricing](../business/offer-and-pricing.md)); free on request after 24 paid months. The transfer follows payment. Afterwards: the 295 kr care plan, or the customer moves the site |
| WSM stops offering the service (D-11, proposed; open, Q-53) | In writing | Every plan A and B customer gets the site and its files at no cost |

**A refund inside the 14 days:**

1. Check the date: the last day is launch day plus 14, as written in S14.
2. The same day: confirm, stop the recurring invoice, take the site down.
3. Tech lead: issue a credit note for every invoice paid and pay everything back, moms included, within 10 days (default). How the credit note and its moms are booked is (unverified, V-005): ask an accountant before the first one.
4. Design and code stay with WSM; a domain registered for the customer stays theirs (Q-25 default). Hand over as for everyone who leaves.
5. Record the reason. This customer does not count as paying at the checkpoint (D-06).

**Handed over within 5 working days (Q-47 default):**

- **Everyone who leaves, non-payers included:** WSM removed from the Google profile. The DNS records as they stand and, for a domain WSM registered, the login or transfer code. Their own texts, photos and logo, on request.
- **Plan C, a buy-out, 24 paid months, or WSM stopping the service:** also the transfer of rights (D-47), signed with BankID (35–49 kr a document incl. moms, R06 §6), and an export of the finished site with content and images (Q-31 default).
- **Plan A or B without a buy-out:** not the design or the code (D-11).

How:

- Ask the registrar for a .se transfer code the day the cancellation arrives: it has five working days to release it (R13 Q14).
- In an export, replace the contact form with an e-mail link: the form runs on WSM's shared handler (D-35).
- Tell the customer in writing which record and redirect to remove. Mail records stay untouched.

**Deleted:**

- The live site and the private link: the day the service ends.
- WSM's access (Google profile, DNS or registrar logins, uptime monitor): within the 5 working days.
- WSM's copy of the site, and material the customer sent: after 90 days (default, not decided).
- Offer, written yes, order confirmation, approval and invoices are kept with the bookkeeping; for how long is (unverified).

## 12. Tools

Tool costs: the start budget in the [plan](../../plan.md). The [finance model](../business/finance-model.md)'s 3,000 kr a month for fixed costs holds only with the cheaper AI plans (R04 §8; D-34).

## 13. The Friday review

Part of the 30-minute Friday review in the [playbook](../sales/outbound-playbook.md), section 9.

- Builds between yes and approval, and who each waits for: at most 3.
- Open offers: each has an agreed next call (D-43).
- Working days from yes to ready, and hours used, per site approved this week: 10 days for the first five customers; the model assumes 10 hours.
- Sites ready and waiting, for WSM's registration or for payment: each customer told a period. An unpaid first invoice closes the order 30 days after the invoice date (D-09).
- Open change requests, and the oldest unanswered: 2 working days.
- Minutes per site this month, and the average per live site: 60 per site; the finance model assumes 20.
- Overdue invoices, with day count, next step and date: day 30 and day 60 confirmed by both.
- Refunds and cancellations: reason recorded; credit note issued.
- Google profiles pending: each has an owner.
- Live proposal pages: each has its day-21 reminder (D-41).
- Review requests due: sent (D-18).

**The one decision:** which friction from this week becomes a fix in a kit, a checklist or a text next week. The same manual fix on three sites is kit work.

Numbers go into [`progress.md`](../../progress.md).
