# Compliance checklist

_Status: v4, 10 December 2026, after research runs 1 and 2 and the red-team review. Items marked (unverified) are on the [verification backlog](../research/verification-backlog.md)._

## Purpose

Part A is run on every customer site before launch. Part B covers WSM's own operations: the lead
list, outreach, proposals, WSM's site and its marketing.
This is preparation material, not legal or tax advice.

## Start here

What to do first. Dates are in the [plan](../../plan.md), and only there.

1. Before the pilot calls: every part B row marked "pilot". The pilot is phone only, to companies only (D-21).
2. Before the first sole trader is contacted: the assessment and the privacy text (B3, B15).
3. Tech lead: the proposal checks are built into the first kit (B12, B13).
4. Before every launch (Tech lead): the tick list in part A. Save the filled-in copy and the customer's written approvals outside git.
5. When the telephone-sales inquiry has reported (R13 Q2): update B6.
6. Three rows are blocks until someone lifts them: A9, B7 and B20.

## How to read the tables

- "Why" gives the rule and its source: [research reports](../research/README.md); R13 is the [checked legal facts](../research/13-sweden-verified-facts.md). R03, R04, R06 and R07 are not fact-checked.
- [Decisions](../decisions.md) are nearly all still proposed (Q-01). Q-numbers: [open questions](../open-questions.md).
- No launch with an empty box unless both founders agree in writing.

## Part A: every customer site before launch

Launch steps: [delivery SOP](../operations/delivery-sop.md), section 6, the only launch checklist.
A webshop is a separate quote (D-17), outside this list.

### Tick list for launch day

One line per row; the detail is below. A9 to A13: only the customer's trade. Add site, date and
initials.

- [ ] A1 Footer details complete
- [ ] A2 Nothing stored on the device
- [ ] A3 Embeds load on click
- [ ] A4 Analytics: none, or cookie-free
- [ ] A5 Form: three fields, notice, test message
- [ ] A6 Privacy notice approved
- [ ] A7 Data-processing appendix accepted
- [ ] A8 Facts confirmed in writing
- [ ] A9 Trades: ROT and RUT block kept
- [ ] A10 Restaurants: allergens as supplied
- [ ] A11 Dental clinics: price list
- [ ] A12 Clinics: register, insurer, licences
- [ ] A13 Driving schools: permit
- [ ] A14 Accessibility check clean
- [ ] A15 Images in the licence log
- [ ] A16 No AI-generated reality; no example image
- [ ] A17 Fonts and icons licensed
- [ ] A18 Domain and Google profile are the customer's
- [ ] A19 Launch checklist followed; mail tested
- [ ] A20 Proposal traces gone; first invoice paid

### The detail

