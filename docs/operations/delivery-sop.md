# Delivery SOP: from lead to live site to cancellation

_Status: Draft v2, 9 December 2026, updated after research run 1 (R10-R13). Items still marked (unverified) are on the verification backlog._

## Purpose

The standard procedure for one business in WSM's hands: from a row in the lead list, through the
written yes, the build and the launch, to monthly care, unpaid invoices and the day the customer
leaves. Each stage has an owner, a target time, a definition of done, and the checklists and Swedish
texts it needs. This is preparation material, not legal or tax advice.

> **Start here**
> 1. This week: answer the founder questions at the end of section 13.
> 2. By 11 January 2027: intake sheet, invoice template (section 9), launch checklist and S14 ready.
> 3. No order confirmation before the organisation number (about 30 December 2026) and the terms.
> 4. No invoice before F-skatt and the moms number (mid-January to mid-February 2027).
> 5. No launch before the first invoice is paid and the insurance is in force (D-46).
> 6. With a written yes in hand: follow the table in section 1 from row 8, one row at a time.
> 7. Every Friday: the 15-minute review in section 12.

**How to read the labels**

- **D-xx** points to the [decision log](../decisions.md), which wins over this document. Many of the
  rows used here are *Proposed*, not yet confirmed by the founders. That includes D-40 to D-49.
- **CT-, CC-, T-** point to proposals in the
  [customer terms outline](../company/customer-terms-outline.md), the
  [compliance checklist](../company/compliance-checklist.md) and the
  [architecture](../tech/architecture.md). P-numbers exist in two documents, so they are always
  written as "playbook P-16" or "company set-up P-5". None of these is confirmed either.
