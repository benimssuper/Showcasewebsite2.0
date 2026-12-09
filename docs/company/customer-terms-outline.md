# Customer terms outline

_Status: Draft v1, 9 December 2026. Items marked (unverified) are on the verification backlog._

## Purpose

A plain-language outline of WSM's customer agreement (*allmänna villkor*): what each clause says,
which decision it implements (D-07 to D-17) and which legal questions are still open. It is a brief
for a lawyer or a standard-terms review, not final legal text, and it is not sent to customers as
"the terms" before that review. This is preparation material, not legal or tax advice.

## How to read this outline

- [`../decisions.md`](../decisions.md) is the source of truth. D-09 to D-12, D-14, D-15 and D-17 are
  **Proposed**, and so is the 60-minute limit in D-13. The founders confirm or change them through
  Q-01, Q-14, Q-15 and Q-17 in [`../open-questions.md`](../open-questions.md). If a decision
  changes, this outline changes with it. D-18, D-24 and D-37 are included where they touch the
  contract.
- The [plan](../../plan.md) has the terms reviewed by a lawyer or a start-up adviser before the
  first customer signs. The list of questions for that review is at the end.
- Where the agreement needs a choice that the decision log does not make, the choice is marked
  **Proposed (new)** with an ID, CT-1 to CT-20, and listed in
  [Proposals in this outline](#proposals-in-this-outline). Each one stands as the working default
  until the founders change it.
- Every statement about what the law says is marked **(unverified)**. Research status on 9 December
  2026: R01, R02, R08 and R09 are finished. R10 (company, tax, contracts) and R11 (outreach rules,
  payments) lie in the research folder as drafts written the same day; they are sourced from search
  extracts, have not been fact-checked, and the [research index](../research/README.md) still lists
  them as not done. Where a draft supports a statement, the pointer reads "R10 draft, section 8".
  The statement stays (unverified) until the fact-check has run.
- All amounts are SEK excluding moms unless stated. Moms of 25 % (unverified) is added on the
  invoice.
- Swedish text meant for customers is followed by an English gloss in italics. Swedish terms are
  explained in the [glossary](../glossary.md).

## The agreement on one page

### The documents

| # | Document | What it does | Where the text is |
|---|---|---|---|
| 1 | Offer (*offert*) by email | States what the customer gets, the three ways to pay and the six terms in plain language | S11 in [`../sales/scripts-sv.md`](../sales/scripts-sv.md) |
| 2 | The customer's written yes | The order. A reply to the offer email, in the customer's own words | The customer's email |
| 3 | Order confirmation (*orderbekräftelse*) | Confirms plan, price, extras and the two parties; starts the agreement | S12 in the scripts, with the wording in [Order confirmation wording](#order-confirmation-wording) below |
| 4 | General terms (*allmänna villkor*) | The standing terms, published on WSM's website (D-19) | This outline, after legal review |
| 5 | Data processing agreement (*personuppgiftsbiträdesavtal*) | Covers the contact-form data WSM handles for the customer | Appendix to the general terms; not drafted yet |
| 6 | Price list | Plans A, B, C and the extras | [`../business/offer-and-pricing.md`](../business/offer-and-pricing.md) |

If two documents disagree, the order confirmation wins over the offer, and both win over the general
terms (CT-1).

### The order of events

1. WSM sends the offer by email after a call or a meeting. Nothing said on the phone counts (D-24).
2. The customer answers yes in writing. WSM sends the order confirmation the same day.
3. The customer answers the intake questions. WSM builds the site and sends a private preview link.
4. The customer approves the design in writing, or says what should change.
5. WSM sends the first invoice (D-09). When it is paid, the site goes live on the customer's domain.
6. Monthly fees are invoiced in advance. Changes are made by message (D-13).
7. The customer can cancel at any time by email (D-08).

## Proposals in this outline

None of these is in the decision log yet. Each is a working default, written so that the outline is
complete enough for a lawyer to react to.

| ID | Proposed (new) | Why | Clause |
|---|---|---|---|
| CT-1 | WSM sells to businesses only. The agreement is the offer, the written yes, the order confirmation, the general terms and the data processing agreement. The order confirmation wins if they disagree. | Consumer law is a different, heavier set of rules. One clear order of precedence avoids arguments. | 1 |
| CT-2 | Until the customer has approved the design, the order can be withdrawn at no cost. This follows from D-08 and D-09 and is now said openly. In addition, **if the legal check has not answered the sole-trader question before the first order confirmation is sent:** every customer may withdraw within 14 days of the written yes and get back anything paid. | A sole trader who is phoned by a seller may have a statutory 14-day right of withdrawal (unverified; R11 draft, section 2.2). Building usually takes most of those 14 days, so the cost is small. | 1, 5 |
| CT-3 | First invoice: plan A, start fee plus the first monthly fee; plan B, the first monthly fee; plan C, the one-off price. Payment terms 10 days. The site goes live when the invoice is paid. | D-09 and D-17 say payment comes before launch but not what the first invoice contains. | 4 |
| CT-4 | Monthly fees follow calendar months. The invoice for a month is sent around the 15th of the month before and is due on the last day of that month. The days left in the launch month are not charged. With annual prepayment, a customer who leaves is refunded the amount paid minus the months used at the ordinary monthly price. | "Invoiced in advance" (D-09) needs dates. With these dates the site is never online for more than one unpaid month. | 4 |
| CT-5 | Timing inside D-10: a free reminder about 5 days after the due date; the written warning on day 14, naming the date the site goes offline; offline on day 30; closed on day 60, counted from the due date. Statutory interest and late-payment compensation may be charged from the written warning. No fee for the weeks the site is offline, and no reconnection fee before day 60. | D-10 gives the steps and two of the dates. The rest is needed to run it. | 6 |
| CT-6 | After the agreement ends: the site leaves WSM's hosting at the end of the paid month; the domain's email records are untouched, and only the web records are removed or repointed; control of the DNS is handed over within 2 working days of a request; the customer's own material is returned within 30 days of a request; WSM keeps a copy of the site for 90 days and then deletes it; a buy-out is possible as long as the copy exists. | "Never held hostage" (D-10) has to work in practice when WSM manages the DNS. The [architecture](../tech/architecture.md) explains why web records cannot be left pointing at a removed site. | 5, 7 |
| CT-7 | Text that WSM wrote about the customer's business may be kept and reused by the customer after leaving, on every plan. | D-11 covers text the customer supplies, not text WSM writes from the intake. Withholding it would look petty and is worth nothing to WSM. | 7 |
| CT-8 | "The site" at a handover (plan C, buy-out, free handover) means a package with the finished site files, the site's own source (settings, texts, pictures) and the shared WSM building blocks in the version used, delivered within 10 working days, with a perpetual written right to use and change those blocks for that site. WSM keeps its starter kits, shared blocks and tools, and may reuse them. Moving the site to another host is paid work. | D-11 and D-12 say "the site" without defining it. WSM's shared code is in every customer site (D-35, D-39). The content of the package is the same as T-16 in the [architecture](../tech/architecture.md); the 10 days and the paid move are added here. | 7, 8 |
| CT-9 | "24 paid months" means 24 monthly fees paid under one unbroken agreement. A founding customer's buy-out price uses the start fee actually paid: 12,900 − 2,450 = 10,450 kr. | D-12 does not say whether a break resets the count, and D-18 changes the start fee. | 8 |
| CT-10 | Change time is counted in started 15-minute blocks per calendar month. WSM says so before starting anything that will pass the 60 minutes, and never invoices extra time without a written OK. Two rounds of adjustments before the design is approved are included; more rounds count as change time. | D-13 sets the allowance but not how it is measured. | 2, 9 |
| CT-11 | Service levels: a reply within 2 working days (Monday to Friday, not public holidays); small changes normally done within 5 working days; a site that is down is worked on the same working day; hosting is best effort with no uptime guarantee; the latest approved version can be restored from version control. | The customer needs to know what "support" means. The numbers are promises two people can keep. | 11 |
| CT-12 | The care plan (295 kr/month, D-07) contains the same service as plan C's first 12 months: hosting, SSL, backups, support and the 60 minutes. It is open to every customer who owns their site: plan C after month 12, and plan A or B after a buy-out or a free handover. | D-07 names the care plan without describing it. **Consequence to decide on:** a plan A customer can go from 595 to 295 kr/month after 24 paid months by asking for the handover. The alternative is that a handover always means leaving WSM's hosting. | 4, 8 |
| CT-13 | Plan C at the end of month 12: WSM writes 60 days before. The customer chooses the care plan or takes the files. With no answer after two reminders, the site goes offline 30 days after the included period ends. | Plan C needs an ending that does not rely on silence becoming a subscription. | 4 |
| CT-14 | Liability: capped at the fees the customer paid in the 12 months before the damage; no liability for indirect loss such as lost sales or bookings; a claim must be made in writing within 3 months of discovery; the cap does not apply to intent or gross negligence. | Matches the measure named in [company set-up](company-setup-sweden.md). In a handelsbolag the founders are understood to be personally liable for its debts (unverified; D-29). | 14 |
| CT-15 | Price changes: none in a customer's first 12 months; after that at most once per calendar year, with 60 days' written notice. The buy-out price in the order confirmation never rises. | With no binding period the customer can always leave, but a clear rule is part of the trust kit (D-24). | 15 |
| CT-16 | WSM may end the agreement with 3 months' written notice. During the notice period a plan A or B customer can buy out on D-12 terms. WSM may end it at once for the reasons listed in clause 16. | WSM needs a clean exit that still lets the customer keep the site. | 16 |
| CT-17 | WSM may transfer the agreement to a company owned by the same founders by giving notice (P-9 in [company set-up](company-setup-sweden.md)). Changes to the general terms need 60 days' notice. | The move from handelsbolag to aktiebolag (D-29) must not require every customer to sign again. | 17 |
| CT-18 | WSM pays the registrar's yearly fee for one .se domain while the agreement runs. The customer is always the registered holder. After the agreement ends the customer pays the registrar. WSM manages DNS on the customer's behalf. | D-14 says "connection" of a domain and does not mention the fee. The [finance model](../business/finance-model.md) assumes WSM pays it, and buyers expect the domain inside one price (R08). The alternative is that the customer pays the registrar from the start, which makes the ownership unmistakable. The [architecture](../tech/architecture.md) lists this as a question for the founders. | 2, 7 |
| CT-19 | Photos taken by WSM at a paid photo session (D-15): the customer gets a perpetual right to use them in its own marketing, also after leaving. WSM uses them elsewhere only with permission. | D-11 covers photos the customer supplies, not photos WSM takes. | 3, 7 |
| CT-20 | Disputes: Swedish law; the parties talk first; then the general courts, with the district court where WSM is registered as first instance. | Arbitration costs more than any dispute here is worth. | 18 |

## Clause-by-clause outline

Each clause has three parts: what it says in plain language, what it implements, and the open legal
questions. The final terms should be about two pages, in Swedish, in the same plain style as the six
points on the website.

### 1. Parties and how the agreement is made

**Implements:** D-02, D-09, D-24; CT-1, CT-2.

**In plain language**

- The agreement is between WSM (registered company name, organisation number, address) and the
  customer, a business identified by name and organisation number.
- WSM sells to businesses only (CT-1). The person who answers yes confirms that they may sign for
  the business.
- An agreement exists only when the customer has answered yes in writing to a written offer and WSM
  has sent an order confirmation. Nothing said on the phone or in a meeting binds either side.
- Until the customer has approved the design, the customer can withdraw the order at no cost (CT-2).
- The documents and their order of precedence are those in the table above (CT-1).

**Open legal questions**

- Between businesses an oral yes is understood to be binding in Swedish law, with the seller
  carrying the burden of proof (unverified; R10 draft, section 8; R11 draft, section 1.3). Does
  WSM's own statement that only a written yes counts remove any doubt, for both sides?
- A sole trader who is phoned by a seller may have a 14-day right of withdrawal, extended if the
  seller does not inform about it; a company (AB) is understood to have none (unverified; R11 draft,
  section 2.2, flagged there as the top item to check). If it exists: does it apply when WSM
  phoned first but the order was placed later by email, when does the period start for a service,
  and what may WSM keep for work done at the customer's request?
- Is a reply email good enough proof of the order and of the approval, or should a simple
  e-signature be used?
- A sole trader's organisation number is understood to be the owner's personal identity number
  (unverified). The order confirmation is then personal data and is stored accordingly.
- A yes that arrives before WSM is registered: there is no company to be the party. The working
  rule in the [outbound playbook](../sales/outbound-playbook.md) (its P-20) is that order
  confirmations wait until the company exists.

### 2. What WSM delivers

**Implements:** D-03, D-14, D-36, D-37; CT-10, CT-18.

**In plain language**

- A website designed and built for this business: one long page or up to about 5 pages. The order
  confirmation lists the pages.
- Swedish text written by WSM from a short intake that the customer answers.
- Hosting, SSL certificate and backups.
- Connection of the customer's .se domain, registered in the customer's name. WSM pays the
  registrar's yearly fee for one domain while the agreement runs (CT-18, to be settled by the
  founders).
- Booking link or embed, menu or price list, opening hours, contact form, click-to-call button, map.
- Set-up or clean-up of the Google Business Profile, in the customer's own Google account with WSM
  as manager.
- Basic local SEO: titles, descriptions, structured business data. No promise about search ranking.
- Changes by message, up to 60 minutes a month (clause 9).
- Support in Swedish and English.
- The customer does not get a login or an editing tool. WSM makes the changes (D-36).
- How delivery works: intake, build, private preview, written approval, first invoice, launch. Two
  rounds of adjustments before approval are included (CT-10).
- WSM states a target date, not a guaranteed one. If the customer has not answered the intake or
  the preview within 30 days and two reminders, WSM may cancel the order at no cost to either side.

**Open legal questions**

- Is "up to about 5 pages" precise enough, or must the general terms define a page?
- What standard of work is implied for a service like this if the terms say nothing (unverified),
  and should the terms state one?
- Does a target date without a guarantee need special wording to hold?

### 3. What is extra

**Implements:** D-15, D-17 (1); CT-19.

**In plain language**

| Extra | Price, excl. moms |
|---|---|
| On-site photo session | 1,900 kr |
| English or other language version | 1,900 kr |
| Extra page | 900 kr |
| Business email set-up | 900 kr + the mailbox cost |
| Change time beyond the included 60 minutes | 750 kr/hour |
| Webshop (cart and checkout) | Separate written quote; always on a hosted shop platform, never custom checkout code |

- An extra is ordered in writing and the price is confirmed in writing before work starts.
- The mailbox is the customer's own account with the mail provider, and so is the shop platform.
  Their fees are not WSM's fees (clause 12).
- Photos from a photo session: the customer may use them freely in its own marketing, also after
  leaving (CT-19).
- A webshop is a separate agreement with its own terms. This outline does not cover it.

**Open legal questions**

- Photo session: who is the copyright holder, and what wording gives the customer a lasting right
  to use the photos (unverified)?
- People in the photos (staff, guests): whose job is it to get their consent, WSM's or the
  customer's (unverified)?

### 4. Prices, moms and invoicing

**Implements:** D-07, D-09, D-17 (2), D-18; CT-3, CT-4, CT-12, CT-13.

**In plain language**

| | A. Start + månad | B. Bara månad | C. Engångspris |
|---|---|---|---|
| Start or one-off | 4,900 kr | 0 kr | 12,900 kr |
| Monthly | 595 kr | 995 kr | 0 kr for 12 months, then an optional care plan at 295 kr |
| First invoice, sent when the design is approved (CT-3) | Start fee + first month | First month | One-off price |
| Founding-customer price, first 5 customers (D-18) | Start fee 2,450 kr | Not defined | Not defined |

- All prices exclude moms. Moms is added on every invoice. To a customer who cannot deduct moms,
  WSM also states the price including moms (see [offer and pricing](../business/offer-and-pricing.md)).
- No invoice is sent before the customer has approved the design in writing. The site goes live on
  the customer's domain when the first invoice is paid. This applies to every customer, restaurants
  and cafés included (D-17).
- Monthly fees are invoiced in advance, by calendar month (CT-4).
- Plan C includes 12 months of hosting and support from the launch date. What happens after month
  12 is in CT-12 and CT-13.
- Annual prepayment: pay for 10 months, get 12. The customer can still leave and is refunded for
  the unused part (CT-4 proposes how it is counted).
- The founding-customer price and what the customer gives in return are written into the order
  confirmation (clause 17).

**Open legal questions**

- What must a Swedish invoice contain (unverified; R10 draft, section 8 lists the fields)? Check
  with Skatteverket before the invoice template is made.
- Is 10 days a payment term that needs to be agreed, and is it agreed by standing in the order
  confirmation (unverified)?
- Approval, then a change of mind before paying: D-09 implies that the start fee or one-off price
  is owed from the written approval. Is that enforceable, and how should the terms say it? Whether
  WSM would in fact chase it is a business choice for the founders.
- Which customers cannot deduct moms (unverified)?

### 5. No binding period and how to cancel

**Implements:** D-08, D-09; CT-2, CT-6.

**In plain language**

- There is no binding period and no notice period beyond the paid month.
- The customer cancels by email to one named address. WSM confirms within 2 working days and
  states the last day of service.
- The service runs to the end of the month already paid. An invoice for a later month that has
  been sent but not paid is credited.
- The start fee and the one-off price are not refunded. This follows from the price tables in
  [offer and pricing](../business/offer-and-pricing.md).
- What happens next is in clause 7 and in the paragraph
  [What happens when you cancel](#what-happens-when-you-cancel) (CT-6).

**Open legal questions**

- Is an email enough as a "written" cancellation in every case, and who at the customer may send
  it?
- Does a no-refund rule for the start fee and one-off price hold if the customer cancels very soon
  after launch?
- If a statutory right of withdrawal applies to sole traders (clause 1), how do the two rules fit
  together?

### 6. Late payment and the suspension steps

**Implements:** D-08, D-10; CT-5.

**In plain language**

| Day, counted from the due date | Step | What the customer receives |
|---|---|---|
| 0 | Invoice due | — |
| About 5 (CT-5) | Reminder | A friendly email with a copy of the invoice. No charge. |
| 14 (CT-5) | Written warning | An email with the amount, the date the site will go offline and how to avoid it |
| 30 (D-10) | The site is replaced by a neutral page | A notice the same day. The page says only that the site is temporarily unavailable. It does not mention payment or WSM. |
| 60 (D-10) | The site is closed and the agreement ends | A final notice. Clause 7 applies. What is owed is still owed. |

- The domain and the email are never touched (D-10). Only the web content changes.
- The neutral page shows the business name and one line: _"Sidan är tillfälligt otillgänglig."_
  (_The site is temporarily unavailable._) It says nothing about why. Whether it may also show the
  business's phone number is open; the same question is in the
  [architecture](../tech/architecture.md).
- If the customer pays before day 60, the site is back within one working day at no extra charge.
- The customer is not charged for the weeks the site is offline (CT-5).
- The same steps apply to any undisputed invoice under the agreement.

D-10 says "closed after 60 days". This outline reads that as 60 days after the due date, not 60
days after the site went offline. The founders should confirm (Q-17).

**Charges WSM may be allowed to make — all (unverified)**

| Charge | What the rule is understood to be (unverified) | Where to check | Working default |
|---|---|---|---|
| Late interest (*dröjsmålsränta*) | The Riksbank reference rate plus 8 percentage points, under räntelagen (1975:635) (unverified; R10 draft, section 8; R11 draft, section 5.3) | riksdagen.se for the act; riksbank.se for the current rate | Reserved in the terms; charged from the written warning |
| Late-payment compensation (*förseningsersättning*) | 450 kr from a business customer, without prior agreement (unverified; R11 draft, section 5.3) | riksdagen.se, räntelagen | Reserved; the founders decide whether to use it |
| Reminder fee (*påminnelseavgift*) | 60 kr, only if agreed when the debt arose, under lag (1981:739) (unverified; R11 draft, section 5.3) | riksdagen.se | Not charged: the first reminder is free |
| Debt-collection demand (*inkassokrav*) | 180 kr (unverified); rules for collecting one's own claims to be researched | riksdagen.se; imy.se | Not used at the start |
| Payment order (*betalningsföreläggande*) | 300 kr application fee at Kronofogden, recoverable from the debtor (unverified; R10 draft, section 8) | kronofogden.se | Last step, for claims worth the effort |

**Open legal questions**

- No statute is known that governs taking a site offline for non-payment; it has to rest on the
  terms (unverified; R10 draft, section 8). What notice and what wording make the steps safe?
- If the customer disputes an invoice in good faith, may WSM still suspend? A common solution is
  that the undisputed part must be paid and the disputed part does not trigger suspension.
- Could suspension expose WSM to a claim for the customer's lost business, and does clause 14
  cover that?
- Should an unpaid invoice for a small extra be able to trigger the same steps as an unpaid
  monthly fee?
- Which of the charges above may be combined (unverified)?

### 7. Ownership and licence

**Implements:** D-10, D-11; CT-6, CT-7, CT-8, CT-18, CT-19.

**In plain language**

| Thing | Who owns it | Notes |
|---|---|---|
| The domain | Always the customer | Registered in the customer's name with the customer's own email as contact. WSM is never the holder. WSM manages DNS on the customer's behalf and hands over control within 2 working days of a request (CT-6, CT-18). |
| Text, photos and logo the customer supplies | Always the customer | WSM may use them to build, host and show the site while the agreement runs. |
| Design and code, plans A and B | WSM while the subscription runs | The customer has the right to use the site as long as the fees are paid. Buy-out and handover are in clause 8. |
| The finished site, plan C | The customer, once the one-off price is paid | "The site" is defined in CT-8. |
| WSM's starter kits, shared building blocks and tools | Always WSM | At a handover the customer gets a perpetual right to use and change the blocks that are part of its own site (CT-8). |
| Text WSM wrote for the customer | The customer may keep and reuse it (CT-7) | |
| Photos from a paid photo session | The customer may use them freely (CT-19) | |
| The Google Business Profile | The customer | WSM is a manager and removes itself when the agreement ends. |
| Third-party parts: fonts, icons, stock images, open-source code | Their owners | Used under their licences, logged per site (see the [compliance checklist](compliance-checklist.md)). WSM uses only material the customer may keep using after a handover. |

- WSM shows a customer's site as an example only with the customer's written permission (D-18).

**Open legal questions**

- Copyright is understood to pass only by agreement, and only as far as the agreement says; moral
  rights are understood not to be transferable (unverified; R10 draft, section 8). What transfer
  wording does plan C need so that the customer may change the site and pass it on?
- Code written with AI assistance (D-34): is it protected by copyright at all (unverified)? The
  clause should work either way, for example by transferring "all rights WSM has".
- For a .se domain the holder is understood to be the party who applied for or holds the name, and
  a transfer needs the holder's approval (unverified; R10 draft, section 9). Does anything in
  WSM's role as DNS manager weaken the customer's position?
- Is "WSM owns design and code while the subscription runs" best written as a licence to the
  customer, and what ends the licence?
- Do the licences of stock images and fonts allow the customer to keep using them after a handover
  (unverified; check each vendor's licence page)?

### 8. Buy-out and free handover after 24 paid months

**Implements:** D-12, D-18; CT-8, CT-9, CT-12.

**In plain language**

| Customer | Buy-out price, excl. moms |
|---|---|
| Plan A | 12,900 − 4,900 = 8,000 kr |
| Plan A, founding customer (CT-9) | 12,900 − 2,450 = 10,450 kr |
| Plan B | 12,900 kr |
| Plan A or B after 24 paid months | 0 kr, on request |
| Plan C | Nothing to buy out: the customer owns the site |

- A plan A or B customer can buy out at any time. When the buy-out invoice is paid, the customer
  owns the site on the same terms as a plan C customer.
- After 24 paid months the site is handed over free when the customer asks for it. It does not
  happen automatically.
- A handover is a package the customer can host anywhere: the finished site files, the site's own
  source and the shared building blocks in the version used, within 10 working days (CT-8).
- After a buy-out or a handover the customer either leaves, or stays with WSM on the care plan
  (CT-12 — read the consequence in the proposals table before accepting it).
- The buy-out price in the order confirmation does not rise for that customer (CT-15).

**Open legal questions**

- Is "24 paid months" clear enough? CT-9 proposes 24 monthly fees paid under one unbroken
  agreement.
- Is the buy-out a sale of a copy with a licence, or a transfer of copyright (unverified)? The
  answer affects the wording and possibly the bookkeeping.
- Can the customer buy out during the suspension steps in clause 6, and must older unpaid invoices
  be paid first?

### 9. The change allowance: a change or new work

**Implements:** D-13, D-15, D-36; CT-10.

**In plain language**

- The customer sends a message to WSM's support address or number. WSM makes the change.
- Up to 60 minutes of changes per calendar month are included. Unused time is not saved.
- Time is counted in started 15-minute blocks (CT-10).
- If a request will pass the 60 minutes, WSM says so and states the price before starting.
  Nothing extra is invoiced without a written OK. Extra time costs 750 kr/hour.

| Counts as a change (uses the 60 minutes) | New work (quoted first, see clause 3) | Never charged |
|---|---|---|
| New opening hours, a holiday notice | A new page | Correcting WSM's own mistakes |
| A price, menu or service list update | A new language version | Security and platform updates |
| Swapping a photo the customer sends | A new design or a new structure | Keeping an existing link or embed working |
| Correcting or rewriting a paragraph | New functions: a booking system, a form with logic, a login, an integration | |
| Changing a booking, ordering or social link | A webshop | |
| A short new section on an existing page, from supplied content | Larger new texts, regular news or blog posts | |
| Replacing one third-party service with another | Moving the site to another host | |

**Open legal questions**

- None of substance. A lawyer should check that the table cannot be read as a promise of unlimited
  small changes, and that "started 15-minute blocks" is clear.

### 10. The customer's responsibilities

**Implements:** D-11, D-14, D-16, D-17.

**In plain language**

- **Rights to material.** The customer confirms that it has the right to every text, photo, logo
  and document it gives WSM, and that people who can be recognised in photos have agreed. If a
  third party makes a claim about such material, the customer carries the cost.
- **Facts.** The customer is responsible for the facts on the site being right and staying right:
  prices, menus, allergens, opening hours, services, licences and qualifications. Approving the
  preview means the customer has checked them.
- **Updates.** The customer tells WSM when a fact changes. WSM does not monitor the customer's
  business.
- **The customer's own legal duties.** The rules of the customer's trade remain the customer's:
  food information, alcohol, healthcare and beauty claims, price information to consumers, ROT and
  RUT statements, permits. WSM builds what the customer asks for and may refuse content that is
  plainly unlawful, but WSM does not give legal advice.
- **Cooperation.** The customer answers the intake and the preview, names one contact person and
  keeps contact details current.
- **Own accounts.** The domain, the Google account, the booking and ordering platforms, the mailbox
  and any shop platform are the customer's own. The customer pays their fees (clause 12), except
  the yearly domain fee if CT-18 is adopted.
- **Payment** on time (clause 6).

**Open legal questions**

- Does a clause that puts the cost of third-party claims on the customer hold between businesses,
  and does it need a cap (unverified)?
- Allergen information: what must a restaurant show on a website, and does a menu page with links
  to an ordering platform count as selling at a distance (unverified; Livsmedelsverket)?
- If WSM wrote the text and a fact in it was wrong, does the customer's approval move the
  responsibility?

### 11. WSM's responsibilities

**Implements:** D-13, D-14, D-35; CT-11.

**In plain language**

- **Hosting on a best-effort basis.** WSM keeps the site online with care, on a professional
  hosting platform. There is no guaranteed uptime and no compensation for downtime.
- **Backups.** Every version of the site is kept in version control. WSM can restore the latest
  approved version.
- **Response time.** WSM replies within 2 working days. Small changes are normally done within 5
  working days. A site that is down is worked on the same working day. Working days are Monday to
  Friday, not public holidays.
- **Security.** SSL on every site; platform and security updates without charge.
- **Honesty about results.** WSM does not promise search rankings, visitor numbers or sales.
- **Third-party complaints.** If someone credibly claims that content on the site infringes their
  rights or breaks the law, WSM may take that content down at once and tells the customer the same
  day.
- **Holidays and illness.** Two people run WSM. Longer closures are announced in advance, and one
  of the two is reachable for faults.

**Open legal questions**

- Is "best effort" a meaningful standard in Swedish contract law, or should the clause say what
  WSM actually does (unverified)?
- Does an explicit "no compensation for downtime" need to stand in clause 14 to hold?

### 12. Third-party services

**Implements:** D-17 (1), D-37.

**In plain language**

- Booking platforms, ordering and delivery platforms, maps, review services, mail providers, the
  domain registrar and shop platforms are separate services. The customer has its own agreement
  with each one and pays their fees. The yearly domain fee is the one exception, if CT-18 is
  adopted.
- WSM links to or embeds them. WSM does not build booking, ordering or payment functions.
- WSM is not responsible for a third party's availability, prices, terms, content or handling of
  data, or for changes they make.
- If a third party changes its service so that a link or embed stops working, WSM repairs it
  without charge where that is reasonably possible (clause 9). Replacing the service is a change.
- Embedded services can place cookies and collect data about visitors. WSM builds them as links or
  click-to-load by default (see the [compliance checklist](compliance-checklist.md)).

**Open legal questions**

- When WSM sets up an account for the customer on a platform (Google Business Profile, a mailbox),
  is WSM accepting that platform's terms on the customer's behalf, and does it need written
  authority to do so?
- Platform brand rules: may WSM show a platform's logo or button on a customer site (unverified;
  each platform's own brand guidelines)?

### 13. Personal data

**Implements:** D-14 (contact form), D-35.

**In plain language**

- For messages sent through the site's contact form, the customer decides why and how the data is
  used and is the controller (*personuppgiftsansvarig*). WSM handles the data only on the
  customer's instructions and is the processor (*personuppgiftsbiträde*).
- A written data processing agreement is understood to be required in that situation (unverified;
  GDPR article 28; R10 draft, section 9). It is an appendix to the general terms and is accepted
  together with them.
- The appendix states: what data (name, phone or email, the message), whose data (visitors who
  contact the business), what WSM does with it (delivers it to the customer's mailbox), security
  measures, WSM's subcontractors (the hosting platform and any form or mail service), how changes
  of subcontractor are announced, help with requests from individuals, notice to the customer
  without delay if there is an incident, and deletion when the agreement ends.
- Working design: form messages are forwarded to the customer's mailbox, and WSM keeps no copy
  beyond short-lived delivery logs (see the [compliance checklist](compliance-checklist.md)).
- WSM is itself the controller for the customer's contact persons and invoice details. That is
  covered by WSM's own privacy policy, not by this appendix.
- The customer is responsible for the privacy information shown to its visitors. WSM supplies a
  standard text.

**Open legal questions**

- Is WSM a processor for form data in this set-up, and is a short standard agreement enough
  (unverified; imy.se, edpb.europa.eu)?
- The hosting platform proposed in D-35 is understood to be run by a company outside the EU
  (unverified). What is needed for the transfer of visitor data, and what must the appendix say
  about it (unverified)?
- Does static hosting itself, where the platform sees visitors' IP addresses, make WSM a processor
  even for a site with no form (unverified)?
- A sole trader's own details in WSM's customer register are personal data. Is anything needed
  beyond WSM's privacy policy?

### 14. Limitation of liability

**Implements:** CT-14; the risk analysis in [company set-up](company-setup-sweden.md).

**In plain language**

- WSM is responsible for doing the work with care. If WSM makes a mistake, WSM corrects it without
  charge.
- WSM's total liability to a customer is limited to the fees that customer paid in the 12 months
  before the damage.
- WSM is not liable for indirect loss: lost sales, lost bookings, lost data at a third party.
- WSM is not liable for third-party services (clause 12), for material and facts supplied or
  approved by the customer (clause 10), or for events outside WSM's control.
- A claim must be made in writing within 3 months of the customer discovering the problem.
- The limits do not apply to damage caused by intent or gross negligence.

**Open legal questions**

- Does a cap like this hold between businesses, and when can a court set it aside as unreasonable
  (unverified; avtalslagen 36 § is named in R10 draft, section 8)?
- Is the cap too low to be upheld for a plan B customer in the first months, when little has been
  paid? Should there be a minimum amount, matched to the insurance (P-6 in company set-up)?
- Can liability under the data processing agreement be capped in the same way (unverified)?
- Typical caps in Swedish web agency terms were not researched (R10 draft, section 13).

### 15. Price changes

**Implements:** D-07, D-19; CT-15.

**In plain language**

- The price in the order confirmation applies for at least the first 12 months.
- After that, WSM may change the monthly fee at most once per calendar year, with at least 60
  days' written notice by email.
- A customer who does not accept the new price cancels as usual (clause 5). The buy-out price in
  the order confirmation never rises.
- New prices on WSM's website apply to new customers only, until an existing customer has been
  given notice as above.
- Prices for extras are those on the price list on the day the extra is ordered.

**Open legal questions**

- Is 60 days' notice by email sufficient, and does silence count as acceptance between businesses
  (unverified)?

### 16. Ending the agreement from WSM's side

**Implements:** D-10; CT-16.

**In plain language**

- WSM may end the agreement with 3 months' written notice, for example if WSM stops serving an
  area or closes down. During the notice period a plan A or B customer can buy out on D-12 terms.
- WSM may end the agreement at once if:
  - an invoice is unpaid on day 60 (clause 6);
  - the customer uses the site for something unlawful, or insists on content that is plainly
    unlawful or infringes someone's rights;
  - the customer is declared bankrupt;
  - the customer seriously breaks the agreement in another way and does not put it right within
    14 days of a written request.
- Whatever the reason, clause 7 applies: the domain and email are untouched and the customer's own
  material is returned on request.
- Not decided: whether customers receive their site files at no cost if WSM closes down. It is
  listed as an undecided promise in the [outbound playbook](../sales/outbound-playbook.md) (its
  P-19) and must not be said to customers until the founders decide.

**Open legal questions**

- Is a right for WSM to end the agreement at once on the customer's bankruptcy valid against the
  bankruptcy estate (unverified)?
- What happens to customers' sites and prepaid months if the handelsbolag is dissolved or one
  founder leaves? This links to the [founder agreement outline](founder-agreement-outline.md).

### 17. Transfer, changes to the terms, notices and reference use

**Implements:** D-18, D-29; CT-17.

**In plain language**

- WSM may transfer the agreement to a company owned by the same founders by giving written notice.
  Nothing else changes for the customer.
- The customer may transfer the agreement to someone who takes over the business, with WSM's
  written consent, which WSM does not withhold without a reason.
- WSM may change the general terms with 60 days' written notice. A customer who does not accept
  cancels as usual.
- Notices are sent by email to the address in the order confirmation.
- Founding customers (D-18): the order confirmation records the halved start fee, the customer's
  permission for WSM to show the site as an example, and that WSM will ask for an honest Google
  review. The permission can be withdrawn for the future at any time.

**Open legal questions**

- Is a transfer clause like this enough for the move from handelsbolag to aktiebolag, including
  for the data processing agreement (unverified)?
- May a discount be tied to a review at all? Google's review rules and marketing law may forbid
  rewards for reviews (unverified). The playbook already asks whether the discount should depend
  only on the permission to show the site.

### 18. Governing law and disputes

**Implements:** CT-20.

**In plain language**

- Swedish law applies.
- If there is a disagreement, the parties talk first and try to solve it within 30 days.
- After that, a dispute is settled by the Swedish general courts, with the district court where
  WSM is registered as first instance.
- An unpaid, undisputed invoice may be sent to Kronofogden.

**Open legal questions**

- Which district court covers Tyresö, and is naming it in the terms useful (unverified)?
- Is there a simplified court procedure for small claims that fits these amounts (unverified)?

## Texts in Swedish

### The six terms as they appear on the website

The meaning is taken point by point from [offer and pricing](../business/offer-and-pricing.md). The
wording is the same as in the written offer (S11 in [`../sales/scripts-sv.md`](../sales/scripts-sv.md)),
so that there is one wording in the whole project. Change it in both places or in neither.

> **Villkoren i klartext**
>
> 1. **Ingen bindningstid.** Ni kan säga upp när som helst med ett mejl. Tjänsten löper månaden ut
>    – den månad ni redan har betalat.
> 2. **Ni ser designen innan ni betalar.** Startavgiften eller engångspriset faktureras först när ni
>    har godkänt designen, innan sidan läggs ut på er domän. Månadsavgiften faktureras i förskott.
> 3. **Domänen är alltid er.** Den registreras i ert namn. Vi håller aldrig kvar en domän eller en
>    mejladress.
> 4. **Om fakturor inte betalas** skickar vi först en påminnelse och sedan en skriftlig varning.
>    30 dagar efter förfallodagen tas sidan tillfälligt ner, och efter 60 dagar stängs den.
> 5. **Om ni vill ta med er sidan.** Med engångspriset (C) äger ni sidan. Med A eller B kan ni när
>    som helst köpa loss den för 12 900 kr minus den startavgift ni har betalat. Efter 24 betalda
>    månader får ni den utan kostnad om ni ber om det.
> 6. **Alltid skriftligt.** Inget som sägs i telefon gäller förrän ni har fått erbjudandet på mejl
>    och svarat ja skriftligt.
>
> Alla priser är exklusive moms. De fullständiga villkoren finns här: [länk].

_The terms in plain language. 1. No binding period. You can cancel at any time with an email. The
service runs to the end of the month – the month you have already paid for. 2. You see the design
before you pay. The start fee or the one-off price is invoiced only when you have approved the
design, before the site is put on your domain. The monthly fee is invoiced in advance. 3. The
domain is always yours. It is registered in your name. We never hold on to a domain or an email
address. 4. If invoices are not paid, we first send a reminder and then a written warning. 30 days
after the due date the site is taken down temporarily, and after 60 days it is closed. 5. If you
want to take the site with you. With the one-off price (C) you own the site. With A or B you can
buy it out at any time for 12,900 kr minus the start fee you have paid. After 24 paid months you get
it at no cost if you ask for it. 6. Always in writing. Nothing said on the phone counts until you
have received the offer by email and answered yes in writing. — All prices exclude moms. The full
terms are here: [link]._

Notes:

- The last line is not one of the six points. It is there because point 5 names a price. Remove the
  link until the full terms exist.
- Point 4 carries the same open reading as D-10: "efter 60 dagar" is meant as 60 days after the due
  date.

### What happens when you cancel

For the website's questions-and-answers section and for the email that confirms a cancellation.
Text in square brackets depends on a proposal that the founders have not confirmed.

> **Så går det till när ni säger upp**
>
> Ni säger upp med ett mejl till [e-postadress]. Vi bekräftar inom två arbetsdagar. Sidan ligger
> kvar månaden ut – den månad ni redan har betalat – och sedan tar vi ner den. Domänen är er och
> påverkas inte, och vi rör inte er e-post. Texter och bilder som ni har lämnat till oss får ni
> tillbaka om ni ber om det. Har ni betalat engångspriset (C) äger ni sidan och får filerna. Med A
> eller B kan ni köpa loss sidan för 12 900 kr minus den startavgift ni har betalat, och efter 24
> betalda månader får ni den utan kostnad om ni ber om det. Startavgiften och engångspriset betalas
> inte tillbaka. Har ni betalat för ett år i förskott får ni tillbaka pengarna för den tid som inte
> har använts. [Vi sparar en kopia av sidan i 90 dagar, ifall ni ångrar er. Sedan raderar vi den.]

_How it works when you cancel. You cancel with an email to [address]. We confirm within two working
days. The site stays up to the end of the month – the month you have already paid for – and then we
take it down. The domain is yours and is not affected, and we do not touch your email. Texts and
pictures you have given us are returned if you ask. If you paid the one-off price (C) you own the
site and get the files. With A or B you can buy the site out for 12,900 kr minus the start fee you
have paid, and after 24 paid months you get it at no cost if you ask. The start fee and the one-off
price are not refunded. If you have paid for a year in advance you get the money back for the time
that has not been used. [We keep a copy of the site for 90 days in case you change your mind. Then
we delete it.]_

Notes:

- "Vi bekräftar inom två arbetsdagar" rests on CT-11, and the bracketed sentence on CT-6.
- "Den tid som inte har använts" is deliberately general until the founders have chosen how the
  annual refund is counted (CT-4).

### Order confirmation wording

Three short texts carry the rule that a phone agreement becomes binding only through a written yes
(D-09, D-24). The complete emails are S11 and S12 in [`../sales/scripts-sv.md`](../sales/scripts-sv.md).
The sentences below should stand in them word for word once the founders accept this outline.

**1. In the written offer, under "Så säger ni ja"**

> Det här är ett erbjudande, inte en beställning. Det vi har pratat om i telefon eller på mötet
> binder er inte. Ni har beställt först när ni har svarat ja skriftligt på det här mejlet.

_This is an offer, not an order. What we have talked about on the phone or in the meeting does not
bind you. You have ordered only when you have answered yes in writing to this email._

**2. In the order confirmation, as the opening**

> Tack för ert ja! Den [datum] svarade ni skriftligt på vår offert: "[kundens svar]". Det svaret är
> er beställning, och med det här mejlet bekräftar vi den. Avtalet gäller från i dag, [datum],
> mellan [Företag], org.nr [kundens org.nr], och WSM – [Bolagsnamn], org.nr [org.nr].
>
> Det som gäller är det som står i offerten, i den här bekräftelsen och i våra villkor: [länk].
> Sådant som har sagts i telefon eller på möte men inte står där ingår inte i avtalet. Saknar ni
> något, eller stämmer något inte? Svara på mejlet, så rättar vi det.
>
> Fram till att ni har godkänt designen kan ni dra tillbaka beställningen utan kostnad. Ingen
> faktura skickas innan dess.
>
> [Ni kan också ångra er inom 14 dagar från i dag och få tillbaka det ni har betalat. Det räcker med
> ett mejl till [e-postadress].]

_Thank you for your yes! On [date] you answered our offer in writing: "[the customer's words]". That
answer is your order, and with this email we confirm it. The agreement applies from today, [date],
between [Company], organisation number [number], and WSM – [registered name], organisation number
[number]._

_What applies is what stands in the offer, in this confirmation and in our terms: [link]. Things
that were said on the phone or in a meeting but do not stand there are not part of the agreement.
Is something missing or wrong? Reply to this email and we will correct it._

_Until you have approved the design you can withdraw the order at no cost. No invoice is sent before
that._

_[You can also change your mind within 14 days from today and get back what you have paid. An email
to [address] is enough.]_

**3. When an owner says yes on the phone or in a meeting**

No order confirmation is sent. The owner gets the offer with this line first:

> Tack för samtalet! Du sa att ni vill gå vidare, och det är vi glada för. Men ett ja i telefon
> räcker inte hos oss. Här är erbjudandet skriftligt. Läs det i lugn och ro och svara på mejlet om
> ni vill beställa. Innan ni har svarat är inget bestämt.

_Thank you for the call! You said you want to go ahead, and we are glad. But a yes on the phone is
not enough with us. Here is the offer in writing. Read it in peace and reply to this email if you
want to order. Until you have replied, nothing is decided._

**The matching clause in the general terms**

> **Så ingås avtalet.** Ett avtal mellan er och WSM finns först när ni skriftligt har svarat ja på
> vår offert och vi har skickat en orderbekräftelse. Det som sägs i telefon eller på möte binder
> varken er eller oss.

_How the agreement is made. An agreement between you and WSM exists only when you have answered yes
in writing to our offer and we have sent an order confirmation. What is said on the phone or in a
meeting binds neither you nor us._

Notes:

- The bracketed paragraph in text 2 is CT-2. Leave it out unless the founders adopt it or the legal
  check shows that it is required.
- Quote the customer's own words in "[kundens svar]". It shows that the yes was theirs and in
  writing.
- The order confirmation is not sent before WSM is registered, and never with an empty supplier
  line.

## Questions for a lawyer

In priority order. The first five decide wording that customers will see.

1. **Sole traders and withdrawal.** Does a sole trader who was first contacted by phone have a
   statutory right of withdrawal, under which act, from which day, and what must WSM say about it
   in the offer or the order confirmation? What may WSM keep for work already done?
2. **Formation.** Does the wording in [Order confirmation wording](#order-confirmation-wording)
   make sure that nothing binds either party before the written yes, although oral agreements are
   normally binding between businesses?
3. **Suspension for non-payment (D-10).** Are the steps and dates in clause 6 safe? What notice is
   needed, what if the invoice is disputed, and may the site be closed on day 60 without further
   steps?
4. **Late charges.** Which of late interest, the 450 kr late-payment compensation, a reminder fee
   and collection costs may WSM charge a business customer, which need to be agreed in the terms,
   and which can be combined?
5. **Ownership wording (D-11, D-12).** What text gives a plan C or buy-out customer real ownership
   of the customer-specific site, including the right to change it and pass it on, while WSM keeps
   its shared building blocks? Does AI-assisted code change the answer?
6. **Licence on plans A and B.** How should "WSM owns design and code while the subscription runs"
   be written, and what happens to the customer's right to use the site during suspension?
7. **Liability cap.** Is "fees paid in the last 12 months" a cap that will hold, does it need a
   minimum, and how does it sit with the liability insurance and with the partners' personal
   liability in a handelsbolag?
8. **Data processing agreement.** Is WSM a processor for contact-form data and for visitor data
   seen by the hosting platform? What is the shortest agreement that meets GDPR article 28
   (unverified), and what does it need to say if the hosting platform is run from outside the EU?
9. **Customer responsibility for content.** Do the clauses on rights to material, accuracy of
   prices, menus and allergens, and the customer's own legal duties protect WSM when WSM wrote or
   published the content?
10. **No-refund rule.** Is "the start fee and the one-off price are not refunded" valid when a
    customer leaves soon after launch? Does 36 § avtalslagen or lag (1984:292) om avtalsvillkor
    mellan näringsidkare (neither researched) set limits?
11. **Approval as the point of commitment.** Is the start fee owed from the written approval even
    if the customer withdraws before paying?
12. **Price and terms changes.** Is 60 days' notice by email enough, and may silence count as
    acceptance?
13. **Transfer to a new company.** Does CT-17 let WSM move every agreement to an aktiebolag by
    notice, and what should the notice say?
14. **WSM ending the agreement.** Is 3 months' notice reasonable, and which grounds for ending at
    once are valid, bankruptcy included?
15. **Founding-customer offer (D-18).** May the discount be tied to permission to show the site
    and to a request for a review, and how must that be worded?
16. **Consumers by mistake.** If a private person or an association orders, what changes, and how
    should the terms exclude or handle it?
17. **Standard terms.** Would an industry standard agreement be a better base than WSM's own two
    pages? R10 draft, section 8 names TechSverige's agreements and judges them too heavy; a lawyer
    should confirm.
18. **Language.** The terms are in Swedish. If WSM also publishes an English version (D-38), which
    version applies?
19. **Before registration.** Who is bound by an offer sent during the pilot batch, before the
    handelsbolag exists?

## Unverified facts in this outline and where to check them

| # | Statement (unverified) | Check with | Priority |
|---|---|---|---|
| 1 | A sole trader who is phoned by a seller has a 14-day right of withdrawal; a company has none | konsumentverket.se; riksdagen.se, lag (2005:59) om distansavtal och avtal utanför affärslokaler; a lawyer | High |
| 2 | An oral agreement between businesses is binding, with the burden of proof on the seller | A lawyer; riksdagen.se, avtalslagen (1915:218) | High |
| 3 | Late interest is the reference rate plus 8 percentage points | riksdagen.se, räntelagen (1975:635); riksbank.se | High |
| 4 | Late-payment compensation of 450 kr may be charged to a business customer without prior agreement | riksdagen.se, räntelagen | High |
| 5 | A reminder fee of 60 kr needs prior agreement; a collection demand may cost 180 kr | riksdagen.se, lag (1981:739) | Medium |
| 6 | The Kronofogden application fee for a payment order is 300 kr | kronofogden.se | Medium |
| 7 | No statute governs suspending a website for non-payment | A lawyer | High |
| 8 | Copyright passes only by agreement and only as far as specified; moral rights cannot be transferred | riksdagen.se, upphovsrättslagen (1960:729); prv.se | High |
| 9 | The copyright status of AI-assisted code is uncertain | prv.se; a lawyer | Medium |
| 10 | A written data processing agreement is required when WSM handles form data for a customer | imy.se; edpb.europa.eu | High |
| 11 | Using a hosting platform outside the EU needs a valid transfer mechanism | imy.se; the hosting vendor's own data processing terms | High |
| 12 | For a .se domain the holder is the party that applied for or holds the name, and a transfer needs the holder's approval | internetstiftelsen.se | Medium |
| 13 | A sole trader's organisation number is the owner's personal identity number | skatteverket.se; verksamt.se | Medium |
| 14 | Moms is 25 % on WSM's services, and some customers cannot deduct it | skatteverket.se | Medium |
| 15 | Required content of an invoice | skatteverket.se | Medium |
| 16 | A liability cap between businesses can be set aside as unreasonable under 36 § avtalslagen | A lawyer | Medium |
| 17 | Rewards for reviews may conflict with Google's review rules and with marketing law | Google's own review policy; konsumentverket.se | Medium |
| 18 | Allergen information duties for restaurants that show a menu online | livsmedelsverket.se | Medium |
| 19 | Which district court covers Tyresö; whether a simplified procedure exists for small claims | domstol.se | Low |

## Before the first order confirmation is sent

| # | What | Who | Status |
|---|---|---|---|
| 1 | The founders have confirmed or changed D-09 to D-15 and D-17 (Q-01, Q-14, Q-15, Q-17) | Both | To do |
| 2 | The founders have accepted, changed or rejected CT-1 to CT-20, with CT-2 and CT-12 discussed separately | Both | To do |
| 3 | Questions 1 to 5 for the lawyer are answered in writing | Sales lead | To do |
| 4 | The general terms are written in Swedish from this outline and reviewed ([plan](../../plan.md)) | Both | To do |
| 5 | The data processing agreement exists as an appendix | Tech lead | To do |
| 6 | The six terms and the full terms are published on WSM's website (D-19) | Tech lead | To do |
| 7 | S11 and S12 in the scripts carry the wording above | Sales lead | To do |
| 8 | WSM is registered and the order confirmation shows its organisation number ([company set-up](company-setup-sweden.md)) | Both | To do |
| 9 | The invoice template and the reminder and warning emails for clause 6 exist | Sales lead | To do |
| 10 | The liability insurance is in force (P-6 in company set-up) | Both | To do |
| 11 | A date is set to review the terms against real cases: at the checkpoint on Friday 9 April 2027 (D-06) | Both | To do |

Timing: the pilot batch runs until 23 December 2026 and full-pace outreach starts on Monday 11
January 2027 (D-21). Offers sent in that period already carry the six points, so rows 1 and 2 come
first. Rows 3 to 10 must be done before the first written yes is confirmed.