| Item | What to check | Why |
|---|---|---|
| A1 | Footer: registered name, postal address, e-mail and, where they exist, organisation number, moms number and licensing authority. Tell a sole trader first that the organisation number is their personal identity number. | *E-handelslagen* 8 § (R13 Q11). The number is personal data (R13 Q3); whether a sole trader may leave it out is (unverified). |
| A2 | Nothing is stored on or read from the visitor's device: no cookies, local storage, pixels or tag manager. Fonts and scripts come from the site itself. Test in a private window. | Anything not strictly necessary needs consent first (R13 Q12). |
| A3 | Map, video, booking widget and social feed are a link, or load after a click with the notice below. The address is always text. | An embed that sets cookies needs consent before it loads (R13 Q12, the fact-checker's reading). |
| A4 | Analytics: none by default. On request: a named tool that stores and reads nothing on the device. Cookies mean a consent banner where no is as easy as yes: paid change work. | Analytics cookies need consent (R13 Q12). Whether a count-only script falls outside the rule is unsettled (R04 §5, not fact-checked; V-009). |
| A5 | Contact form: name, phone or e-mail, message; nothing more. The notice under it (texts below). Messages go to the customer; WSM stores none. One real test message. | WSM handles the messages for the customer (R10 §9). What the shared spam check stores on the device is (unverified): check before the first form. |
| A6 | A privacy page naming the customer as responsible: what the form collects, why, who gets it, how long it is kept, how to have it deleted, any analytics tool by name. The customer approves it. | The customer is controller for its visitors' messages (R10 §9). What the notice must contain was not researched (unverified). |
| A7 | The data-processing appendix, sent with the offer and accepted with the order (D-47): instructions, security, sub-processors (the hosting provider by name), transfers outside the EU/EEA. | GDPR article 28 (R10 §9; Företagarna's template, R06 §7). Where the hosting and e-mail services process data is (unverified). |
| A8 | The customer confirms in writing, before launch: company details, prices, menu, allergens, opening hours, permits, authorisations, insurer. | The customer answers for them (D-47). |
| A9 | Trades: F-skatt, liability insurer and references, as the customer confirms them. **No ROT or RUT percentage on the site until someone has read the current one at Skatteverket** and noted the date. A price after the deduction says it applies only to those entitled. Authorisations as text after a look in the public register, never a badge: electricians "Registrerat elinstallationsföretag", linked to Elsäkerhetsverket's "Kolla elföretaget"; plumbers Säker Vatten. | The 2027 levels are not confirmed (V-032). Registration is law for electrical work; Säker Vatten is an industry rule; the marks are trademarks (R03 §3, not fact-checked). |
| A10 | Restaurants: menu as text, with the allergen line (texts below) or allergens per dish exactly as supplied; on a site that takes orders, reachable before ordering. Never guessed, never filled in by AI. | A guest must be able to learn the 14 allergens; at a distance, before the purchase is completed (R03 §3, medium confidence). |
| A11 | Dental clinics: the customer's price list: current prices, reference prices, whether it charges above them, any guarantee. | TLV rules; whether the list must be on the web is not confirmed (R03 §3). |
| A12 | Clinics: the entry in IVO's care-provider register, the patient insurer and practitioners' licences, as the customer confirms them. | Caregivers must notify IVO and hold patient insurance; showing it is R03's suggestion (R03 §3). |
| A13 | Driving schools: state the Transportstyrelsen permit. | Required by law (R03 §3). |
| A14 | Accessibility: page language set. Headings in order. Alt text. Menus, prices and hours as real text. Keyboard use with visible focus. Labelled form fields. Readable contrast. Run the kit's automated check; fix every error. | A quality point, never a legal threat: firms with fewer than ten employees are exempt (R13 Q13). Larger firms, or online sales to consumers: stop and check. |
| A15 | Images: the customer's own (confirmed in writing; people shown have agreed), WSM's own, or licensed stock. Nothing from an image search, social media, a Google profile or another site. One line per image in the licence log. | Photos need the rights holder's permission; a person shown in advertising must consent (R13 Q15). The business whose site shows the picture pays (R12 §2.2). |
| A16 | No AI-generated people, premises, finished work or food. AI only for abstract decoration, logged and approved by the customer. No example image left at launch. | D-41. A misleading image is unlawful whether labelled or not; EU transparency duties have applied since 2 August 2026 (R07 §3, not fact-checked; low to medium confidence). |
| A17 | Fonts licensed for web use, served from the site. Open-licence icons. Other companies' logos only as their brand rules allow. | Each licence is (unverified) until read (R10 §9). A logo is a trademark (R13 Q15). |
| A18 | The customer is the registered holder of the domain and owns the Google Business Profile; WSM is a manager (Q-47 default). Profile and site show the same facts. | The business must be the holder of its .se domain (R13 Q14). D-11, D-14. |
| A19 | The launch checklist in the delivery SOP, section 6, followed step by step: mail records untouched, a test e-mail before and after. | D-48; R12 §2.6. The https redirect is untested (V-008). |
| A20 | Nothing left from the proposal: banner, example images, example prices and no-index header gone. Proposal page deleted. First invoice paid. | D-41, D-09. |

### Texts for part A

| Where | Text | Gloss |
|---|---|---|
| Under every form | Vi använder dina uppgifter bara för att svara på ditt meddelande. Läs mer i vår integritetspolicy. | _Your details are used only to answer your message; see the privacy policy._ |
| Map | Kartan hämtas från Google först när du klickar på ”Visa kartan”. Google kan då lagra kakor på din enhet. | _The map loads from Google only on a click; Google can then store cookies._ |
| Menu, only if the customer confirms guests are informed this way | Är du allergisk? Fråga oss, så berättar vi vad rätterna innehåller. | _Allergic? Ask us what the dishes contain._ |

## Part B: WSM's own operations

Rows marked "pilot" are done before the pilot calls, the rest before full pace. Tick each row
with date and initials. Words: [scripts](../sales/scripts-sv.md). Method:
[outbound playbook](../sales/outbound-playbook.md).

| Item | What to do | Why |
|---|---|---|
| B1. Lead list outside git (pilot) | One shared spreadsheet outside every git repository; two personal logins; no copies in chat tools. Its source, date and fields written down (Q-03). | D-26. A sole trader's details are personal data (R13 Q3). Keeping the scraped list depends on documented sources (D-42). |
| B2. Company form and source per lead (pilot) | Each lead tagged with company form (unknown counts as sole trader) and the source and date of each detail, the phone number included. No tag, no contact. Before calling a sole trader, check that the firm is active. | D-42, D-25. NIX does not apply to a call aimed at an active firm; the owner of an inactive one is a consumer (R13 Q2). |
| B3. Legitimate-interest assessment (before sole traders) | One page, dated, signed by both: the interest; why each field is needed; what protects the person (published details only, source told at first contact, one no ends everything, the cap in D-43, a retention period). Covers the proposal pages too. | It needs a documented balancing test; IMY calls a marketing interest legitimate but not weighty (R13 Q3). |
| B4. Say where the details came from (pilot) | First call and first message: who we are and where we found the business. WSM's privacy text gives the rest. | GDPR article 14: at first contact, at the latest within a month (R13 Q3). Whether the spoken version alone is enough is (unverified). |
| B5. Do-not-contact list (pilot) | Any no, in any channel, entered the same day; it blocks every channel, both founders, every number and address of that business. Checked at tagging and before each first contact. What counts as a no: D-43. | An objection to direct marketing is absolute (R13 Q3); no call after a no (R13 Q2). |
| B6. Channel by company form (pilot) | Pilot: phone only, companies only (D-21). Then: a sole trader or unknown form gets a call, a visit or an addressed letter first, and follow-ups by phone unless the owner has replied in writing. AB or HB: cold e-mail only to the general address, never a named person. | E-mail to a sole trader needs prior consent, a company's general address does not; a named employee's address is unsettled (R13 Q1). Calls are allowed until a no (R13 Q2). SMS counts as e-mail; direct messages are untested (R11 §2.1). |
| B7. The owner writes first | **Blocked:** no e-mail, SMS or direct message to a sole trader until V-001 is settled, unless the owner wrote first. Save the owner's message in the lead's row. A spoken yes is logged (date, time, words) but not relied on. | The sender must prove consent (R11 §2.2). Whether a spoken yes is valid consent was searched for and not found (R13 Q19); D-25. |
| B8. Marketing e-mail | Each shows: that it is marketing; the sender (founder, registered company name, organisation number, postal address); a working address for saying no; where the address was found; links only to WSM's site. A "nej tack" (_no thanks_) is acted on the same day. No bought lists, no tracking pixels. None in the pilot. Text: S6. | *Marknadsföringslagen* 9, 20 and 20 a §§ (R13 Q1); GDPR article 14 for the source (R13 Q3). D-21, D-25. |
| B8b. WSM's own sending domain | Before the first e-mail: SPF, DKIM and DMARC records on WSM's domain. The first twenty e-mails by hand, a few a day. Check where they land, inbox or junk, before judging the reply rate. | A new domain that sends attachments tends to land in junk (reviewer's experience, unverified). |
| B9. No call recording (pilot) | No call or video meeting is recorded. No recording app, no AI note-taker. | D-24. A recording is personal data and the other party must be told (R11 §2.2). |
| B10. Retention (open, Q-48) | Default: a lead never reached, or lost, is deleted after 12 months without contact. Proposal files go with the page. The do-not-contact list is kept, with only what identifies the business. | The person must be told how long data is kept (R13 Q3). Whether that list may be kept without limit is (unverified). |
| B11. Named person; tools | One founder answers for personal data and the do-not-contact list (Q-30; default: Sales lead). Before sole traders' details go into a tool, check where it stores data. | D-42. Where the tools store data was not read (R06 §8) (unverified). |
| B12. Proposal: content | Every picture and page is checked against [D-41](../decisions.md) before it is shown: nothing taken from the business's profiles (photo, logo file, review text), no names or photos of staff or customers, nothing AI-generated that looks real, example images labelled. | How the law applies to a private proposal is unsettled (R13 Q15). A legal check first is open (Q-33); default: start strict. |
| B13. Proposal: handling | The banner as in [architecture](../tech/architecture.md), section 5; never "Inte publicerat" (_not published_). WSM's own no-index header. Forms off. Deleted after 21 days without a reply, at once on a no. No open counting until there are customers; an open is never mentioned on a call. By SMS: the picture and what to search for; a link only on request. | D-41. Cloudflare marks only preview deployments no-index (R04 §1.4). |
| B14. WSM's site: identity (pilot) | Registered name (D-50), postal address (Q-43), e-mail, phone; organisation and moms numbers once they exist. Until then: both founders' names and, once filed, that the company is being registered. Same block in every e-mail signature. | R13 Q11; R13 Q1 for e-mail. The handelsbolag does not exist before registration (R13 Q4). |
| B15. WSM's site: privacy text | Pilot: the block "Har vi ringt er?" (_Have we called you?_), with how to be removed. Before sole traders: the full text for businesses we contact (who holds the data, why, how long, how to say no), customers and visitors. Before the first picture goes out: the block "Har du fått en bild från oss?" (_Received a picture from us?_). Before the first S6 e-mail or level-2 link: the page "Har du fått ett förslag från oss?" (_Have you received a proposal from us?_). [Site spec](../tech/showcase-site-spec.md), section 3. | GDPR article 14 (R13 Q3). D-41. |
| B16. WSM's site: prices and terms | Prices excl. and incl. moms. The seven terms word for word as in S11; full terms once an adviser has read them. WSM's own promises listed, the contact cap in D-43 and no call recording among them; no industry code cited. The site itself meets part A. | D-19, D-49, D-24. |
| B17. Concepts labelled; nothing invented | A design for a non-customer carries the concept label ([site spec](../tech/showcase-site-spec.md), section 6). A customer's site is shown only with written permission; a proposal only to the business it was made for. No invented customers, testimonials, reviews, logos or numbers. | D-18, D-41. |
| B18. Nothing in return for a price | The founding price is a price; nothing is asked in return. Permission to show the site and one review request, three to four weeks after launch with no wording suggested, go to every customer, separately, tied to no price. | D-18. A discount for a review, or asking only satisfied customers, is probably against Google's review rules (unverified, V-039). |
| B19. No ranking promises, no legal fear | Correct facts and a working site; never a position on Google, visitors or sales. Never say the law requires a new site. The 14 days are WSM's own promise, never a legal right. No scam phrases (playbook, section 1). | D-14. Small firms are exempt from the accessibility law (R13 Q13); a business buyer has no right of withdrawal (R13 Q9). |
| B20. No written offer before the terms are read | **Blocked:** no S11 until the organisation number exists and an adviser has read the Swedish terms and the data-processing appendix, which go out with every offer as part of it. No offer, order or invoice in the pilot. | D-47, D-21; V-005. An order before registration probably binds the founders personally (R13 Q18). |