- **OP-n** marks a choice this document makes that the decision log does not make. Each one is a
  **Proposed** working default and is listed in [section 13](#13-new-proposals-in-this-document).
- Research is cited as (R08) or (R12 section 2.6), and a checked legal or tax fact as (R13 Q10).
  R10, R11 and R12 were fact-checked on 9 December 2026. HIGH, MEDIUM and LOW are the reports' own
  confidence labels. Every figure was read from a search extract, so re-check it on the live page
  before it is quoted to a customer.
- **S1–S15** are the texts in [`scripts-sv.md`](../sales/scripts-sv.md) and use its placeholders
  (`[Förnamn]`, `[Företag]`, `[domän]`, `[telefonnummer]`, `[e-postadress]`). **M1–M12** are new
  Swedish texts written in this document (OP-15). Every Swedish text is followed by an English
  gloss in italics.
- Commands such as `pnpm check:site` and `tools/dns-snapshot` are planned in the architecture
  (its milestones M0 to M4, written here as "milestone M4") and do not exist yet. Until a command
  exists, do the step by hand and note it in the time log.

---

## 1. The flow in one table

"Owner" is the founder who answers for the stage working and for its number (D-32). The work on one
business is done by the founder whose lead or customer it is, named in the CRM field "Owner" and in
the order confirmation as the customer's contact (D-31).

| # | Stage | Owner | Target time | Done when |
|---|---|---|---|---|
| 1 | Lead | Sales lead | Next week's batch of 31 leads and 6 reserves is picked every Friday ([playbook](../sales/outbound-playbook.md), section 8) | The business has a row in the CRM, outside git (D-26), tagged with its company form and with where each contact detail came from (D-42). It is not on the do-not-contact list |
| 2 | Qualify | Sales lead | 5 minutes per lead | A visible gap and a score (highest 7) are recorded (playbook, section 2). The company form has set the channel (D-25). A sole trader's firm is checked as active (D-42). No visible gap: no design time |
| 3 | Design level 1 | Sales lead (image tool and kits: Tech lead) | 10 minutes (D-20) | An image with the proposal banner is saved next to the CRM and linked from the row. It holds no photo, logo file or review text from the business (D-41). In the first 100 approaches, 50 get an image and 50 get none (D-44) |
| 4 | Contact | Sales lead | First contact within 2 working days of the design; a promised email within the hour; at most four contacts in 14 days, on days 0, 2, 5–7 and 14, then stop (D-43) | The approach is counted and its outcome logged. A sole trader was phoned first and got nothing in writing before a logged yes; a company was emailed only at its general address (D-25). The owner was told who is calling, that it is a sales call and where the details came from (D-24, D-42). The call was not recorded (D-24). A no puts the business on the do-not-contact list the same day, for all channels (D-42) |
| 5 | Design level 2 | Sales lead (private-link host: Tech lead) | 45 minutes (D-20), before the meeting, for owners who reply and for the best-scored tenth | A live one-page demo is on a private link with the proposal banner. It is not indexed and its forms do not work. It is deleted 21 days after it was sent if the owner has not replied (D-41) |
| 6 | Meeting | Sales lead | 15 minutes promised, 30 set aside, in the fixed slots (S13) | The owner has scrolled the demo on their own phone and heard the price and the seven terms. No decision was asked for (D-24) |
| 7 | Written offer | Sales lead | The same day as the meeting (S11) | The offer email is sent with the three plans excl. and incl. moms (D-49), the seven terms and a validity date. Follow-ups are booked for day 3 and day 7 |
| 8 | Written yes and order confirmation | Sales lead | S12 the same day the written yes arrives, once WSM has an organisation number (D-09, D-24) | The customer's own written yes is on file. Plan B: the credit check is done (D-45). S12 is sent with plan, prices excl. and incl. moms, extras, pages, start date, target date and the last day of the 14 days as a date (D-40). The terms with the data-processing agreement are linked. CRM stage Won; site status `build` |
| 9 | Intake | Sales lead | Pre-filled sheet sent on day 0; 10-minute call by the end of working day 1 | All 12 answers are confirmed or marked missing; logo and photos are in, or the photo decision is made; the domain and email situation is known; the rights confirmation is received |
| 10 | Build | Tech lead | Preview to the customer by the end of working day 2 | The site meets the "ready for review" column in [section 4](#4-build-and-review) |
| 11 | One review round | Tech lead | Corrections within 1 working day of the feedback | The customer has approved the design and the facts in one written reply (CC-7) |
| 12 | Invoice: start fee, first month or one-off | Sales lead | The same day as the approval, once WSM has F-skatt and a moms number; payment within 10 days (Proposed, OP-10) | The invoice is sent from the bookkeeping program (D-45) with every field in [section 9](#9-money), and the due date is in the CRM. Paid means the money is visible in WSM's account (D-09, D-17) |
| 13 | Launch | Tech lead | Within 1 working day of the payment | The launch checklist in [section 5](#5-launch) is complete and the site is `live` on the customer's domain. Only the website records in the DNS were changed, and a test email was sent before and after (D-48) |
| 14 | Google Business Profile | Sales lead | Access requested on day 0; website link on launch day; complete within 5 working days of launch | The customer is the profile's primary owner and WSM a manager; name, address, phone and hours match the site; the link points to the new site (D-14) |
| 15 | Handover | Sales lead | Launch day | S14 is sent. The customer knows the one address and the one number. CRM stage Live. The day-2, day-7 and day-14 checks are in the calendar |
| 16 | Care | Tech lead | A reply within 2 working days; a small change received before 15:00 live the same day (internal target, T-18); a health check every month | Every request is logged, done, confirmed to the customer and timed (D-13). Every live site is checked once a month |
| 17 | Monthly invoice | Sales lead | Sent around the 15th for the coming month, due on the last day of the month (D-09, D-45, CT-4) | The recurring invoice runs from launch. Payments are matched every week |
| 18 | Non-payment | Sales lead (pause and close carried out by the Tech lead) | Free reminder on day 5; written warning on day 14, with late interest and the 60 kr reminder fee; offline on day 30; closed on day 60 after the due date (D-10, D-45, CT-5) | The invoice is paid, or the site is closed and the agreement ended. The domain and email were never touched |
| 19 | Change of mind, cancellation or buy-out | Sales lead (offboarding and export: Tech lead) | Confirmation the same day (S15, or its 14-day variant). Inside the 14 days everything paid is refunded (D-40). After them: service to the end of the paid month (D-08, D-09); a handover package within 10 working days (D-12, CT-8) | The site is offline or handed over, the web records are cleaned up, WSM's access is removed, data is deleted on schedule and the reason is recorded |

Stages 1 to 7 are run from the [outbound playbook](../sales/outbound-playbook.md) and the
[Swedish scripts](../sales/scripts-sv.md). This document adds detail from stage 8.

### Dates that decide what can be delivered

A handelsbolag does not exist until it is registered, so it cannot sign or invoice before that
(R13 Q4, Q8). The dates assume that the application is filed and paid by Friday 11 December 2026
(D-29).

| Date | What happens | What it means for delivery |
|---|---|---|
| By Wednesday 23 December 2026 | Pilot batch: 30 phone calls only, said openly to come from a newly started company (D-21) | A written yes from the pilot is thanked and logged. No S12 and no invoice. Intake and build go ahead on the preview link |
| About 30 December 2026 | Organisation number: about 12 working days at Bolagsverket, longer around year-end (R13 Q4) | S12 can be sent, with the last day of the 14 days. The bank account and the insurance are applied for the same day ([company set-up](../company/company-setup-sweden.md)) |
| Friday 1 January 2027 | The reference rate behind late interest is set anew for the first half of 2027 (R13 Q10) | The 10 % applies only through 31 December 2026. Check the rate before a percentage is quoted anywhere |
| Monday 11 January 2027 | Full-pace outreach starts (D-21) | The limit of three builds starts to matter (OP-2) |
| Friday 15 January 2027 | A government inquiry on telephone sales reports. It is framed around consumers (R13 Q2) | Read whether it touches calls to businesses, written confirmation or withdrawal. If it does, S12 and the 14-day routine are re-read |
| Mid-January to mid-February 2027 | F-skatt and the moms number: 2–6 weeks after the organisation number (R13 Q4) | **Nothing can be invoiced before this.** The first invoice is late January or February 2027. A site goes live only when its first invoice is paid (D-09), so no customer site is live on its domain before then |
| Friday 9 April 2027 | Checkpoint (D-06) | A paying customer is a written yes plus a first invoice paid, with the 14 days not used (playbook P-12, proposed) |

Rules until the numbers exist:

- **A written yes before the organisation number** is answered with the text in company set-up
  ("To a customer who says yes before WSM can invoice"). S12 is never sent with an empty supplier
  line (playbook P-20). The 14 days are then counted from the order confirmation (CT-2). Who is
  bound by a yes given before the company is registered is (unverified).
- **A design approved before F-skatt and the moms number** waits for its invoice, and the site
  stays on the preview link. Tell the customer a period, never a date. The emergency alternative,
  one invoice through an invoicing company for about 4–6 % of the amount (R13 Q8), is used only
  under the conditions in company set-up P-4: a one-off amount, at most two invoices, both founders
  agree.
- **Never a deposit** to a private account or by private Swish (company set-up).
- Company set-up counts on no customer payment before mid-February 2027 (its P-5). The
  [plan](../../plan.md) has the first paying customer and the first live site by 7 February 2027.
  That holds only if F-skatt comes at the early end of the range and the bank account is open. The
  Friday review tracks which one gives.

---

## 2. Targets and the work-in-progress limit

| Target | Number | How it is measured | Status |
|---|---|---|---|
| Written yes to live | **5 working days** of WSM's own time | CRM dates: written yes, preview sent, approved, paid, live | plan.md milestone M3; G3 in the architecture; R12 section 2.6. The clock rule is OP-1 |
| The same, including waiting | More than 14 calendar days is bad | Live date minus written-yes date | Playbook P-16 |
| Change requests answered | **Within 2 working days** | Changes tab: date in, date of first reply | CT-11; OP-1 |
| Small change, received before 15:00 | Live the same working day | Changes tab | Internal target, T-18 |
| A site that is down | Worked on the same working day | Monitor alert time, time of fix | CT-11 |
| Builds in progress | **At most 3 at once** | Builds tab | OP-2 |

### The five-day clock — Proposed, OP-1

- Day 0 is the working day the written yes arrives. A yes after 15:00 counts from the next working
  day. The 14 days in D-40 are calendar days from the date of the written yes, whatever the hour.
- The clock runs while WSM has the next move. It stops while WSM waits for the customer: for intake
  answers after the call has been offered, for the approval, and for the payment.
- **Waiting for WSM's own registration is a third state.** The days between an approval and the day
  WSM can invoice are logged as "waiting for registration". They are neither delivery days nor the
  customer's days, and the calendar-day number above will be bad for the first customers because of
  them.
- The build starts at once, although a new customer has 14 days to change their mind. A built site
  and a refunded start fee is the cost that D-40 accepts.
- The customer is told a target date, never a guaranteed one (terms outline, clause 2). The
  [website specification](../tech/showcase-site-spec.md) words it as "five working days from your
  yes, if we get the material in time" (its W-7, also a proposal) and leaves the sentence out until
  WSM can invoice.
- Two dates are added to the CRM fields in the playbook: "intake complete" and "preview sent".
  Without them WSM's days cannot be told apart from the customer's.

R12's timetable from yes to live, and where this procedure puts each step:

| R12 section 2.6 | This procedure |
|---|---|
| Day 0: written yes by email to the offer and the terms. Intake: ten questions and photo upload from the phone, 15 minutes, on a call if needed | Working day 0–1: S12 with the pre-filled sheet of 12 questions; a 10-minute call by the end of working day 1. Two questions more than R12, because the domain and the email decide the launch route |
| Day 1–3: the full site is built from the level 2 draft; the owner approves; invoice as in D-09 | Working days 1–4: build; preview by the end of day 2; one review round; written approval; invoice the same day |
| Day 3–5: domain connected; site live; Google profile linked | Working day 5 on WSM's clock: launch within 1 working day of the payment; Google profile link on launch day |

R12's days include no waiting for payment. In this procedure the clock stops for it, so the calendar
time is longer, as the example shows.

Example. An invented salon, "Salong Exempel", on plan A (Start + månad), with a level 2 demo
already made. WSM has its organisation number, F-skatt and moms number:

| Working day | Date | What happens | Who | Clock |
|---|---|---|---|---|
| 0 | Monday 15 February 2027 | Written yes arrives. S12 goes out the same day with the pre-filled intake sheet, a time for the call and the last day of the 14 days: Monday 1 March. Site status `build`. Access to the Google profile is requested. The domain question is settled or the registration is started | Sales lead | Runs |
| 1 | Tuesday 16 February | 10-minute intake call. Logo and photos arrive. WSM writes the text | Sales lead | Runs |
| 1–2 | Tuesday–Wednesday | Build from the starter kit; "ready for review" checks | Tech lead | Runs |
| 2 | Wednesday 17 February | Preview link and open questions sent (M2) | Customer's contact | Stops |
| 3 | Thursday 18 February | Feedback arrives in one message. Corrections the same or the next working day | Tech lead | Runs |
| 4 | Friday 19 February | Written approval. First invoice the same day, due Monday 1 March. DNS snapshot taken, time-to-live lowered | Sales lead, Tech lead | Stops |
| — | Tuesday 23 February | The payment is visible in the account | Sales lead | Runs |
| 5 | Wednesday 24 February | Launch checklist, Google profile link, handover message S14. The launch is inside the 14 days, so S14 carries the 14-day line | Tech lead, Sales lead | Done |

Nine calendar days from the yes to the live site, and five working days on WSM's clock. The same
example is used for the invoices in [section 9](#9-money) and for the change of mind in
[section 10](#10-cancellation-buy-out-and-offboarding).

### At most three builds in progress — Proposed, OP-2

- A build is "in progress" from the written yes until the site is live.
- When three are in progress, the next customer still gets S12 the same day, with a later start
  date. Line for S12:

  > Vi har flera sidor på gång just nu. Vi börjar med er sida den [datum], och vårt mål är att den
  > är klar att granska den [datum].

  _We have several sites under way right now. We start on yours on [date], and our aim is that it
  is ready for you to review on [date]._

- A build that has waited for the customer for more than 5 working days is **parked**: it frees its
  slot and gets a new start date when the customer comes back. A build that waits only for WSM's
  registration is parked in the same way.
- A build that is parked for 30 days after two reminders may be cancelled at no cost to either side
  (terms outline, clause 2). Both founders decide.
- Why three: delivery is planned at 10 hours per customer, 7 of them the Tech lead's
  ([finance model](../business/finance-model.md); playbook, section 8). Three builds are about 21
  Tech lead hours, roughly one week of build blocks in the playbook's timetable. A fourth would
  eat call blocks, which the playbook forbids.

### How the 10 delivery hours are spent — Proposed, OP-3

| Work | Hours | Who (playbook, section 8) |
|---|---|---|
| Meeting and written offer | 1.0 | Sales lead |
| Intake call and writing the text | 1.25 | Sales lead |
| Google Business Profile | 0.75 | Sales lead |
| Build from the kit | 4.0 | Tech lead |
| Corrections after the review round | 1.0 | Tech lead |
| Compliance checklist, part A | 0.5 | Tech lead |
| Launch, including DNS and the checks on days 2, 7 and 14 | 1.5 | Tech lead |
| **Total** | **10.0** | Sales lead 3, Tech lead 7 |

Log the real minutes per site from the first customer. After five customers the table is replaced
by measured numbers (finance model, "Replace with real data after").

---

## 3. Written yes, onboarding and intake

### The day the written yes arrives

- [ ] The yes is the customer's own words, in writing, in reply to S11 (D-24). A yes on the phone
      or in a meeting is answered with S11, and WSM waits for the written reply.
- [ ] WSM has an organisation number. If not, see the rules in
      [section 1](#dates-that-decide-what-can-be-delivered).
- [ ] **Plan B: the credit check comes first** (D-45). Price indications: a UC company report
      through SEB's internet bank 159 kr, or 39 kr for the mini version, excl. moms (HIGH);
      Creditsafe gives one free report on a company of your choice (HIGH) (R11 section 5.5). If the
      report shows payment remarks or debts, both founders decide; the default is to offer plan A
      or C, where the first invoice is paid before launch — Proposed, OP-16. A credit report on a
      sole trader is a report on a person; what the owner must be told is (unverified).
- [ ] **S12 goes out the same day** with: the plan and every price excl. and incl. moms (D-49);
      the seven terms; **the last day of the 14 days as a date**, which is the day of the written
      yes plus 14 days (D-40), or the day of S12 plus 14 days when S12 goes out later (CT-2); the
      late-payment line; the start date and the target date (OP-2); the link to the terms.
- [ ] **The data-processing agreement is accepted with the order** (compliance checklist, A3.6).
      GDPR article 28 calls for a written agreement when WSM hosts a form for a customer (R10
      section 9, MEDIUM). It is the appendix to the general terms (terms outline, clause 13a) and
      lists WSM's sub-processors. S12 names the terms but not the appendix. Line to add to S12 —
      Proposed, OP-16:

  > Till villkoren hör ett personuppgiftsbiträdesavtal. Det gäller de meddelanden som besökare
  > skickar via hemsidans kontaktformulär: [länk]

  _The terms include a data-processing agreement. It covers the messages that visitors send
  through the website's contact form: [link]_

- [ ] Plan C: the customer is told that the written transfer of the design and code comes when the
      one-off price is paid (D-47; the line is in S12).
- [ ] Founding customer: the halved start fee and what the customer gives in return are in S12
      (D-18).
- [ ] CRM: written-yes date, last day of the 14 days, plan, credit check, stage Won. The last day
      of the 14 days is in the calendar.
- [ ] `pnpm new-site <slug>`: site status `build`. The build has a slot or a later start date
      (OP-2).
- [ ] The customer folder exists ([section 11](#11-tool-stack-for-two-people-on-a-small-budget)),
      with the offer, the written yes and S12 in `1-avtal/`.
- [ ] The intake sheet is pre-filled and attached to S12, with a time for the call.
- [ ] Access to the Google profile is requested ([section 6](#6-google-business-profile)).

What happens when a customer uses the 14 days is in
[section 10](#10-cancellation-buy-out-and-offboarding).

Before the first S12 is sent at all, the general terms must exist with the three clauses in D-47:
WSM may transfer the agreement to a company that takes over the business, plan C and buy-outs
include a written transfer of rights, and WSM's liability is capped. The list is in the terms
outline, "Before the first order confirmation is sent".

### How the intake works — Proposed, OP-4

Waiting for text and photos is the usual reason a small website is late. That is general
experience, not a researched figure (unverified); WSM's own time log will show it after five
customers. The intake is built so that the owner never has to write anything.

1. **WSM fills in the sheet first.** From public information (the Google profile, the booking page,
   the social accounts), the level 2 demo and the notes from the meeting. Facts only. Texts, photos
   and reviews are never copied (D-41).
2. **The sheet goes out with S12 on day 0**, with a time for a call.
3. **A 10-minute call** by the end of working day 1. The founder reads what is filled in; the owner
   says yes or corrects it. Answers are typed during the call. The call is not recorded (D-24).
4. **WSM writes all the text.** The owner confirms it on the preview, in writing (CC-7).
5. **Nothing is guessed.** A fact that is missing is marked `[[KOLLA: …]]` and asked about with the
   preview. A section with no confirmed content is left out. Not one sentence comes from the model's
   own idea of the business (architecture, section 8).
6. **Only what will be published goes into the repository.** The intake email stays in the mailbox.
   It is never pasted whole into an AI session.

### The intake sheet

Introduction at the top of the sheet:

> **Underlag till hemsidan för [Företag]**
>
> Vi har fyllt i det vi redan vet – från [er Google-profil, er bokningssida och vårt möte]. Rätta
> det som är fel och fyll i det som saknas. Korta svar räcker, texten skriver vi.
>
> Enklast är att ta det på telefon. Jag ringer dig [dag] kl. [tid], och det tar ungefär tio minuter.
> Vill du hellre svara skriftligt går det bra att svara direkt i mejlet.

_Material for the website for [Company]. We have filled in what we already know – from [your Google
profile, your booking page and our meeting]. Correct what is wrong and fill in what is missing.
Short answers are enough; we write the text. The easiest way is by phone. I will call you on [day]
at [time], and it takes about ten minutes. If you would rather answer in writing, just reply to the
email._

| # | Swedish | English gloss | Pre-fill from, and why we ask |
|---|---|---|---|
| 1 | **Företaget.** Vad heter ni, precis som det ska stå på hemsidan? Vad gör ni, och för vilka? Två–tre meningar räcker. | _The business. What are you called, exactly as it should appear on the website? What do you do, and for whom? Two or three sentences are enough._ | Name from the Google profile. The description becomes the first paragraph |
| 2 | **Tjänster och priser.** Vilka tjänster eller produkter ska vara med? Skriv priserna om ni vill visa dem, och ange om de är inklusive moms. | _Services and prices. Which services or products should be on the site? Give the prices if you want to show them, and say whether they include moms._ | Booking page or current price list, as examples to confirm. Restaurants: ask for the menu (a photo is fine) and how guests are told about allergens. WSM never fills in allergens (compliance checklist, A9.3) |
| 3 | **Öppettider.** Vilka öppettider gäller? Har ni andra tider på helgdagar eller på sommaren? | _Opening hours. What are your opening hours? Are they different on public holidays or in the summer?_ | Google profile. Public listings are often out of date |
| 4 | **Adress.** Vilken besöksadress ska stå på sidan? Om ni åker ut till kunderna: vilka områden jobbar ni i? | _Address. Which visiting address should be on the site? If you travel to your customers: which areas do you work in?_ | Google profile. The areas go into the text and the structured data |
| 5 | **Telefon och mejl.** Vilket nummer ska kunderna ringa? Till vilken mejladress ska meddelanden från hemsidans kontaktformulär skickas? | _Phone and email. Which number should customers call? Which email address should messages from the site's contact form go to?_ | The number the business publishes. The form address may be one that is not shown on the site |
| 6 | **Bokning och beställning.** Använder ni ett bokningssystem, till exempel Bokadirekt? Tar ni emot beställningar via Foodora, Wolt eller en egen sida? Klistra gärna in länkarna. | _Booking and ordering. Do you use a booking system, for example Bokadirekt? Do you take orders through Foodora, Wolt or a page of your own? Please paste the links._ | Their existing links. WSM links to these and never builds booking or ordering (D-37) |
| 7 | **Sociala medier och Google.** Vilka konton har ni – Instagram, Facebook, annat? Har ni en företagsprofil på Google, och vem kan logga in på den? | _Social media and Google. Which accounts do you have – Instagram, Facebook, others? Do you have a business profile on Google, and who can log in to it?_ | Public profiles. The login question starts stage 14 on day 0 |
| 8 | **Domän.** Har ni en domän i dag, alltså en egen webbadress som slutar på .se eller .com? Var är den registrerad, och vem har inloggningen? Om ni inte har någon: vilken adress skulle ni vilja ha? | _Domain. Do you have a domain today, that is, a web address of your own ending in .se or .com? Where is it registered, and who has the login? If you have none: which address would you like?_ | Decides the launch route. The domain is always in the customer's name (D-11) |
| 9 | **Mejladresser.** Har ni mejladresser på er egen domän – sådana som börjar med till exempel info@ eller bokning@? Vilka, och var läser ni mejlen? Det här är viktigt – vi ska inte röra er mejl när hemsidan byts. | _Email addresses. Do you have email addresses on your own domain – ones that start with, for example, info@ or bokning@? Which ones, and where do you read the email? This is important – we must not touch your email when the website is replaced._ | The single most important answer for the launch rule (D-48) and the DNS change in section 5 |
| 10 | **Bilder och logotyp.** Har ni en logotyp och egna bilder på lokalen, på er själva eller på jobb ni har gjort? Skicka det ni har, mobilbilder går bra. Vem har tagit bilderna? | _Pictures and logo. Do you have a logo and pictures of your own of the premises, of yourselves or of jobs you have done? Send what you have; phone pictures are fine. Who took the pictures?_ | Nothing is pre-filled: the proposal held no logo and no photo of theirs (D-41). "Who took them" is the rights question (compliance checklist, A7) |
| 11 | **Vad ska besökaren göra?** Vad vill ni helst att den som hittar sidan gör: bokar tid, ringer, skickar en förfrågan, beställer eller kommer förbi? Välj det viktigaste. | _What should the visitor do? What would you most like someone who finds the site to do: book a time, call, send an enquiry, order or come by? Choose the most important one._ | Decides the main button on every page |
| 12 | **Något vi ska undvika?** Finns det något som inte får stå på sidan – tjänster ni har slutat med, priser ni inte vill visa, ord ni inte använder? Behöver er verksamhet tillstånd, och vilken myndighet har tillsyn över er? | _Anything we should avoid? Is there anything that must not be on the site – services you have stopped offering, prices you do not want to show, words you do not use? Does your business need a permit, and which authority supervises you?_ | The permit question is A11.1 in the compliance checklist. The licensing authority is one of the details a business website must show where there is one (R13 Q11) |

Closing block of the sheet:

> **Till sist – uppgifter till sidfoten och fakturan**
>
> - Företagets registrerade namn:
> - Organisationsnummer:
> - Momsregistreringsnummer:
> - Mejladress för fakturor:
>
> Jag intygar att [Företag] har rätt att använda de bilder, texter och logotyper som vi skickar till
> WSM, och att de personer som syns på bilderna har sagt ja till att vara med på webbplatsen.
>
> Namn och datum:

_Finally – details for the footer and the invoice: the business's registered name, organisation
number, moms registration number, email address for invoices. — I confirm that [Company] has the
right to use the pictures, texts and logos that we send to WSM, and that the people who appear in
the pictures have agreed to be on the website. — Name and date._

The confirmation sentence is the one in the compliance checklist (A7.1). A picture of an
identifiable person used in advertising needs that person's consent (R13 Q15). A business website
must show the firm's name, address and email address and, where the firm has them, its organisation
number, moms registration number and licensing authority (R13 Q11); the details are in the
checklist's part A1.

### The 10-minute call

> Hej [Förnamn], det är [Förnamn] på WSM. Passar det att ta frågorna till hemsidan nu? Jag har
> fyllt i det mesta, så du behöver mest säga om det stämmer.

_Hi [Name], it's [First name] at WSM. Is now a good time for the questions about the website? I have
filled in most of it, so you mostly need to say whether it is right._

- Go through the questions in order. Questions 8 and 9 are never skipped. If the owner has email on
  the domain, say the launch rule in the words of S13: _"Då rör vi bara det som styr hemsidan. Er
  mejl och er domän ändrar vi inte, och vi testar mejlen före och efter."_ (_Then we only touch
  what controls the website. We don't change your email or your domain, and we test the email
  before and after._)
- To a sole trader, say this before the details are published (compliance checklist, A1.4):

  > Du har enskild firma. Då är organisationsnumret samma som ditt personnummer, och det syns om vi
  > skriver ut det på hemsidan. Vi går igenom vad som behöver stå med innan sidan publiceras.

  _You are a sole trader. Then the organisation number is the same as your personal identity
  number, and it shows if we print it on the website. We will go through what has to be there
  before the site is published._

  A sole trader's organisation number is the personal identity number, and it is personal data
  (R13 Q3). Whether the law obliges a sole trader to publish it on the site is (unverified).
- End by saying when the preview comes and that one reply with everything to change is what you
  need back.

### When the material does not come

| When | Step | Text |
|---|---|---|
| Working day 1 | The call. If nobody answers: one SMS with two new times | — |
| Working day 3 | Reminder naming exactly what is missing | M1 |
| Working day 4 | Build what is confirmed and send the preview with the gaps listed | M2 |
| Working day 6 | Five working days of waiting: the build is parked and frees its slot (OP-2). Second reminder, by phone | — |
| Day 30 | Two reminders and no answer: both founders decide whether to cancel the order (terms outline, clause 2) | — |

**M1. Intake reminder**

```text
Hej [Förnamn]! Vi är redo att bygga klart er sida men saknar fortfarande [öppettiderna och priserna]. Kan du svara på det här mejlet, eller ska jag ringa dig i morgon förmiddag? Hälsningar [Förnamn], WSM
```

_Hi [Name]! We are ready to finish your site but are still missing [the opening hours and the
prices]. Can you reply to this email, or shall I call you tomorrow morning? Regards, [Name], WSM_

### Photos

| The customer has | What WSM does |
|---|---|
| Good pictures of their own | Uses them, after the rights questions in the compliance checklist (A7) |
| Phone pictures only | Uses the best ones, cropped and lightened. A real picture of the business is worth more than a stock picture |
| Nothing usable | Offers the photo session. If the answer is no: fewer pictures, and licensed stock that does not pretend to show this business |

Never: AI pictures of the premises, the staff, the food or the results (CC-5), or pictures taken
from the customer's Instagram before the customer has confirmed that they are theirs (compliance
checklist, A7.3). A photograph may not be used without the rights holder's permission, and a Swedish
court fined a man for publishing a photo taken from Instagram (R13 Q15).

The photo session is a paid extra at 1,900 kr, 2,375 kr incl. moms (D-15). Scope — Proposed, OP-5:
up to 60 minutes on site in Tyresö or a neighbouring area, 15 to 20 edited pictures, booked for a
time when the premises look their best. People in the pictures have agreed, and the customer
confirms it (CC-12).

> Saknar ni bra bilder? Vi kan komma förbi och fotografera hos er. Det kostar 1 900 kr exklusive
> moms (2 375 kr inklusive moms). [Bilderna får ni använda fritt, även i annan marknadsföring.]

_Short of good pictures? We can come by and photograph at your premises. It costs 1,900 kr
excluding moms (2,375 kr including moms). [You may use the pictures freely, in other marketing
too.]_

The sentence in brackets depends on CT-19 and is used only when the founders have confirmed it.
Copyright in the pictures arises with the founder who takes them and passes only by agreement (R10
section 8), so the right has to be written down.

---

## 4. Build and review

### Starting point

- **A starter kit, always** (D-39): salon, restaurant or trades. If a level 2 demo exists, the
  build continues on it: `pnpm new-site <slug>` turns the prospect file into `sites/<slug>/` with
  the status `build`, and nothing is rebuilt (architecture, section 4). The private link stays the
  customer's preview address; the proposal banner gives way to the preview ribbon and the 21-day
  expiry is removed.
- A business that fits no kit uses the closest one: the trades kit for a service firm that works
  from quotes, the salon kit for anything booked by appointment. Note the gaps in the time log. The
  same gap on three sites becomes kit work, not site work.
- **Scope** is one long page or up to about 5 pages (D-14), listed in the order confirmation. A
  sixth page is an extra at 900 kr, 1,125 kr incl. moms (D-15), agreed in writing before it is
  built.
- **Not built:** booking, ordering and payment are links or embeds (D-37). There is no customer
  login (D-36). A webshop is a separate quote on a hosted platform (D-17).
- **Text:** Swedish, "du" to the visitor, short sentences, no superlatives, no promise about search
  rankings. Facts come from the intake sheet only.

### Definition of done for a site

| # | Requirement | Ready for review (before the preview is sent) | Ready for launch | How it is checked |
|---|---|---|---|---|
| 1 | Content complete | Every agreed page and section has real content. Open questions are listed for the customer | No placeholder, no "Exempelbild", no example price, no proposal banner, no `[[KOLLA]]` marker (compliance checklist, A12.2) | CI rule test; read-through |
| 2 | Facts match the intake | Name, address, phone, hours, prices and company details compared with the sheet, line by line | Confirmed by the customer in writing (CC-7) | The founder who did not write the text reads it |
| 3 | Mobile check | Every page opened on a real phone: menu, call button, booking button, form; 320 pixels wide; 200 % zoom | Repeated on the customer's domain | By hand |
| 4 | Performance budget | Lighthouse with mobile settings: 90 or more for performance, accessibility, best practices and SEO, on the home page and one inner page; first view 500 KB or less; no JavaScript unless a named component needs it (T-11) | Run again on the live address and saved | `pnpm check:site` |
| 5 | Accessibility budget | No serious or critical automated violation; one keyboard-only pass; alt text on every picture that carries meaning; contrast passes (compliance checklist, A4) | Same | `pnpm check:site`; by hand |
| 6 | Compliance checklist | Part A started; anything that needs the customer's answer is in the question list | Part A (A1 to A12) passed, the identity footer (R13 Q11) and "no cookie and nothing from a third party before a click" (R13 Q12) included. An exception needs both founders and a written reason | Tech lead; sign-off table in the checklist |
| 7 | Forms tested | A test message from the preview reaches a WSM test mailbox | A real message reaches the customer's mailbox and the customer answers it; thank-you page and failure text shown correctly | By hand |
| 8 | Structured data valid | The business data generated from the config matches what the page shows | Validated on a production build and on the live address with a structured-data testing tool; no review or rating markup (CC-8) | Tool; by hand |
| 9 | Search basics | Own title and description on every page; one `h1`; `lang="sv"` | Sitemap produced; indexing allowed only in the live production build (T-3) | CI |
| 10 | Links | No broken internal link | Booking, ordering, map and social links open the customer's own pages | Link checker; by hand |
| 11 | Pictures and licences | Every picture has a known source | Licence log complete (CC-4); no location data in any picture (T-12); AI-made pictures approved by the customer (compliance checklist, A6.3) | Tech lead |
| 12 | Language | The Swedish is read aloud once and sounds natural | Same after corrections | By hand |

The paint-time and layout-shift limits in T-11 are the values Google publishes as "good"
(unverified).

The accessibility budget is a quality point, not a legal duty. Services from micro-enterprises are
exempt from the 2025 accessibility law, and that is nearly every WSM customer (R13 Q13). Never tell
a customer that the law forces them to buy or change a site.

### The review round — Proposed, OP-6

The working plan is **one** round. The preview message asks for everything in one reply, and the
approval covers both the design and the facts.

**M2. Preview and approval request**

```text
Ämne: Er hemsida är klar att titta på

Hej [Förnamn],

Nu är sidan för [Företag] färdig att granska: [länk]
Länken är privat, och sidan syns inte på Google än. Titta gärna i mobilen också.

Vi behöver två saker av er:

1. Stämmer uppgifterna? Titta särskilt på priser, öppettider, adress, telefonnummer och företagsuppgifterna längst ner.
   [Det här undrar vi över: ...]
2. Är ni nöjda med designen?

Samla gärna allt ni vill ändra i ett och samma mejl, så rättar vi allt på en gång.

När allt stämmer svarar ni "Godkänt" på det här mejlet. Då skickar vi den första fakturan, och när den är betald lägger vi ut sidan på [domän].

Vänliga hälsningar
[Förnamn] [Efternamn], WSM
[telefonnummer]
```

_Subject: Your website is ready to look at. — Hi [Name], The site for [Company] is now ready for
review: [link]. The link is private, and the site is not visible on Google yet. Please look at it
on a phone as well. We need two things from you: 1. Are the details right? Look especially at
prices, opening hours, address, phone number and the company details at the bottom. [These are the
things we are unsure of: …] 2. Are you happy with the design? Please gather everything you want to
change in one email, and we will correct it all at once. When everything is right, reply "Godkänt"
(Approved) to this email. We then send the first invoice, and when it is paid we put the site live
on [domain]. Kind regards, [name], WSM, [number]._

Until WSM has F-skatt and a moms number, the sentence that begins "Då skickar vi den första
fakturan" is replaced with this one, in the words company set-up uses:

> Fakturan skickar vi när vårt bolag är färdigregistrerat, vilket vi räknar med i
> [januari/februari]. När den är betald lägger vi ut sidan på [domän]. Fram till dess ligger sidan
> kvar på den här länken.

_We send the invoice when our company is fully registered, which we expect in [January/February].
When it is paid we put the site live on [domain]. Until then the site stays on this link._

Rules for the round:

- Corrections are made within 1 working day and the same link is sent back with a list of what
  changed.
- A wish that adds scope (a sixth page, a new language, a new function) is not a correction. It is
  quoted from the extras list (D-15), excl. and incl. moms (D-49), and does not hold up the launch
  of what was ordered.
- The terms outline includes two rounds before approval (CT-10). This procedure treats the second
  as a reserve, not as the plan. A third round counts as change time. Which number the customer is
  told is a question for the founders.
- The approval is saved with the customer's records, outside the repository (compliance checklist,
  A12.3). Whether a reply email is good enough proof is one of the lawyer's questions in the terms
  outline.

---

## 5. Launch

The technical detail is in the [architecture](../tech/architecture.md), section 5. This is the
order of work on the day and the checks that must not be skipped.

### Gate: nothing below starts before these are true

- [ ] The customer's written approval of the design and the facts is saved (CC-7).
- [ ] The first invoice is paid: the money is visible in WSM's account, not on a screenshot (D-09,
      D-17, CT-3). The Sales lead confirms it to the Tech lead in writing. This also means that WSM
      has its organisation number, F-skatt and moms number ([section 9](#9-money)).
- [ ] Part A of the [compliance checklist](../company/compliance-checklist.md) is passed.
- [ ] The data-processing agreement was accepted with the order, so the form may go live
      (compliance checklist, A3.6; R10 section 9, MEDIUM). Whether WSM counts as a processor for
      form data in this set-up has no guidance specific to web agencies (R10 section 9); it is a
      question for the lawyer (unverified).
- [ ] First launch only: the professional-indemnity insurance is in force (D-46). In a handelsbolag
      it is the only thing between a customer's claim and the founders' private money. Price
      indications are weak, 2,000–8,000 kr a year (R10 section 10, LOW), so get three quotes.

### The domain (D-11)

The business itself must always be the holder of its .se domain, also when someone else registers
the name for it (R13 Q14, HIGH). WSM may file the registration; WSM is never the holder.

| Situation | What to do |
|---|---|
| The customer has a domain | Find the holder, the registrar and who has the login (intake question 8). The domain stays where it is and in the customer's name. WSM needs only the website records changed: the customer does it with WSM on the phone, or gives WSM access. A password a customer hands over is kept in the password manager and nowhere else |
| The customer has no domain | Register it after the written yes, never before (playbook P-4). The customer confirms the spelling in writing. The holder is the customer, with the customer's name, organisation number and own email as the holder's contact (compliance checklist, A12.4) |
| Nobody knows who controls the domain | Stop. The customer has to recover control from the registrar. WSM helps with the steps but never asks for the domain to be moved to WSM |
| The domain is registered in a former supplier's name | Changing the holder is a separate step that needs the outgoing holder's approval. The current rules for it were not read (unverified), so promise no date |

A move between registrars is never needed for a launch (R12 section 2.6). If a customer wants one,
the holder asks the current registrar for an authorisation code, which must be released within five
working days. The old registrar may not charge for the move; the new one may (R13 Q14).

Which registrar WSM uses, how one account registers a domain for another holder, and the yearly fee
are to be researched (R04) (unverified). Who pays the yearly fee is CT-18 and is not settled. A
domain registered during a customer's 14 days stays the customer's if they change their mind, and
the fee WSM has paid is WSM's cost (CT-2).

### The launch rule (D-48)

**WSM changes only the website records in a customer's DNS. Name servers, registrar and mail
records are left alone unless the customer asks, and a test email is sent before and after every
change.** A name-server change points the domain at a new, empty zone and copies nothing. That is
how a web supplier breaks a customer's email (R12 section 2.6).

The checklist below is R12 section 2.6 turned into boxes, with the snapshot and the day-14 rule
from T-8 added. Its advice on moving name servers rests on sources of MEDIUM to LOW confidence.

**M12. When a customer asks WSM to take over the name servers**

```text
Hej [Förnamn]! Ni har bett oss att ta över domänens namnservrar. Då flyttas hela DNS-zonen för [domän] till oss, även posterna som styr er mejl. Vi kopierar alla poster först, jämför dem med de gamla och testar mejlen före och efter. Flytten gör vi en kväll, och det kan ta upp till två dygn innan allt har slagit igenom. Svara "Ja, flytta namnservrarna" på det här mejlet, så bokar vi en tid. Hälsningar [Förnamn], WSM
```

_Hi [Name]! You have asked us to take over the domain's name servers. The whole DNS zone for
[domain] then moves to us, including the records that control your email. We copy every record
first, compare them with the old ones and test the email before and after. We make the move on an
evening, and it can take up to two days before everything has taken effect. Reply "Yes, move the
name servers" to this email and we will book a time. Regards, [Name], WSM_

WSM does not move name servers on its own initiative. If the current DNS host cannot do what the
site needs, WSM explains the choice and the customer decides. Without the customer's written reply
on file, the name servers stay where they are.

### DNS change checklist

**Before — on the day the design is approved, at least 24 hours ahead**

- [ ] **Record the current DNS first.** `tools/dns-snapshot <domain>` saves every record to
      `sites/<slug>/dns-before.txt`: A, AAAA, CNAME, MX, TXT, NS, SRV and CAA, including the names
      `www`, `mail`, `webmail` and `autodiscover`. By hand until the tool exists: export the zone
      from the DNS host, or copy every record and take a screenshot of the control panel.
- [ ] Write down where the mailboxes live (intake question 9). Email is often bundled with the old
      web hosting. In that case the old hosting is not cancelled unless the email has been moved
      first, which is a separate job (business email set-up, D-15).
- [ ] The DNS stays where it is and only the website records change (D-48; route 2 in T-8). The
      name servers move (route 1) only if the customer's written reply to M12 is on file.
- [ ] **Lower the time-to-live** on the website records, if the DNS host allows it.
- [ ] **Send a test email** to the customer's address and get a reply. Save it as the "before"
      proof (D-48).
- [ ] Check that no CAA record blocks the certificate for the new host.
- [ ] Agree the time with the customer. Not during their busiest hours and not on a Friday
      afternoon.

**On the day — change only the website records**

- [ ] Change the address records (A, AAAA or CNAME) for the bare domain and for `www`. Nothing else.
- [ ] **Never change MX records.** Also leave alone: TXT records for SPF and verifications, DKIM
      records, `_dmarc`, `autodiscover`, `mail`, `webmail`, SRV records, the NS records and the
      registrar.
- [ ] Route 1 only, on the customer's written request: every record is recreated in the new zone
      first, MX, SPF, DKIM, DMARC and verification records included. Both founders compare the new
      zone with the snapshot, line by line, before the name servers are switched. The switch is
      made on an evening, and up to 48 hours are allowed for it to take effect (R12 section 2.6).
- [ ] Run `tools/dns-snapshot <domain> --diff`, or compare by hand. The only differences allowed
      are the website records.
- [ ] The certificate is issued. Every page loads over HTTPS, with and without `www`; one of the
      two redirects to the other; `http://` redirects.

**After**

- [ ] **Send a test email again** to the customer and get a reply, and ask the customer to send one
      from their usual mail program (D-48). Save it as the "after" proof.
- [ ] Day 2 and day 7: certificate valid, email working, Search Console without errors,
      time-to-live restored.
- [ ] Day 14: tell the customer in writing whether the old web hosting can be cancelled. Never
      before day 14, and not while the email lives there (T-8).

Roll back: put the website records back to the values in the snapshot. That works only while the
old site still exists, which is why the old hosting is never cancelled before day 14.

### Redirects

- [ ] Every address in the old site's menu and sitemap, and anything printed on signs, cards,
      vehicles and receipts, is in `sites/<slug>/redirects.txt`.
- [ ] Each one is opened after launch and lands on the right new page.
- [ ] Files people link to, such as a PDF menu, are kept or redirected.

### Test every link and form on a phone

On mobile data, not on the office Wi-Fi, on the customer's domain:

- [ ] Every page opens. Every link in the menu, the footer and the text is tapped once.
- [ ] The call button dials the number from intake question 5.
- [ ] Booking and ordering buttons open the customer's own page at the platform.
- [ ] The map link opens the right address.
- [ ] The contact form: a real message is sent from the phone and arrives at the customer. The
      customer answers "kom fram" (_arrived_) and marks it as not spam.
- [ ] No banner, no preview ribbon and no "Exempelbild" anywhere. The private link is removed.
- [ ] The footer shows the customer's company details and the privacy page shows the customer as
      responsible (compliance checklist, A1 and A3.3).

### Google and monitoring

- [ ] **Google Business Profile link:** the website field points to the new address; the booking
      link is set; name, address and phone are written exactly as on the site
      ([section 6](#6-google-business-profile)).
- [ ] Search Console: verified with the file method and the sitemap submitted (T-15).
- [ ] The site is added to the uptime monitor, with both founders as alert receivers.
- [ ] No analytics unless agreed in writing (T-10, CC-1).

### Records

- [ ] Lighthouse result for the live address saved in the site folder.
- [ ] Launch sign-off row filled in (compliance checklist, "Launch sign-off").
- [ ] Time log row for the launch. CRM: live date, stage Live.
- [ ] The recurring invoice is set up for plans A and B ([section 9](#9-money)).
- [ ] Plan C: the written transfer of rights has been sent (D-47; terms outline, clause 7a).
- [ ] Calendar entries: day 2, day 7, day 14; for plan C the end of month 10; for plans A and B the
      24th paid month.
- [ ] Handover message S14 sent ([section 7](#7-handover)).

---

## 6. Google Business Profile

Set-up or clean-up of the profile is included in every plan (D-14). Google handles about 85 % of
searches in Sweden, so the profile and the site have to agree (R09 sections 5 and 7).

Routine — Proposed, OP-7. Budget: 45 minutes.

| Step | When | What |
|---|---|---|
| 1 | Day 0 | Ask who can log in (intake question 7). This is the slow part, so it starts first |
| 2 | Day 0–1 | **The profile exists and the owner can log in:** the owner adds WSM's shared Google account as a manager |
| | | **The profile exists and nobody can log in:** the owner asks Google for access. It can take days or longer (unverified). Launch does not wait for it |
| | | **No profile:** it is created in the customer's own Google account, with the customer present on the call or at a visit. Google chooses the verification method, and verification can take days to weeks (unverified) |
| 3 | Before launch | Clean-up: name exactly as on the sign and the site; address or service area; phone; opening hours and special hours; category; description written by WSM from the intake; the customer's own pictures only |
| 4 | Launch day | Website link and booking link set. Name, address and phone identical to the site footer (compliance checklist, A1.6) |
| 5 | Within 5 working days of launch | Check the profile as a visitor on a phone. Show the owner how to answer a review. Note in the CRM: verified, or pending with a date |

Rules:

- The profile is never created in WSM's account. The customer is the primary owner and WSM is a
  manager (compliance checklist, A12.5). WSM removes itself when the agreement ends. The role names
  are Google's and may have changed (unverified).
- WSM never writes, edits or orders a review. On the site, reviews are a link to the profile (CC-8).
- Founding customers are asked once for an honest review, in S14, after launch (D-18). Nothing
  depends on what the review says. Whether a discount may be tied to a review at all is an open
  question in the playbook (unverified).

How to ask for access:

> Har ni en företagsprofil på Google i dag? Då behöver vi bli tillagda som ansvariga för den, så att
> vi kan uppdatera öppettiderna och länken till hemsidan. Profilen är er och förblir er. Jag visar
> gärna hur man gör – det tar ett par minuter.

_Do you have a business profile on Google today? Then we need to be added as managers of it, so
that we can update the opening hours and the link to the website. The profile is yours and stays
yours. I am happy to show you how – it takes a couple of minutes._

---

## 7. Handover

### The message

The handover message is **S14** in the scripts, sent on launch day by the customer's contact. It is
shown here with two additions (OP-8), marked below. Change the wording in both files or in neither.

```text
Ämne: Nu är [domän] live

Hej [Förnamn],

Nu ligger er nya hemsida ute: [länk]

DET HÄR ÄR GJORT
- Sidan är publicerad på [domän], med SSL-certifikat och säkerhetskopiering.
- Domänen är registrerad i ert namn. [Inloggningsuppgifterna kommer i ett separat mejl – spara dem.]
- [Vi har bara ändrat de DNS-poster som styr hemsidan. Er mejl och er domänregistrering är orörda, och vi har testat mejlen före och efter bytet.]
- [Bokningsknappen går till er sida på Bokadirekt.]
- [Menyn ligger på sidan, med länk till beställning.]
- Er företagsprofil på Google är [uppsatt / uppdaterad] och länkar till hemsidan.

NÄR NI VILL ÄNDRA NÅGOT
Mejla [e-postadress] eller sms:a [telefonnummer] och skriv vad som ska ändras. Vi gör ändringen och hör av oss när den är klar. [Vi svarar inom två arbetsdagar.] Upp till 60 minuter ändringar per månad ingår. Behövs det mer säger vi till innan vi börjar – då kostar det 750 kr per timme exklusive moms (937,50 kr inklusive moms).

MEDDELANDEN FRÅN HEMSIDAN
Det som besökare skriver i kontaktformuläret skickas till [kundens e-postadress]. Vi sparar inga kopior. Radera meddelandena när ärendet är klart.

OM NÅGOT INTE FUNGERAR
Ring [telefonnummer].

BRA ATT VETA
- Det tar ofta en tid innan Google visar en ny sida. Vi kan inte lova någon viss placering – det kan ingen – men grunderna är på plats.
- Månadsavgiften faktureras i förskott, en månad i taget.
- Ingen bindningstid. Vill ni säga upp gör ni det med ett mejl till [e-postadress].
- [Ni kan fortfarande ångra er till och med [datum] och få tillbaka allt ni har betalat.]

[EN SISTA SAK
Som vi kom överens om visar vi er sida som exempel på vår egen hemsida. Och om ni är nöjda blir vi glada för ett ärligt omdöme på Google: [länk]]

Tack för förtroendet!

Vänliga hälsningar
[Förnamn] [Efternamn]
WSM – [Bolagsnamn], org.nr [org.nr]
[telefonnummer] · [e-postadress] · [wsm-domän]
```

_Subject: [domain] is now live. — Your new website is live: [link]. What has been done: published
on [domain] with SSL certificate and backups; the domain is registered in your name [and the login
details come in a separate email]; [we have only changed the DNS records that control the website;
your email and your domain registration are untouched, and we tested the email before and after the
change]; [booking button / menu]; your Google business profile is [set up / updated] and links to
the site. When you want to change something: email [address] or text [number] and write what should
change; we make the change and tell you when it is done. [We reply within two working days.] Up to
60 minutes of changes a month are included; if more is needed we say so before we start, and it
then costs 750 kr an hour excluding moms (937.50 kr including moms). Messages from the website:
what visitors write in the contact form is sent to [the customer's address]; we keep no copies;
delete the messages when the matter is dealt with. If something does not work: call [number]. Good
to know: Google often takes a while to show a new site and nobody can promise a ranking; the
monthly fee is invoiced in advance; no binding period, cancel by email; [you can still change your
mind up to and including [date] and get back everything you have paid]. [Founding customers: we
show your site as an example, and would be glad of an honest Google review.] Thank you for your
trust._

The two additions:

- **"Vi svarar inom två arbetsdagar."** S14 promises no time on purpose, because the founders have
  not agreed one. The sentence is used only when they have confirmed the two-day target (CT-11).
- **The block "Meddelanden från hemsidan".** The compliance checklist (A3.7) wants the customer
  told, at handover, to delete enquiries when they are dealt with.

Which bracketed lines to use:

- The login line is for a domain that WSM registered for the customer. The DNS line is for a
  customer who already had a domain. It states the launch rule (D-48), so send it only when the
  test email before and after the change has in fact been sent.
- The 14-day line is used when the launch falls inside the 14 days from the written yes (D-40).
- For a plan C customer, replace the two lines about the monthly fee and cancellation as the note
  under S14 says.

### How the customer asks for a change

One email address and one phone number, the same ones as in every offer and on WSM's website
(open question Q-11; the default is one shared mailbox and one shared mobile number).

- **Every request ends up in the shared inbox.** A request that arrives another way (a founder's
  own phone, a direct message, over the counter) is forwarded or typed into the shared inbox the
  same day by the founder who received it. There is one queue.
- **The phone is answered on weekdays 9–17** — Proposed, OP-8. Outside those hours the voicemail
  says when WSM replies. Alerts from the uptime monitor reach both founders at any hour.
- **No call is recorded** (D-24). What is agreed on a call is confirmed in writing the same day.
- **Holidays.** One of the two founders is always reachable for faults. A closure of more than
  three working days is announced by email two weeks ahead (terms outline, clause 11).

### What is included

| Included (D-13, D-14) | Extra (D-15), excl. moms and incl. moms | Never charged (terms outline, clause 9) |
|---|---|---|
| Up to 60 minutes of changes per calendar month, not saved up | Time beyond the 60 minutes: 750 kr/hour (937.50 kr), after a written OK | Correcting WSM's own mistakes |
| New opening hours, prices, menu items, a swapped picture, a rewritten paragraph, a changed link | Extra page 900 kr (1,125 kr); language version 1,900 kr (2,375 kr); photo session 1,900 kr (2,375 kr); business email set-up 900 kr (1,125 kr) plus the mailbox cost | Security and platform updates |
| Hosting, SSL, backups, the domain connection, support in Swedish and English | Webshop: separate quote (D-17) | Keeping an existing link or embed working |

The full table of what counts as a change and what is new work is in the
[customer terms outline](../company/customer-terms-outline.md), clause 9.

---

## 8. Care

### Handling a change request, step by step

The technical flow (branch, preview, merge, deploy) is in the architecture, section 8 (c).

| Step | What | Target |
|---|---|---|
| 1. Receive | The request is in the shared inbox. One row in the Changes tab: date, site, the request in the customer's own words, who takes it | The same day |
| 2. Acknowledge | If it will not be done today: M3 below, with a day | Within 2 working days, never later |
| 3. Classify | A change (uses the 60 minutes), new work (quote first) or never charged. Look up the minutes used this month | 1 minute |
| 4. Quote if needed | New work: the price from D-15, excl. and incl. moms (D-49). Would pass 60 minutes: M4 below. Nothing starts before a written OK | — |
| 5. Make the change | Facts are copied from the customer's message, never interpreted. If "öppet till 18" could mean two things, ask | Small change: at most 10 minutes of founder time (G4) |
| 6. Customer check | Anything visual, and every price, menu or allergen change: preview link and a written OK first (CC-7) | — |
| 7. Publish and look | Open the live page on a phone | 2 minutes |
| 8. Confirm | The reply below. From 45 minutes used, add the line about the allowance | — |
| 9. Log | Minutes, type `change`, a factual note. `pnpm log` when it exists; the Changes tab until then | 1 minute |

**M3. Acknowledgement**

```text
Hej [Förnamn]! Tack, vi har fått det. Vi gör ändringen och hör av oss när den är klar, senast [dag]. Hälsningar [Förnamn], WSM
```

_Hi [Name]! Thanks, we have it. We will make the change and get back to you when it is done, by
[day] at the latest. Regards, [Name], WSM_

**Reply when done** (the same text as in the architecture):

```text
Hej [Förnamn]! Nu är öppettiderna ändrade på hemsidan. Titta gärna så att det ser rätt ut: [länk]. Hälsningar [Förnamn], WSM
```

_Hi [Name]! The opening hours on the website have been changed. Please have a look to see that it
is right: [link]. Regards, [Name], WSM_

Line to add from 45 minutes used:

> Den här månaden har ni använt ungefär 45 av de 60 minuter som ingår.

_This month you have used about 45 of the 60 minutes that are included._

### Logging minutes per site

- One row per task: date, founder, site, type (`build`, `launch`, `change`, `care`), minutes, note.
  The file is `sites/<slug>/timelog.csv` (T-13). Until the tooling exists it is the Time log tab.
- **Log the real minutes**, also for work that is never charged. The finance model's two most
  important unknowns, delivery hours per customer and support minutes per site, come from this log.
- **The customer's 60 minutes are counted in real minutes per calendar month** — Proposed, OP-9.
  Time beyond 60 is invoiced in started 15-minute blocks. CT-10 says "started 15-minute blocks" and
  can also be read as rounding every single request up to 15 minutes; with that reading, four
  five-minute changes use the whole hour. The founders need to choose the reading.
- Not counted against the 60 minutes: WSM's own mistakes, platform updates, repairs of links and
  embeds, and the monthly health check.
- `pnpm time-report --month <month>` lists the sites over 45 and over 60 minutes. Until it exists,
  a filter on the tab does the same.

### When the 60 minutes are exceeded

1. **Stop before starting.** Nothing extra is ever invoiced without a written OK (CT-10).
2. Send M4. The customer chooses between waiting, which is free, and paying.
3. With an OK: do the work, log it, and put it on the next monthly invoice as its own line. A plan
   C customer gets a separate invoice.
4. If the same customer passes 60 minutes three months in a row, the customer's contact phones
   them to find out what they really need. It may be something to order once, such as an extra
   page, instead of changes every month.
5. If the average for all sites passes 40 minutes a month, the finance model's trigger applies:
   tighten the allowance or raise the monthly fee for new customers.

**M4. The month's allowance is used up**

```text
Hej [Förnamn]! Den här månaden har vi gjort ändringar i [60] minuter, och det är vad som ingår. Den nya ändringen tar ungefär [30] minuter. Du kan välja:

1. Vi gör den den [1 mars], när en ny månad börjar. Då kostar den inget extra.
2. Vi gör den nu. Då kostar den [375] kr exklusive moms ([468,75] kr inklusive moms) och kommer med på nästa faktura. Timpriset är 750 kr exklusive moms.

Svara 1 eller 2, så vet vi hur du vill ha det.
Hälsningar [Förnamn], WSM
```

_Hi [Name]! This month we have made changes for [60] minutes, which is what is included. The new
change takes about [30] minutes. You can choose: 1. We do it on [1 March], when a new month starts.
Then it costs nothing extra. 2. We do it now. Then it costs [375] kr excluding moms ([468.75] kr
including moms) and comes on the next invoice. The hourly price is 750 kr excluding moms. Reply 1
or 2 and we will know how you want it. Regards, [Name], WSM_

For one request that is larger than the whole allowance, use the text in the architecture,
section 8 (c).

### Monthly health check: 10 minutes per site

In the first working week of every month, by the Tech lead or whoever has the lighter week. Logged
as type `care`.

- [ ] Open the site on a phone. It loads and nothing looks broken.
- [ ] Opening hours on the site are the same as on the Google profile. No expired holiday notice.
- [ ] Tap the call button, the booking or ordering button and the map link.
- [ ] The form: the delivery log shows no failures. Every third month, send a test message marked
      "Test från WSM – behöver inte besvaras" (_Test from WSM – no reply needed_).
- [ ] Monitor: alerts during the month, certificate valid for more than 30 days, domain valid for
      more than 60 days.
- [ ] External links: the weekly link check shows nothing broken.
- [ ] Last month's minutes are logged. No invoice is overdue.
- [ ] No change request for three months: send the line below.

> Hej [Förnamn]! Vi har tittat till er hemsida och allt fungerar som det ska. Har något ändrats hos
> er – öppettider, priser eller tjänster? Svara bara på det här mejlet, så uppdaterar vi sidan.
> Hälsningar [Förnamn], WSM

_Hi [Name]! We have looked over your website and everything works as it should. Has anything
changed at your end – opening hours, prices or services? Just reply to this email and we will
update the site. Regards, [Name], WSM_

Ten minutes a site is 6 hours a month at 36 live sites, and it counts towards the 20 minutes of
support per site in the finance model. From about 20 live sites the monitor, the certificate check
and the link check (architecture milestone M4) take over the mechanical items, and the human part
shrinks to the phone look and the opening hours.

### Dates to keep per site

| Date | Why |
|---|---|
| Last day of the 14 days | Until then a change of mind means a full refund (D-40). The customer counts as paying for the checkpoint only when it has passed |
| Plan C: end of month 10 after launch | Write to the customer 60 days before the included 12 months end: care plan at 295 kr/month (368.75 kr incl. moms), or the files (D-07, CT-13) |
| Plans A and B: 24th paid month | From then the site is handed over free **on request** (D-12). Nothing happens automatically |
| Domain expiry | A lapsed domain takes the site and the email down |
| Founding customers: review asked | Once, in S14 (D-18) |

---

## 9. Money

This is preparation material, not legal or tax advice. D-09, D-10, D-40 and D-45 are *Proposed*.
The amounts the law gives are checked (R13 Q10). The wording of WSM's own terms has not been read
by a lawyer.

### Before any invoice can be sent

- [ ] WSM has its organisation number, F-skatt and a moms registration number. The dates are in
      [section 1](#dates-that-decide-what-can-be-delivered). WSM registers for moms from the start
      (D-49). The seller's moms number is a required field on an invoice (R10 section 8), and a
      customer who pays a legal person without F-skatt for work must withhold 30 % tax (R13 Q8). So
      **no invoice is sent before all three exist**: the first invoice is late January or February
      2027.
- [ ] The bank account and the bankgiro number are open. The lead time was not researched (company
      set-up P-7).
- [ ] The bookkeeping program is chosen, with the template below and recurring invoices (D-45).
- [ ] The terms state late interest, the 60 kr reminder fee and the suspension steps (D-45), and
      the offer (S11) and the order confirmation (S12) carry the late-payment line.

### What every invoice contains

Required by *mervärdesskattelagen* (2023:200), 17 kap. (R10 section 8, HIGH in the report). The
list was not re-read in the fact-check, so compare it with Skatteverket's page when the template is
made.

- [ ] Issue date.
- [ ] A unique serial number, set by the bookkeeping program.
- [ ] WSM's moms registration number.
- [ ] WSM's and the customer's name and address.
- [ ] What was supplied and how much (the invoice lines below).
- [ ] Unit price and taxable amount, excl. moms.
- [ ] Moms rate, 25 % (R13 Q6), and moms amount.
- [ ] The customer's moms number, only in reverse-charge cases.

WSM adds:

- [ ] WSM's organisation number and "Godkänd för F-skatt". Whether the words must stand on the
      invoice is (unverified).
- [ ] The total incl. moms (D-49).
- [ ] Due date, payment terms, bankgiro number and payment reference.
- [ ] The customer's organisation number, the plan and the date of the order confirmation.
- [ ] The late-payment line, in the same words as the offer (D-45):

> Betalas en faktura för sent tar vi ut dröjsmålsränta enligt räntelagen och en påminnelseavgift på
> 60 kr.

_If an invoice is paid late we charge late interest under the Interest Act and a reminder fee of
60 kr._

Invoice lines, so that every invoice is recognised at once:

| Line | Swedish text on the invoice | English gloss |
|---|---|---|
| Start fee | Startavgift hemsida [domän], enligt orderbekräftelse [datum] | _Start fee website [domain], as per order confirmation [date]_ |
| Monthly fee | Månadsavgift hemsida [domän], [månad år] | _Monthly fee website [domain], [month year]_ |
| One-off price | Hemsida [domän], engångspris inklusive drift och support t.o.m. [datum] | _Website [domain], one-off price including hosting and support until [date]_ |
| Extra change time | Ändringar utöver 60 minuter, [datum]: [antal] × 15 min à 187,50 kr | _Changes beyond 60 minutes, [date]: [number] × 15 min at 187.50 kr_ |
| Buy-out | Köp av hemsidan [domän] enligt villkoren, punkt [nr] | _Purchase of the website [domain] under the terms, clause [no.]_ |

### When each invoice is sent

Amounts are excl. moms, with the amount incl. 25 % moms in brackets (D-49; R13 Q6).

| Invoice | Sent | Contains | Payment term | Basis |
|---|---|---|---|---|
| First invoice: A. Start + månad | The day the customer approves the design and the facts in writing | Start fee 4,900 kr (6,125 kr); founding customer 2,450 kr (3,062.50 kr). The first monthly fee of 595 kr (743.75 kr). Any extras ordered | 10 days — Proposed | D-09, D-18, CT-3 |
| First invoice: B. Bara månad | Same | The first monthly fee of 995 kr (1,243.75 kr), any extras | 10 days — Proposed | D-09, D-17, CT-3 |
| First invoice: C. Engångspris | Same | 12,900 kr (16,125 kr), any extras | 10 days — Proposed | D-09 |
| Monthly fee, plans A and B | Around the 15th of the month before | One calendar month | Due on the last day of the month before | D-09, D-45, CT-4 |
| Care plan, plan C after month 12 | As the monthly fee | 295 kr (368.75 kr) for one calendar month | Same | D-07, CT-12, CT-13 |
| Extra change time | With the next monthly invoice, after a written OK | Started 15-minute blocks at 750 kr/hour (937.50 kr) | As that invoice | D-13, D-15, CT-10 |
| Extras ordered after launch | When delivered | The price in D-15 | 10 days — Proposed | D-15 |
| Annual prepayment | On request, in place of twelve monthly invoices | Ten monthly fees for twelve months | 10 days — Proposed | [Offer and pricing](../business/offer-and-pricing.md), discount rules |
| Buy-out | On a written request | 8,000 kr (10,000 kr) on plan A; 10,450 kr (13,062.50 kr) for a plan A founding customer (CT-9); 12,900 kr (16,125 kr) on plan B | 10 days — Proposed. Ownership passes when it is paid, with the written transfer (D-47) | D-12 |
| Credit note | When an invoice already sent no longer applies, and always for a change of mind inside the 14 days | The whole invoice or the part | — | D-40; terms outline, clauses 5, 5a and 6 |

**The launch month is free** (CT-4). Monthly fees follow calendar months, and the first monthly fee
covers the first full calendar month after launch.

Example, continuing Salong Exempel on plan A:

| Date | Event | Amount excl. moms (incl. moms) |
|---|---|---|
| Friday 19 February 2027 | Design approved. First invoice: start fee and the monthly fee for March. Due Monday 1 March | 4,900 + 595 = 5,495 kr (6,868.75 kr) |
| Tuesday 23 February | Paid | |
| Wednesday 24 February | Live. 24–28 February are not charged | 0 kr |
| Monday 1 March | Last day of the 14 days (D-40) | |
| Monday 15 March | Invoice for April sent. Due Wednesday 31 March | 595 kr (743.75 kr) |
| Thursday 15 April | Invoice for May sent. Due Friday 30 April | 595 kr (743.75 kr) |

### Payment terms — Proposed, OP-10

- **10 days** on the first invoice, on extras and on a buy-out. **Monthly fees in advance**, sent
  around the 15th and due on the last day of the month before the month they cover (CT-3, CT-4).
- Between businesses the contract decides, and nothing in the law prevents these terms (D-09; R10
  section 8). The default is 30 days: a claim falls due at the latest 30 days after payment is
  demanded, and a longer term needs the creditor's express approval (räntelagen 2 a §, as reported
  in R08).
- That a term as short as 10 days holds when it stands in the offer and the order confirmation is
  (unverified). S12 today has "[X] dagar". Check with a lawyer.
- Whether invoicing a service fee in advance needs any particular wording, and when the moms on an
  advance invoice is reported, are to be researched with Skatteverket or an accountant
  (unverified).

### How customers pay (D-45)

| Step | What | When |
|---|---|---|
| 1 | Invoice from the bookkeeping program, paid by bank transfer to WSM's bankgiro | From the first invoice |
| 2 | Direct debit (*autogiro*) for the monthly fees | Added at about 15–20 customers |
| 3 | Card payment | An option, never required of the customer |
| — | Credit check | Plan B, before the order confirmation ([section 3](#3-written-yes-onboarding-and-intake)) |

Fees found (R11 section 5.1). The confidence labels are R11's; only the Stripe price was re-checked
in the fact-check (R13). Moms is not stated unless the row says so.

| Method | Price found | Notes | Confidence |
|---|---|---|---|
| Card via Stripe | 1.5 % + 1.80 kr per payment for EEA cards; 2.5 % + 1.80 kr for UK cards; no start or monthly fee | The surcharge for Stripe Billing and the payout fees were not confirmed | HIGH |
| Autogiro, SEB | 1.95 kr per payment attempt; consent through the internet bank 5.50 kr, through a website 8 kr | Consent fees excl. moms. Set-up fee not found | HIGH |
| Autogiro, Danske Bank | 2 kr per transaction plus 75 kr a month | The service is being replaced during 2026 | HIGH |
| Swish Handel, Swedbank | 3 kr per payment, 50 kr a month per Swish number, 1,000 kr set-up | Page undated | HIGH |
| Swish Handel, Nordea | 720 kr a year; 1.50 kr + 0.3 %, at most 10 kr, per payment; a 500 kr connection fee waived for now | | HIGH |
| Swish Företag, Handelsbanken | 1.75 kr per received payment (sole-trader list from 1 January 2026) | | HIGH |

Not researched: Klarna, Peppol e-invoice, Billecta, Fortnox Finans and factoring. Whether Swish
supports recurring payments was not found (R11 section 5).

What it means: plan A's 595 kr is 743.75 kr incl. moms. By card that costs 12.96 kr per payment,
about 155 kr a year. By direct debit it costs about 2 kr. The difference is small at 40 customers;
the real cost is chasing failed payments (R11 section 5.1, its arithmetic). The bank is not chosen
(Q-16), and the fees differ between banks.

### Routine

1. **No surprises.** An invoice is sent only after a written approval (first invoice) or under a
   running agreement, and the customer is told it is coming. An invoice nobody expected looks like
   a *bluffaktura* (see the [glossary](../glossary.md)).

   **M5. With the first invoice**

   ```text
   Hej [Förnamn]! Tack för godkännandet. Här kommer den första fakturan: [startavgiften och månadsavgiften för mars]. Den förfaller den [datum]. Så fort betalningen har kommit in lägger vi ut sidan på [domän] och hör av oss. Hälsningar [Förnamn], WSM
   ```

   _Hi [Name]! Thank you for the approval. Here is the first invoice: [the start fee and the
   monthly fee for March]. It is due on [date]. As soon as the payment has arrived we put the site
   live on [domain] and get back to you. Regards, [Name], WSM_

2. **Recurring invoices** are created in the bookkeeping program on launch day, so that nobody has
   to remember them.
3. **Every Friday** the Sales lead matches payments against invoices and updates the CRM
   ([section 12](#12-weekly-operations-review)).
4. **When a payment arrives,** the moms part is moved to the moms savings account the same day
   (company set-up P-3).
5. **When WSM becomes an aktiebolag** (D-29), it is a new company with a new organisation number,
   F-skatt and moms number. Every recurring invoice is set up again under the new company, and
   each customer gets the written notice that the terms allow (D-47).

Plan for late payers. One Swedish company in four is paid late, and 17 % of the invoices issued by
small and medium-sized firms were paid late or not at all (R11 section 5.4, MEDIUM; not re-checked
in the fact-check). D-45 plans on 15–25 % of invoices arriving late. At 36 live sites that is 5 to
9 reminders a month (our arithmetic). A figure for micro-businesses was not found. The first two
steps below are friendly, on the assumption that most late invoices are forgotten and not refused.

### What the law gives a supplier who is paid late

All from R13 Q10. The right-hand column is WSM's working default (CT-5; Q-32).

| Tool | What the law says | Confidence | What WSM does |
|---|---|---|---|
| Late interest (*dröjsmålsränta*) | The reference rate plus 8 percentage points, unless something else is agreed (*räntelagen* (1975:635) 6 §). That is **10 % a year through 31 December 2026**. The rate for the first half of 2027 is set at the turn of the year | HIGH | Stated in the terms and on the invoice (D-45). Added with the written warning on day 14 (CT-5) |
| Late-payment compensation (*förseningsersättning*) | **450 kr** when a business is entitled to late interest from another business. No prior agreement is needed (*lag (1981:739)* 4 a §) | HIGH | Used from a customer's second late invoice, in place of the 60 kr (Q-32 default) |
| Reminder fee (*påminnelseavgift*) | **60 kr** for a written reminder, only if it was agreed no later than when the debt arose. The amount and the condition come from secondary guides; the regulation was not read | MEDIUM | Agreed in the offer, S12 and the terms (D-45). The day-5 reminder is free; the fee comes with the written warning |
| How they combine | Reminder and collection costs are owed only to the extent that together they exceed the 450 kr (same 4 a §) | HIGH | Never the 60 kr and the 450 kr on one invoice |
| Collection demand (*inkassokrav*) | 180 kr, from the same secondary guides | MEDIUM | Not used at the start |
| Payment order at Kronofogden (*betalningsföreläggande*) | **300 kr** per application (förordning (1992:1094)), recoverable from the debtor (R10 section 8) | HIGH | The last step, after day 60, for undisputed claims. Both founders decide case by case |
| Suspending the service | No statute for services between businesses was found. Legal Q&A sources describe a general right to hold back one's own performance while the other party is in default, used with care and after written notice | LOW–MEDIUM | The steps and days are written into the terms (D-10) |

What the numbers mean on a monthly fee: at 10 % a year, interest on an invoice of 743.75 kr is about
0.20 kr a day, about 12 kr after 60 days (our arithmetic, at the 2026 rate). The 450 kr is more
than half the invoice. That is why it is held back to the second late invoice.

The bookkeeping program's reminder function adds the fee and the interest (company set-up, step 9).
From which day interest runs when the due date stands on the invoice, and whether moms is added to
a reminder fee or to interest, are (unverified).

### If the first invoice is not paid — Proposed, OP-10

The site is not live yet, so D-10 has nothing to take offline. The site stays on the preview link.

| Day after the due date | Example | Step |
|---|---|---|
| 0 | Monday 1 March 2027 | Due |
| 5 | Monday 8 March (day 5 is a Saturday) | Reminder M6, no charge |
| 14 | Monday 15 March | Phone call, then a short email: the site is finished and waits for the payment |
| 30 | Wednesday 31 March | Both founders decide. Default: the order is closed, the invoice is credited and the preview is removed. The customer gets one line saying so and is welcome back |

Inside the 14 days nothing is owed (D-40). After them, whether the start fee is legally owed from
the approval, and whether WSM would chase it, are open questions in the terms outline (clause 4).
Until they are answered, nothing is chased.

### If a running invoice is not paid: the D-10 steps as a dated timeline

Days are counted from the due date. A step that falls on a weekend or a public holiday is done on
the next working day, never earlier. The roles and the two phone calls are OP-11; the steps and the
days are D-10 and CT-5; the charges are D-45 and CT-5.

Example: Salong Exempel's invoice for April, 595 kr excl. moms (743.75 kr incl. moms), due
Wednesday 31 March 2027.

| Day | Date | Step | Charge | Text | Who |
|---|---|---|---|---|---|
| 0 | Wednesday 31 March | Due date | — | — | — |
| 5 | Monday 5 April | Friendly reminder with the invoice attached | None | M6 | Sales lead |
| 10 | Monday 12 April (day 10 is a Saturday) | One phone call: did the invoice arrive, is anything unclear? | — | — | Customer's contact |
| 14 | Wednesday 14 April | **Written warning** by email, naming the day the site goes offline and the day it is closed. An SMS the same day says that an important email has been sent | Late interest and the 60 kr reminder fee. From the customer's second late invoice: late interest and 450 kr, no 60 kr | M7 | Sales lead |
| 15 | Thursday 15 April | The invoice for May goes out as usual | — | — | Bookkeeping program |
| 28 | Wednesday 28 April | Last phone call | — | — | Customer's contact |
| 30 | Friday 30 April | Both founders check the bank and say yes. The site is set to `paused`: a neutral page with the business name and "Sidan är tillfälligt otillgänglig." Notice the same day. The May invoice is credited and the recurring invoice is stopped | No fee for the time offline | M8 | Sales lead decides, Tech lead carries out |
| 31–59 | | If the April invoice is paid: the site is back within one working day. The recurring invoice restarts with the next calendar month; the rest of the current month is free | No reconnection fee | — | Tech lead |
| 60 | Monday 31 May (day 60 is a Sunday) | The site is `closed` and the agreement ends. Final notice. Offboarding as in [section 10](#10-cancellation-buy-out-and-offboarding). What is owed is still owed | — | M9 | Both |
| After 60 | | Both founders decide whether an undisputed claim goes to Kronofogden | 300 kr application fee, recoverable from the debtor | — | Both |

Always true (D-10, D-11): the domain and the customer's email are never touched. The neutral page
says nothing about payment and nothing about WSM.

**M6. Payment reminder (about day 5)**

```text
Ämne: Påminnelse – faktura [nummer] till [Företag]

Hej [Förnamn],

Vi har inte fått betalningen för faktura [nummer] på [belopp] kr, som förföll den [datum]. Det är lätt hänt att en faktura hamnar mellan stolarna, så här kommer den igen.

Har ni redan betalat kan ni bortse från det här mejlet. Är något oklart med fakturan – hör av er, så reder vi ut det.

Påminnelsen kostar ingenting.

Vänliga hälsningar
[Förnamn] [Efternamn]
WSM – [Bolagsnamn], org.nr [org.nr]
[telefonnummer] · [e-postadress]
```

_Subject: Reminder – invoice [number] to [Company]. — Hi [Name], We have not received the payment
for invoice [number] of [amount] kr, which was due on [date]. An invoice is easily overlooked, so
here it is again. If you have already paid, please ignore this email. If anything about the invoice
is unclear, get in touch and we will sort it out. The reminder costs nothing. Kind regards, [name
and company details]._

**M7. Written warning (day 14)**

```text
Ämne: Viktigt: obetald faktura – hemsidan för [Företag] tas ner den [datum]

Hej [Förnamn],

Faktura [nummer] på [belopp] kr förföll den [datum] och är fortfarande obetald. Vi skickade en påminnelse den [datum].

Det här är en skriftlig varning enligt våra villkor:

- Är fakturan inte betald senast den [datum, dag 30] tar vi tillfälligt ner hemsidan på [domän]. Besökare ser då bara en neutral sida med texten "Sidan är tillfälligt otillgänglig".
- Är den inte betald senast den [datum, dag 60] stänger vi sidan och avslutar avtalet.

Domänen [domän] är er och påverkas inte. Vi rör inte heller er mejl.

Betalar ni senast den [datum, dag 30] ligger sidan kvar. Betalar ni efter att sidan har tagits ner lägger vi ut den igen inom en arbetsdag, utan extra kostnad.

[Eftersom fakturan är försenad tar vi ut dröjsmålsränta enligt räntelagen och en påminnelseavgift på 60 kr, som det står i offerten och i våra villkor.]
[Det här är andra gången en faktura betalas för sent. Därför tar vi den här gången ut dröjsmålsränta enligt räntelagen och förseningsersättning på 450 kr enligt lagen om ersättning för inkassokostnader. Någon påminnelseavgift tillkommer inte.]

Stämmer inte fakturan, eller behöver ni några dagar till? Ring mig på [telefonnummer] eller svara på mejlet, så hittar vi en lösning.

Vänliga hälsningar
[Förnamn] [Efternamn]
WSM – [Bolagsnamn], org.nr [org.nr]
[telefonnummer] · [e-postadress]
```

_Subject: Important: unpaid invoice – the website for [Company] will be taken down on [date]. — Hi
[Name], Invoice [number] of [amount] kr was due on [date] and is still unpaid. We sent a reminder on
[date]. This is a written warning under our terms: If the invoice is not paid by [date, day 30] we
will temporarily take down the website on [domain]. Visitors then see only a neutral page with the
text "The site is temporarily unavailable". If it is not paid by [date, day 60] we close the site
and end the agreement. The domain [domain] is yours and is not affected. We do not touch your email
either. If you pay by [date, day 30] the site stays up. If you pay after the site has been taken
down, we put it back within one working day at no extra cost. [Because the invoice is late we
charge late interest under the Interest Act and a reminder fee of 60 kr, as the offer and our terms
say.] [This is the second time an invoice is paid late. So this time we charge late interest under
the Interest Act and late-payment compensation of 450 kr under the Act on compensation for
debt-collection costs. No reminder fee is added.] Is the invoice wrong, or do you need a few more
days? Call me on [number] or reply to this email and we will find a solution. Kind regards, [name
and company details]._

Use one of the two bracketed paragraphs: the first on a customer's first late invoice, the second
from the second.

**M8. Notice on the day the site is taken offline (day 30)**

```text
Ämne: Hemsidan för [Företag] är tillfälligt nedtagen

Hej [Förnamn],

Faktura [nummer] är fortfarande obetald. I dag har vi därför tillfälligt tagit ner hemsidan på [domän], som vi skrev den [datum]. Domänen och er mejl är inte påverkade.

Så fort fakturan är betald lägger vi ut sidan igen, inom en arbetsdag. Är den inte betald senast den [datum, dag 60] stänger vi sidan och avslutar avtalet.

Ni betalar ingenting för tiden som sidan ligger nere.

Vänliga hälsningar
[Förnamn] [Efternamn], WSM
[telefonnummer]
```

_Subject: The website for [Company] has been taken down temporarily. — Hi [Name], Invoice [number]
is still unpaid. Today we have therefore temporarily taken down the website on [domain], as we
wrote on [date]. The domain and your email are not affected. As soon as the invoice is paid we put
the site back, within one working day. If it is not paid by [date, day 60] we close the site and
end the agreement. You pay nothing for the time the site is down. Kind regards, [name], WSM._

**M9. Final notice (day 60)**

```text
Ämne: Hemsidan för [Företag] är stängd

Hej [Förnamn],

I dag har vi stängt hemsidan för [Företag] och avslutat avtalet, eftersom faktura [nummer] inte har betalats. Domänen [domän] är er och står kvar i ert namn. Texter och bilder som ni har skickat till oss får ni tillbaka om ni ber om det.

Det obetalda beloppet på [belopp] kr kvarstår.

Vill ni komma i gång igen längre fram är ni välkomna att höra av er.

Vänliga hälsningar
[Förnamn] [Efternamn], WSM
[telefonnummer]
```

_Subject: The website for [Company] is closed. — Hi [Name], Today we have closed the website for
[Company] and ended the agreement, because invoice [number] has not been paid. The domain [domain]
is yours and stays in your name. Texts and pictures you have sent us are returned if you ask. The
unpaid amount of [amount] kr remains owed. If you want to start again later on, you are welcome to
get in touch. Kind regards, [name], WSM._

Notes on the texts and the steps:

- M6 to M9 are drafts. The scripts say that the reminder and warning texts are not written yet;
  these are the texts for the lawyer to read (terms outline, questions 3 and 4).
- **The late-interest rate.** The texts name the law and not a percentage, because the rate can
  change on 1 January and 1 July. If a percentage is ever written out, check the Riksbank's
  reference rate first: 10 % applies only through 31 December 2026 (R13 Q10).
- **Taking a site offline** for non-payment rests on the terms. No statute for it was found, and no
  court case was read (R13 Q10, LOW–MEDIUM). What notice makes it safe is question 3 for the
  lawyer in the terms outline (unverified). No site is paused before the terms with these steps
  are in force.
- **A disputed invoice** stops the steps. The customer gets a written answer within 2 working days,
  and the steps continue only for the part that is not disputed — Proposed, OP-11.
- **A part payment** does not stop the steps, but it earns a phone call before the next one.
- **Debt collection** through a collection agency is not used at the start (terms outline,
  clause 6).
- **A customer who is declared bankrupt:** both founders the same day; the terms outline, clause 16,
  has the open legal question.

---

## 10. Cancellation, buy-out and offboarding

There is no binding period (D-08). A cancellation is handled as carefully as a sale, because it is
the visible opposite of the contracts owners have been burned by (R08 section B).

### A change of mind inside the 14 days (D-40) — Proposed, OP-17

Every new customer can cancel within 14 days of the written yes and get everything paid back in
full (D-40). This is WSM's own promise: the law gives a business buyer no right of withdrawal, sole
traders included (R13 Q9). The details below are CT-2 in the terms outline.

1. **Check the date.** The email arrived on or before the last day stated in S12. One email is
   enough and no reason is needed.
2. **Confirm the same day** with the 14-day variant of S15 in the scripts. It states the amount
   that is paid back, incl. moms, and the day by which it is paid.
3. **Stop the work.** A build in progress is stopped and frees its slot. A live site is taken down
   the same working day: status `closed`, and the website records are removed or repointed in the
   same sitting. The email records are untouched (D-48).
4. **Pay back everything paid to WSM:** start fee, one-off price, first monthly fee and extras.
   Within 10 days (CT-2), with a credit note for every invoice sent. Stop the recurring invoice.
   The moms part comes back out of the moms savings account. How the moms on the credit note is
   reported is (unverified).
5. **The domain** stays the customer's, also one registered during the 14 days (D-11). The
   registrar fee WSM paid is WSM's cost.
6. **The design and the code stay with WSM.** No handover package is made. The customer's own
   material is returned on request. A written transfer of rights already sent to a plan C customer
   lapses when the refund is paid, and the customer deletes the files (CT-2).
7. **Offboarding and deletion** as in the checklist and the table below.
8. **Record it.** CRM: date, reason, hours spent. The customer does not count as a paying customer
   (playbook P-12). Both founders look at every case at the Friday review.

Example: Salong Exempel said yes on Monday 15 February 2027, so the last day is Monday 1 March. The
site went live on 24 February. If the owner writes on Friday 26 February, the site is taken down
that day and 6,868.75 kr is paid back by Monday 8 March. WSM has lost about 10 hours of work.

Not covered by the 14 days: a later extra, a change of plan or a second site for the same customer
(CT-2). Open for the founders (Q-25): whether "everything" includes an extra already delivered,
such as a photo session held inside the 14 days. D-40 reads as yes.

### The day a cancellation arrives

1. Check who sent it. It should come from the contact person or the address in the order
   confirmation. If it comes from someone else, ask the contact person to confirm by replying. Who
   may cancel is an open legal question in the terms outline, clause 5.
2. Is it inside the 14 days? Then the steps above apply, not these.
3. Work out the last day of service (table below).
4. Send **S15** the same day. No attempt to talk the customer out of it, and no phone call unless
   they ask for one.
5. Stop the recurring invoice. Credit any invoice for a later month that is sent but not paid.
6. CRM: cancellation date, last day of service, plan, months as a customer, and the reason once the
   customer has answered.
7. Put the offboarding in the calendar for the first working day after the last day of service.

### The confirmation message

**S15** in the scripts, unchanged. Change the wording in both files or in neither.

```text
Ämne: Bekräftelse på uppsägning – [Företag]

Hej [Förnamn],

Vi bekräftar att ni har sagt upp hemsidan för [Företag]. Uppsägningen kom in [datum].

SÅ HÄR BLIR DET
- Tjänsten löper till och med [datum], den sista dagen i den månad som redan är betald. Sidan ligger uppe till dess.
- Efter det skickar vi inga fler fakturor.
- Domänen [domän] är er och står kvar i ert namn. [Er mejl påverkas inte.]
- Texter och bilder som ni har skickat till oss är era. Säg till om ni vill ha dem samlade i en mapp.

OM NI VILL BEHÅLLA SIDAN
[Ni kan köpa loss sidan för [belopp] kr exklusive moms ([belopp] kr inklusive moms) – 12 900 kr minus den startavgift ni har betalat. Säg till senast [datum].]
[Ni har betalat i 24 månader eller mer och får därför sidan utan kostnad om ni vill. Säg bara till senast [datum].]

Får vi fråga varför ni slutar? Ett ärligt svar hjälper oss att bli bättre.

Tack för tiden som kund, och lycka till!

Vänliga hälsningar
[Förnamn] [Efternamn]
WSM – [Bolagsnamn], org.nr [org.nr]
[telefonnummer] · [e-postadress] · [wsm-domän]
```

_Subject: Confirmation of cancellation – [Company]. — We confirm that you have cancelled the
website for [Company]; the cancellation reached us on [date]. What happens now: the service runs
until [date], the last day of the month already paid, and the site stays up until then; after that
we send no more invoices; the domain is yours and stays in your name; [your email is not affected];
texts and pictures you sent us are yours. If you want to keep the site: [buy-out for [amount] kr
excluding moms ([amount] kr including moms), tell us by [date]] or [you have paid for 24 months or
more and get the site free if you want it]. May we ask why you are leaving? Thank you for your time
as a customer, and good luck._

Use one of the two bracketed lines under "Om ni vill behålla sidan". The date in them is the last
day of service.

### The last day of service

The service runs to the end of the month already paid (D-09).

| When the cancellation arrives | Last day of service | Invoices |
|---|---|---|
| Inside the 14 days from the written yes | The same working day | Everything paid is refunded (D-40); see above |
| Before the invoice for next month is sent | Last day of the current month | The recurring invoice is stopped |
| After it is sent, before it is paid | Last day of the current month | The invoice is credited (terms outline, clause 5) |
| After next month is paid | Last day of next month | Nothing to credit |
| Annual prepayment | Last day of the current month | Refund for the unused months; how it is counted is CT-4 |
| Plan C within the 12 included months | The customer owns the site. Hosting runs to the end of the 12 months unless they want the files sooner | Nothing is refunded after the 14 days |

Example, a separate customer on plan A: the cancellation arrives on Wednesday 12 May 2027 and May
is paid. S15 goes out the same day. The last day of service is Monday 31 May. The June invoice is
never sent. The site goes offline on Tuesday 1 June. WSM's copy is deleted on Monday 30 August 2027,
90 days later (CT-6).

### Buy-out and free handover (D-12)

| Customer | Price excl. moms | Incl. moms |
|---|---|---|
| Plan A | 12,900 − 4,900 = 8,000 kr | 10,000 kr |
| Plan A, founding customer (CT-9) | 12,900 − 2,450 = 10,450 kr | 13,062.50 kr |
| Plan B | 12,900 kr | 16,125 kr |
| Plan A or B after 24 paid months | 0 kr, on request | 0 kr |
| Plan C | Nothing to buy: the customer owns the site | — |

Steps:

1. The customer asks in writing. The Sales lead confirms the price in writing the same day, excl.
   and incl. moms (D-49).
2. Invoice with 10 days (Proposed). Older unpaid invoices are paid first — Proposed, OP-12.
3. When the invoice is paid, WSM sends the written transfer of rights (D-47; terms outline, clause
   7a). The customer then owns the site on the same terms as a plan C customer. A free handover
   after 24 paid months gets the same transfer.
4. The Tech lead delivers the handover package within 10 working days (CT-8).
5. The customer leaves, and the offboarding checklist runs. Whether a customer can instead stay
   hosted on the care plan at 295 kr/month is CT-12 and is not settled.

Copyright stays with WSM unless it is transferred in writing, and only what the agreement names is
transferred (R10 section 8). So S12, S15 and the package are never the transfer; the one-page
written transfer is. It does not exist yet.

### What is handed over

| Case | The customer gets | When |
|---|---|---|
| Plan A or B, leaving without a buy-out | Their own texts, pictures and logo; the text WSM wrote about the business (CT-7); pictures from a paid photo session (CT-19); control of the DNS. Not the design or the code (D-11) | Within 30 days of asking (CT-6) |
| Plan A or B after a buy-out, or after 24 paid months on request | The written transfer and the full handover package | Within 10 working days |
| Plan C | The written transfer when the one-off price is paid; the full handover package whenever they ask | Within 10 working days |

The full handover package (CT-8, T-16), made with `pnpm export-site <slug>`. It is an export of the
finished site, not the repository; which of the two the customer gets is Q-31.

| Part | Content |
|---|---|
| `sida/` | The finished website as static files, ready to upload to any web host |
| `kallfiler/` | The site's own source: settings, texts and pictures, and the shared building blocks in the version used |
| `licenser.txt` | Where pictures, fonts and icons come from (the licence log, CC-4) |
| `dns.txt` | The domain's records as they are today |
| `LAS-MIG.txt` | The short instruction below |
| Original pictures | Everything the customer sent, and photo-session pictures, in full size |

Two things the Tech lead does before the package is sent:

- **The contact form.** It posts to WSM's own forms function and stops working when the site
  leaves. In the export it is replaced by an email link.
- **Licences.** Every picture and font in the package is one the customer may keep using
  (compliance checklist, A5.3).

It is sent as one archive through a private download link that expires, never as a public link.

**M10. The short instruction (`LAS-MIG.txt`)**

```text
LÄS MIG – hemsidan för [Företag]

Det här är hela er hemsida.

1. Mappen "sida" är den färdiga hemsidan. Den går att lägga upp hos vilket webbhotell som helst: ladda upp innehållet i mappen. Inget särskilt system behövs.
2. Mappen "kallfiler" är källfilerna: texter, bilder och inställningar. Den behövs bara om en webbutvecklare ska bygga vidare på sidan.
3. Filen "licenser" visar var bilder, typsnitt och ikoner kommer ifrån.
4. Filen "dns" visar hur domänen [domän] är inställd i dag.

BRA ATT VETA
- Domänen är er. För att visa sidan från ett nytt webbhotell ändras två adressposter för domänen. Be webbhotellet om hjälp, och rör inte posterna för e-post (MX).
- Kontaktformuläret skickade meddelanden via vår tjänst. I den här versionen är det ersatt med en mejllänk. Ert nya webbhotell kan hjälpa er med ett formulär.
- Den design och den kod som har gjorts för just er sida är er. Ni får ändra sidan och lämna den vidare till någon annan. De gemensamma byggblock som WSM använder i flera kunders sidor är fortfarande WSM:s, och ni har en permanent rätt att använda och ändra dem för er sida. Det står i den skriftliga överlåtelse som ni har fått.

Frågor? [e-postadress] eller [telefonnummer].
WSM – [Bolagsnamn], org.nr [org.nr]
```

_READ ME – the website for [Company]. This is your whole website. 1. The folder "sida" is the
finished website. It can be put on any web host: upload the content of the folder. No special
system is needed. 2. The folder "kallfiler" is the source: texts, pictures and settings. It is
needed only if a web developer is going to build further on the site. 3. The file "licenser" shows
where pictures, fonts and icons come from. 4. The file "dns" shows how the domain is set up today.
Good to know: The domain is yours. To show the site from a new web host, two address records for
the domain are changed. Ask the web host for help, and do not touch the records for email (MX). The
contact form sent messages through our service. In this version it is replaced by an email link.
Your new web host can help you with a form. The design and the code made for your particular site
are yours. You may change the site and pass it on to someone else. The shared building blocks that
WSM uses in several customers' sites are still WSM's, and you have a permanent right to use and
change them for your site. This is stated in the written transfer you have received. Questions?
[email] or [phone]._

The paragraph about rights is D-47 in the words of the draft clause in the terms outline. The
written transfer is the binding text, and what wording it needs is a question for the lawyer.

### Offboarding checklist

On the first working day after the last day of service, on day 60 of an unpaid invoice, or the same
working day for a change of mind inside the 14 days.

- [ ] Ask once where the domain should point now. Helping to point it elsewhere is a possible extra
      promise in the note under S15 and is not decided.
- [ ] Site status `closed`. The deployment is removed and the custom domain detached.
- [ ] **In the same sitting,** the website records are removed or repointed, so that the domain
      does not point at a deleted site (architecture, section 5). **MX and every other email record
      stay exactly as they are** (D-48). Snapshot and test email before and after.
- [ ] If the customer asked WSM to run the name servers (route 1): the zone is exported and control
      is handed to the customer within 2 working days of a request (CT-6). Otherwise the customer
      gets a written instruction naming the two records.
- [ ] **The domain stays with the customer** (D-11). They are told in writing that the registrar's
      yearly fee is theirs from now on, if WSM has been paying it (CT-18).
- [ ] Google Business Profile: ask the customer what the website link should be now, change it,
      then remove WSM as manager.
- [ ] Search Console property, uptime monitor and the form recipient are removed.
- [ ] The customer's own material is returned if they ask (CT-6).
- [ ] The password manager entries for this customer are deleted.
- [ ] Calendar: deletion day, 90 days after the last day of service.
- [ ] CRM: stage, reason, months as a customer. The Friday review reads the reason.

### Data deletion — Proposed, OP-12

| Data | Where | What happens |
|---|---|---|
| A proposal that got no reply: the level 1 image, the level 2 demo and the prospect file | Shared storage outside git; the private-link host | Deleted 21 days after it was sent (D-41). The same day after a "no" or a request, and the business goes on the do-not-contact list (D-42) |
| The live site and the preview | Hosting | Removed at offboarding |
| The site folder | The repository | Removed from `main` at offboarding. An export archive is kept on the shared drive for 90 days (CT-6), so that a buy-out is still possible, then deleted |
| Earlier versions of the site | Git history | They remain. Whether that is acceptable for a sole trader's details is an open question (unverified) |
| Original pictures and logo | Shared drive | Returned on request, deleted on day 90 |
| Messages from the site's contact form | Nowhere | WSM does not store them (CC-3) |
| Call recordings | Nowhere | Calls are never recorded (D-24) |
| Intake emails and change requests | Shared mailbox | Deleted 12 months after the last invoice was paid, unless a dispute is open |
| Offer, written yes, order confirmation, approval, cancellation | Customer records folder, outside git | Kept with the bookkeeping records |
| Invoices and bookkeeping records | Bookkeeping program | Kept as long as the bookkeeping law requires, understood to be seven years (unverified) |
| CRM row | Spreadsheet | Cut down to name, plan, dates and reason for leaving; deleted after 12 months |
| WSM's access: Google profile, registrar, Search Console, monitor | The services | Removed at offboarding |

A customer who asks for deletion earlier gets it earlier, except for what the bookkeeping law
requires WSM to keep (unverified). The retention periods above are working defaults and are on the
list for the legal review. A sole trader's name, number and organisation number are personal data;
a company's details are not (R13 Q3).

**M11. Deletion confirmation**

```text
Hej [Förnamn]! Nu har vi raderat vår kopia av hemsidan för [Företag] och de bilder och texter som ni skickade till oss. Fakturorna sparar vi så länge bokföringslagen kräver. Domänen [domän] står kvar i ert namn. Tack för tiden som kund! Hälsningar [Förnamn], WSM
```

_Hi [Name]! We have now deleted our copy of the website for [Company] and the pictures and texts
you sent us. We keep the invoices for as long as the bookkeeping law requires. The domain [domain]
remains in your name. Thank you for your time as a customer! Regards, [Name], WSM_

---

## 11. Tool stack for two people on a small budget

Rules for every tool (T-14): the account belongs to the company and is created with an address on
WSM's own domain; both founders are administrators with their own logins; two-step verification is
on; the login is in the password manager. A tool bought before the company exists is bought
privately and the receipt is kept (company set-up). Spending above 500 kr is agreed by both (D-33).

The choices are **Proposed, OP-13**. Names are well-known examples, not recommendations of one
vendor. Prices marked (unverified) were not researched in run 1: check the vendor's own pricing
page.

| Need | Recommendation | What to look for | Well-known examples | Cost per month |
|---|---|---|---|---|
| Shared inbox | One mail suite on WSM's domain. One shared address that customers see, delivered to both founders. Each founder also has a named mailbox for outreach (playbook P-6) | Own domain; shared mailbox or group with personal logins; SPF, DKIM and DMARC; calendar, spreadsheet and storage in the same suite; where data is stored and the data processing terms (to be researched, R06) | Google Workspace, Microsoft 365 | R02 section 2.6 lists Google Workspace Starter at USD 7 per user on annual billing. In kronor, roughly 60–100 kr per user for either suite (unverified) |
| One phone number | One Swedish mobile number that belongs to the company, on a second SIM or eSIM, with forwarding to the other founder when busy. No recording function: calls are never recorded (D-24) | The number shows when WSM calls and can be called back and texted; voicemail; both founders can answer; the subscription can be moved from a founder to the company and between operators | An ordinary mobile subscription from any Swedish operator. A cloud switchboard later, if calls are missed | About 100–300 kr for one subscription (unverified). Switchboard prices: to be researched |
| CRM | The suite's spreadsheet, as in the playbook, section 7. Tabs added by this document: Builds, Changes | Outside git (D-26); two logins; no share links; export possible | A CRM tool at about 300 active rows (playbook P-13) | 0 kr extra |
| Bookkeeping and invoicing | One Swedish program for both (D-45; company set-up, step 9) | Supports a handelsbolag; recurring invoices in advance; reminders that can carry late interest and the 60 kr fee; credit notes; matching of bank payments; two users; export in SIE format | Fortnox, Bokio, Spiris (formerly Visma eEkonomi) | About 200–360 kr (plan.md). Price indications in the table below |
| Password manager | One shared vault | Shared vault for two; two-step verification; a recovery kit on paper; secure notes for the accounts register (T-14) | 1Password, Bitwarden | 0–250 kr (unverified) |
| Uptime monitor | WSM's own scheduled check first (architecture milestone M4). An external service from about 20 live sites | A check every 5–10 minutes; looks for the business name on the page; warns before a certificate expires; alerts to both phones; the plan allows commercial use | UptimeRobot, Better Stack, StatusCake | 0–150 kr for up to 50 sites (unverified). Free plans may exclude commercial use (unverified) |
| Time log | No new tool. The Time log tab now; `timelog.csv` and `pnpm log` from milestone M4 (T-13) | Minutes per site and per type; under 20 seconds to log; a monthly total per site | Toggl Track or Clockify if a timer is wanted | 0 kr. Free tiers exist (unverified) |
| File storage for customer assets | The suite's shared drive, one folder per customer | Both founders, own logins; link sharing switched off; version history; where data is stored (to be researched, R06) | The drive included in Google Workspace or Microsoft 365 | Included in the mail suite (unverified) |

Price indications for bookkeeping and invoicing programs. They were read from comparison sites, not
from the vendors' own pages, and are assumed to be excl. moms (R10 section 5). The confidence
labels are the reports' own.

| Program | Reported price per month | Confidence |
|---|---|---|
| Bokio | Basic 269 kr, Premium 359 kr, Business 459 kr, Plus 599 kr on annual billing; invoicing add-on 89 kr on Basic. The free plan was reportedly removed in 2026; one source still lists 0 kr | LOW–MEDIUM (R10 section 5) |
| Fortnox | Bookkeeping alone 159–209 kr; sole-trader package 369 kr; Fortnox Access from 29 kr extra. Sources disagree. R11 found bookkeeping with invoicing at 329 kr on a 12-month plan, and invoices through its invoice service from 4.90 kr each | LOW (R10 section 5; R11 section 5.2) |
| Spiris (formerly Visma eEkonomi) | Starta 199 kr, Driva 349 kr, Skala 549 kr. One source says free for six months for firms under 12 months old. R11 found 269 kr with invoicing | LOW–MEDIUM (R10 section 5); LOW (R11 section 5.2) |
| An accounting firm, if the books are handed over | 500–5,000 kr a month, or 500–1,200 kr an hour | MEDIUM (R10 section 5) |

The price of a recurring-invoice feature was not found (R11 section 5.2). Whether each program
supports a handelsbolag is (unverified); check that first. Payment fees are in
[section 9](#9-money), "How customers pay".

Together: roughly 400–1,300 kr a month (our arithmetic from the ranges above; unverified). The
finance model has 3,000 kr a month for all fixed costs, which also has to cover the AI tools and
the insurance in D-46: 2,000–8,000 kr a year, about 170–670 kr a month (R10 section 10, LOW).

Folder per customer on the shared drive (never in git):

```text
Kunder/
└── <slug>/
    ├── 1-avtal/      offer, written yes, order confirmation, approvals, cancellation
    ├── 2-underlag/   intake answers, logo, pictures as received
    ├── 3-foton-wsm/  pictures from a paid photo session
    └── 4-avslut/     export archive, deletion note
```

The lead list and customer records live in the spreadsheet and on the shared drive only. They are
never in git, never in a chat tool and never pasted into an AI session (architecture, section 9).

---

## 12. Weekly operations review

Fifteen minutes every Friday, chaired by the Tech lead — Proposed, OP-14. It is item 4 of the
Friday review in the playbook (section 8), grown from 10 to 15 minutes. The numbers are read from
the Builds and Changes tabs, the time log and the bookkeeping program before the meeting, not
during it.

### Numbers to look at

| Area | Number | Limit or target |
|---|---|---|
| Registration, until all exist | Organisation number, F-skatt, moms number, bank account, insurance: which are in hand | The dates in [section 1](#dates-that-decide-what-can-be-delivered) |
| | Written yeses waiting for S12; approved designs waiting for an invoice | Each customer has been told a period |
| Builds | Builds in progress | At most 3 (OP-2) |
| | For each: WSM working days used; who it waits for and since when | 5 working days; parked after 5 working days of waiting |
| | Calendar days from yes to live, sites launched this week | More than 14 is bad (playbook P-16) |
| The 14 days | Customers still inside their 14 days, with the last day | Each has a date in the calendar |
| | Changes of mind this week; refunds due | Paid back within 10 days (CT-2) |
| Launches | Checklist exceptions; day-2, day-7 and day-14 checks due | None open |
| | Test email before and after every DNS change (D-48) | Both saved, every launch |
| | Google profiles not yet verified | Each has a date |
| Changes | Open requests; age of the oldest one without a reply | None older than 2 working days |
| | Quotes waiting for the customer's OK | Each has an owner |
| Minutes | Sites over 45 and over 60 minutes this month | Each over 60 has an OK or a later date |
| | Average support minutes per live site, last month | 20 (finance model); above 40 is its trigger |
| Health | Health checks done this month; monitor alerts this week | All sites checked by the 7th |
| Money | Invoices sent; payments received and matched | — |
| | Share of invoices paid late | 15–25 % is the plan (D-45) |
| | Overdue invoices: day count and next step with its date | No step missed |
| | Sites paused; sites reaching day 60 next week | Both founders have said yes |
| | Paying customers in total | At about 15–20, direct debit is added (D-45) |
| Leaving | Cancellations this week, with plan, months as a customer and reason | Reason recorded |
| | Offboardings and deletions due next week | In the calendar |
| Proposals | Proposals reaching day 21 next week with no reply | Deleted on the day (D-41) |
| Dates | Plan C sites reaching month 10; plan A and B sites reaching 24 paid months; domains expiring within 60 days | A named founder for each |

### Decisions to take

1. Which build gets the next free slot, and what start date the next written yes is given.
2. Whether a parked build gets one more reminder or, after 30 days, is cancelled.
3. Who sends which reminder or warning on Monday. Any pause or closing next week is confirmed by
   both founders now.
4. Which customer gets a phone call about repeated extra time.
5. One thing from this week's friction that moves into a kit, a checklist or a tool. A manual fix
   made on three sites is kit work.
6. Whether a trigger in the [finance model](../business/finance-model.md) has fired: support above
   40 minutes per site, more than 4 of the first 10 customers on plan B, cancellations above 6 % a
   month.
7. The week's numbers go into [`progress.md`](../../progress.md): live sites, monthly recurring
   income, cancellations, and the real values for delivery hours and support minutes.

Two dates for this agenda: on the first Friday after 1 January and after 1 July, check the new
reference rate for late interest (R13 Q10). On Friday 15 January 2027, read what the telephone-sales
inquiry proposes (R13 Q2).

---

## 13. New proposals in this document

None of these is in the decision log. Each stands as the working default until a founder confirms
or changes it.

| # | Proposed | Section |
|---|---|---|
| OP-1 | Delivery targets: 5 working days of WSM's own time from written yes to live, with the clock stopped while WSM waits for the customer; days spent waiting for WSM's own registration logged as a third state; the build starts at once although the 14 days run; a reply to every change request within 2 working days; two new CRM dates, "intake complete" and "preview sent" | 2 |
| OP-2 | At most 3 builds in progress; a fourth written yes gets a later start date in the order confirmation; a build that waits for the customer for more than 5 working days is parked and frees its slot | 2 |
| OP-3 | The 10 delivery hours: Sales lead 3 (meeting and offer 1.0, intake and text 1.25, Google profile 0.75), Tech lead 7 (build 4.0, corrections 1.0, compliance check 0.5, launch 1.5) | 2 |
| OP-4 | Intake: a sheet of 12 questions filled in by WSM first, sent with S12, confirmed in a 10-minute call within one working day; WSM writes all text; reminders on working days 3 and 6; nothing is guessed | 3 |
| OP-5 | Photo session for 1,900 kr: up to 60 minutes on site in Tyresö or a neighbouring area, 15 to 20 edited pictures | 3 |
| OP-6 | One review round is the plan, with all feedback in one reply; the second round in CT-10 is a reserve; the approval is one written reply that covers the design and the facts | 4 |
| OP-7 | Google Business Profile: access requested on day 0, launch does not wait for Google's verification, complete within 5 working days of launch, 45-minute budget | 6 |
| OP-8 | Handover: two additions to S14 (reply time, in brackets until confirmed; the block about form messages); one queue in the shared inbox; phone answered on weekdays 9–17 | 7 |
| OP-9 | Care: the 60 minutes are counted in real minutes per calendar month and only the time beyond them is invoiced in started 15-minute blocks; a line to the customer from 45 minutes; a choice between waiting to the 1st and paying; a monthly 10-minute health check that is not counted against the customer; a check-in line after three quiet months | 8 |
| OP-10 | Payment terms: 10 days on the first invoice, extras and buy-out; launch only when the money is visible in WSM's account; an unpaid first invoice gets a reminder on day 5, a call on day 14 and is closed on day 30 without being chased | 9 |
| OP-11 | Inside D-10 and CT-5: phone calls around day 10 and day 28; an SMS with the written warning; both founders say yes before a site is paused or closed; a step never moves earlier than its day; later months are credited when a site is paused and invoicing restarts with the next calendar month after payment; a disputed invoice stops the steps; Kronofogden only after day 60 and only when both founders agree | 9 |
| OP-12 | Offboarding: the site goes offline on the first working day after the last day of service; older invoices are paid before a buy-out; exported sites get an email link in place of the form; the retention table (90 days for WSM's copy as in CT-6, 12 months for mailbox threads and the CRM row, bookkeeping records as the law requires) | 10 |
| OP-13 | Tool stack: one mail suite for inbox, calendar, spreadsheet and storage; one company-owned mobile number; one Swedish bookkeeping program with recurring invoices; one password manager; WSM's own uptime check first; no separate time-tracking tool | 11 |
| OP-14 | A 15-minute operations review every Friday, chaired by the Tech lead, as item 4 of the playbook's Friday agenda | 12 |
| OP-15 | The Swedish texts M1 to M12, the intake sheet and the short lines in sections 2, 3, 6 and 8 are drafts; once agreed they move into `scripts-sv.md` | All |
| OP-16 | Onboarding: a plan B customer whose credit report shows payment remarks or debts is offered plan A or C; one line in S12 names the data-processing agreement | 3 |
| OP-17 | The 14-day routine: confirmation the same day, the site down the same working day, everything paid back within 10 days with a credit note (CT-2), the case read at the Friday review | 10 |

Questions this document raises for the founders:

1. One review round (OP-6) or two (CT-10): what is the customer told?
2. Is 10 days the payment term on the first invoice? S12 still has "[X] dagar".
3. Does plan A's first invoice carry the first monthly fee together with the start fee (CT-3)?
4. How are the 60 minutes counted: real minutes (OP-9), or every request rounded up to 15 minutes
   (one reading of CT-10)?
5. Must both founders agree before a site is paused on day 30?
6. The Friday review is 30 minutes in the plan and 60 in the playbook. Which is it, with these 15
   minutes inside?
7. Which hours is the shared phone answered (Q-11)?
8. What does the 1,900 kr photo session include?
9. After a buy-out or a free handover, may the customer stay hosted on the 295 kr care plan
   (CT-12)? The offboarding differs.
10. Is three builds at once the right limit, and are you comfortable giving the fourth customer a
    later start date?
11. If a customer approves the design and then, after the 14 days, does not pay the first invoice,
    does WSM chase the start fee?
12. The 14 days (Q-25): is the refund paid within 10 days, and does "everything" include an extra
    that is already delivered?
13. Late charges (Q-32): the 60 kr with the written warning and the 450 kr from the second late
    invoice? Would you ever go to Kronofogden over a monthly fee?
14. Plan B: what in a credit report stops the order, and is plan A or C offered instead (OP-16)?
15. If a customer has approved a design and F-skatt has not arrived: wait, or one invoice through
    an invoicing company (company set-up P-4; plan.md, Phase 1)?

---

## 14. Unverified facts in this document

### Corrected since draft 1

- A sole trader has **no** statutory right of withdrawal after a sales call, and no other business
  buyer has one either (R13 Q9). Draft 1 said a sole trader "may have" one and left the 14 days as
  an option. They are now WSM's own promise to every new customer (D-40).
- What may be charged for late payment is no longer unverified: 10 % interest a year through
  31 December 2026, 450 kr under *lag (1981:739)* 4 a §, a 60 kr reminder fee if agreed, 300 kr at
  Kronofogden. The 60 kr and the 450 kr cannot both be charged on one invoice (R13 Q10).
- Nothing can be invoiced before F-skatt and the moms number exist. The first invoice is late
  January or February 2027 (R13 Q4, Q8).
- R10, R11 and R12 are fact-checked reports, not unchecked drafts.
- Outreach rows: four contacts on days 0, 2, 5–7 and 14 (D-43), not days 0, 2, 6 and 12. Level 1
  takes 10 minutes and level 2 takes 45 (D-20), not 15 and 60. The score runs to 7 and a visible
  gap is required, not "5 of 10". Seven plain-language terms, not six.
- More than 14 days from yes to live is bad (playbook P-16), not more than 30.
- The DNS stays where it is at every launch. Name servers move only on the customer's written
  request (D-48). Draft 1 let WSM choose between two routes.
- Late payers: one company in four, and 17 % of small firms' invoices (R11 section 5.4), not "one
  in five".
- Moms is 25 % (R13 Q6); a business website must show the details in R13 Q11; a sole trader's
  organisation number is the personal identity number (R13 Q3); a data-processing agreement is
  called for when WSM hosts a form (R10 section 9). All four were marked unverified in draft 1.

### Still unverified

| # | Statement (unverified) | Section | Check with | Priority |
|---|---|---|---|---|
| 1 | A payment term as short as 10 days is valid between businesses when it stands in the offer and the order confirmation | 9 | riksdagen.se, räntelagen (1975:635); a lawyer | High |
| 2 | The reminder fee is 60 kr and must be agreed no later than when the debt arose; a collection demand is 180 kr. The amounts come from secondary guides (R13 Q10, MEDIUM) | 9 | riksdagen.se, lag (1981:739) and förordning (1981:1057) | High |
| 3 | The late-interest rate from 1 January 2027; from which day interest runs; whether moms is added to a reminder fee or to interest | 9 | riksbank.se; an accountant | High |
| 4 | What notice makes it safe to take a website offline for non-payment. No statute or court case was read (R13 Q10) | 9 | A lawyer | High |
| 5 | Who is bound by a written yes given before the handelsbolag is registered | 1 | A lawyer | High |
| 6 | Whether WSM is a processor for contact-form data in this set-up. No guidance specific to web agencies was found (R10 section 9) | 5 | imy.se; a lawyer | High |
| 7 | Whether "Godkänd för F-skatt" must stand on the invoice. The list of required fields was read by R10 from an extract and not re-read in the fact-check | 9 | skatteverket.se | Medium |
| 8 | Whether invoicing a service fee in advance needs particular wording; when the moms on it is reported; how the moms on a credit note for a 14-day refund is reported | 9, 10 | skatteverket.se; an accountant | Medium |
| 9 | Bookkeeping records, invoices included, must be kept for seven years, and that duty comes before a request for deletion | 10 | Bokföringsnämnden, bfn.se; skatteverket.se; imy.se | Medium |
| 10 | Retention of customer emails and CRM rows for 12 months after the relationship ends is acceptable; whether a closed customer's details may remain in git history | 10 | imy.se | Medium |
| 11 | Whether the law obliges a sole trader to publish the organisation number on the website | 3 | konsumentverket.se; skatteverket.se | Medium |
| 12 | Restaurants' duties on allergen information; consumer prices must include moms | 3 | livsmedelsverket.se; konsumentverket.se | Medium |
| 13 | The current .se rules for changing the holder of a domain; how a registrar account registers a domain for another holder; the yearly fee | 5, 10 | internetstiftelsen.se; the registrar's own pages; R04 | Medium |
| 14 | Google Business Profile: verification is chosen by Google and can take days to weeks; regaining access to a profile can take days or longer; the roles are primary owner and manager | 6 | Google's own Business Profile help pages | Medium |
| 15 | Google's review rules and marketing law may forbid tying a discount to a review | 6 | Google's review policy; konsumentverket.se | Medium |
| 16 | What a sole trader must be told when WSM takes a credit report, and whether the order may depend on it | 3 | imy.se; a lawyer | Medium |
| 17 | Bank fees for direct debit and Swish: read by R11 from the banks' pages but not re-checked; set-up fees not found; whether Swish supports recurring payments; the Stripe Billing surcharge | 9 | The chosen bank's own price list; stripe.com | Medium |
| 18 | Bookkeeping and invoicing programs: the vendors' own price pages were not read; whether each supports a handelsbolag; the price of recurring invoices | 11 | The vendors' own pricing pages | Medium |
| 19 | The price of professional-indemnity insurance, 2,000–8,000 kr a year (R10 section 10, LOW) | 5, 11 | Three quotes | Medium |
| 20 | What wording gives a customer a lasting right to use and change the site, including WSM's shared building blocks, after a handover | 10 | A lawyer; prv.se | Medium |
| 21 | Whether the telephone-sales inquiry that reports on 15 January 2027 touches sales to businesses | 1 | regeringen.se, after 15 January 2027 | Medium |
| 22 | Waiting for content is the usual cause of delay in small website projects | 3 | WSM's own time log after five customers | Low |
| 23 | Most late invoices are forgotten, not refused; the share of late invoices among micro-businesses | 9 | WSM's own invoice log | Low |
| 24 | The paint-time and layout-shift limits in T-11 are Google's published "good" values | 4 | Google's own developer documentation | Low |
| 25 | Mail suites: roughly 60–100 kr per user per month for Google Workspace or Microsoft 365; storage is included | 11 | The vendors' own pricing pages | Low |
| 26 | A mobile subscription costs about 100–300 kr a month; a subscription can be moved from a private person to a company | 11 | The operators' own pricing pages | Low |
| 27 | Password managers (1Password, Bitwarden) cost 0–250 kr a month for two users | 11 | The vendors' own pricing pages | Low |
| 28 | Uptime monitors (UptimeRobot, Better Stack, StatusCake) cost 0–150 kr a month for up to 50 sites; free plans may exclude commercial use | 11 | The vendors' own pricing pages and terms | Low |
| 29 | Toggl Track and Clockify have free tiers | 11 | The vendors' own pricing pages | Low |
| 30 | It often takes a while before Google shows a new site (said in S14) | 7 | Google's own Search documentation | Low |
