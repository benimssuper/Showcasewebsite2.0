# Compliance checklist

_Status: v3, 9 December 2026, after research runs 1 and 2. Items marked (unverified) are on the verification backlog._

## Purpose

Two lists to tick. Part A is run on every customer site before launch. Part B covers WSM's own
operations: the lead list, outreach, unsolicited proposals, WSM's site and its marketing.
This is preparation material, not legal or tax advice.

## Start here

1. By 14 December (Sales lead): the lead list is documented and outside git (B1).
2. By 16 December (Sales lead): leads tagged, do-not-contact list started, assessment and privacy text written (B2–B5, B15).
3. By 22 December (Tech lead): proposal rules built into the first kit (B12, B13); WSM's site meets B14–B16.
4. Before the pilot calls, by 23 December: every part B row marked "pilot". The pilot is phone only (D-21).
5. Before every launch (Tech lead): run part A; save the filled-in copy and the customer's written approvals outside git.
6. By 5 February 2027: read what the telephone-sales inquiry proposed on 15 January; update B6 ([plan](../../plan.md)).

## How to read the tables

- "Why" gives the rule and its source: R-numbers are [research reports](../research/README.md), R13 Q-numbers the [checked legal facts](../research/13-sweden-verified-facts.md). R03, R04, R06 and R07 are not fact-checked.
- D-numbers are [decisions](../decisions.md), nearly all still proposed (Q-01). Q-numbers are [open questions](../open-questions.md).
- No launch with an empty "Done" cell unless both founders agree in writing.

## Part A: every customer site before launch

Launch steps: [delivery SOP](../operations/delivery-sop.md). Kit rules:
[architecture](../tech/architecture.md). A webshop is a separate quote (D-17), outside this list.

| Item | What to do | Why | Done (date, initials) |
|---|---|---|---|
| A1. Identity details | Footer: registered name, postal address, e-mail and, where they exist, organisation number, moms number and licensing authority. Tell a sole trader first that the organisation number is their personal identity number. | *E-handelslagen* 8 § (R13 Q11, Q3). Whether a sole trader may leave the number out is (unverified). | |
| A2. No non-essential cookies | Nothing is stored on or read from the visitor's device: no cookies, local storage, pixels or tag manager. Fonts and scripts come from the site itself. Test in a private browser window. | Anything not strictly necessary needs consent first (R13 Q12). Nothing stored, no banner. | |
| A3. Embeds load on click | Map, video, booking widget and social feed are a link, or load after a click with the notice below. The address is always text. | An embed that sets cookies needs consent before it loads (R13 Q12, the fact-checker's reading). | |
| A4. Analytics only on request | None by default. On request: a tool that stores and reads nothing on the device, named in the privacy text. Cookies mean a consent banner where no is as easy as yes: paid change work. | Analytics cookies need consent (R13 Q12). **Unsettled:** Cloudflare says its Web Analytics stores nothing on the device, but no PTS statement puts a script that only sends a count outside the rule (R04 §5). | |
| A5. Contact form | Name, phone or e-mail, message; nothing more. The notice below under it. Messages are forwarded to the customer, not stored by WSM. One real test message. | WSM handles the messages for the customer (R10 §9). What the shared spam check (D-35) stores on the device is (unverified): check before the first form. | |
| A6. Privacy notice | A page naming the customer as responsible: what the form collects, why, who receives it (WSM and its hosting provider), how long it is kept, how to have it deleted, any analytics tool by name. The customer approves it. | The customer is controller for its visitors' messages (R10 §9). What the notice must contain was not researched (unverified). | |
| A7. Data-processing agreement | Accepted with the order, before the form goes live: instructions, security, sub-processors (the hosting provider by name), transfers outside the EU/EEA. Start from Företagarna's template. | GDPR article 28 (R10 §9; template R06 §7). Where the hosting and e-mail services process data is (unverified). | |
| A8. The customer confirms the facts | In writing, before launch: company details, prices, menu, allergens, opening hours, permits, authorisations, insurer. | The customer answers for permits, registrations and trade-specific legal content (D-47). | |
| A9. Trades | F-skatt, liability insurer and references, as the customer confirms them. A price after ROT or RUT says it applies to those entitled to the deduction. | Buyer checklists name all three; the 2027 ROT and RUT levels are not confirmed (R03 §3). | |
| A10. Authorisations | Electrician: "Registrerat elinstallationsföretag", linked to Elsäkerhetsverket's "Kolla elföretaget". Plumber: Säker Vatten. As text, after WSM has checked the public register. Never a badge. | Registration is law for electrical work; Säker Vatten is an industry rule; the marks are trademarks (R03 §3, D-41). | |
| A11. Restaurants | Menu as text, with the allergen line below or allergens per dish exactly as supplied. On a site that takes orders: reachable before ordering. Never guessed, never filled in by AI. | A guest must be able to learn the 14 allergens; at a distance, before the purchase is completed (R03 §3, medium confidence). | |
| A12. Dental clinics | The customer's price list: current prices, reference prices, whether it charges above them, any guarantee. | TLV rules require the list; whether it must be on the web is not confirmed (R03 §3). | |
| A13. Clinics | The entry in IVO's care-provider register, the patient insurer and practitioners' licences, as the customer confirms them. The health line in the form notice. | Every caregiver must notify IVO; the law requires patient insurance. Showing them is R03's suggestion (R03 §3). | |
| A14. Driving schools | State the Transportstyrelsen permit. | Required by law (R03 §3). | |
| A15. Accessibility basics | Page language set. Headings in order. Alt text. Menus, prices and hours as real text. Keyboard use with visible focus. Labelled form fields. Readable contrast. Run the kit's automated check; fix every error. | A quality point, never a legal threat: firms with fewer than ten employees are exempt and a brochure site falls outside the law (R13 Q13). Larger firms, or online sales to consumers: stop and check. | |
| A16. Images | The customer's own (confirmed in writing; people shown have agreed), WSM's own photo, or licensed stock. Nothing from an image search, social media, a Google profile or another site. One line per image in the licence log. | Photos need the rights holder's permission; a person shown in advertising must consent (R13 Q15). The business whose site shows the picture pays (R12 §2.2). | |
| A17. No AI-generated reality | No AI-generated people, premises, finished work or food. AI only for abstract decoration, logged and approved by the customer. No example image left at launch. | D-41. A misleading image is unlawful whether labelled or not; EU transparency duties have applied since 2 August 2026 (R07 §3, low to medium confidence). | |
| A18. Fonts, icons, logos | Fonts licensed for web use, served from the site. Open-licence icons. Other companies' logos only as their brand rules allow. | Licences were not researched (R10 §9): each is (unverified) until read. A logo is a trademark (R13 Q15). | |
| A19. Domain and Google profile | The customer is the registered holder: its name, organisation number and e-mail. WSM pays the yearly fee only for a new .se domain. The customer owns the Google Business Profile; WSM is a manager (Q-47 default). Profile and site show the same facts. | The business must be the holder of its .se domain (R13 Q14). D-11, D-14. | |
| A20. Launch rule | Customer keeps its DNS: www. pointed with one record, the bare domain redirected at the customer's DNS host, mail records and name servers untouched. Name servers move only for a new domain, or with a written yes and a full copy of the records. Test e-mail before and after. Both addresses answer on https. | D-48. A bare domain cannot be pointed at Cloudflare from outside DNS (R04 §1.3). A name-server change starts from an empty zone (R12 §2.6). The https redirect at a typical DNS host is untested. | |
| A21. Nothing left from the proposal | Banner, example images, example prices and no-index header gone. Proposal page deleted. First invoice paid. | D-41, D-09. | |

### Texts for part A

| Where | Text | Gloss |
|---|---|---|
| Under every form | Vi använder dina uppgifter bara för att svara på ditt meddelande. Läs mer i vår integritetspolicy. | _We use your details only to answer your message. Read more in our privacy policy._ |
| Clinics add | Skriv inte känsliga uppgifter, till exempel om din hälsa. | _Do not write sensitive details, for example about your health._ |
| Map | Kartan hämtas från Google först när du klickar på ”Visa kartan”. Google kan då lagra kakor på din enhet. | _The map is fetched from Google only when you click "Show the map". Google can then store cookies on your device._ |
| Menu, only if the customer confirms guests are informed this way | Har du en allergi? Fråga oss, så berättar vi vad rätterna innehåller. | _Do you have an allergy? Ask us and we will tell you what the dishes contain._ |

## Part B: WSM's own operations

Done before full pace on Monday 11 January 2027; reviewed at the checkpoint, Friday 9 April 2027.
Words: [scripts](../sales/scripts-sv.md). Method: [outbound playbook](../sales/outbound-playbook.md).

| Item | What to do | Why | Done (date, initials) |
|---|---|---|---|
| B1. Lead list outside git (pilot) | One shared spreadsheet outside every git repository; two personal logins; no copies in chat tools. Written down: its source, date and fields (Q-03). | D-26. A sole trader's details are personal data (R13 Q3). Keeping the scraped list depends on documented sources (D-42). | |
| B2. Company form and source per lead (pilot) | Each lead is tagged with its company form (unknown counts as sole trader) and the source and date of each detail, the phone number included. No tag, no contact. Before calling a sole trader, check that the firm is active. | D-42, D-25. NIX does not apply to a call aimed at an active firm; the owner of an inactive one is a consumer (R13 Q2). | |
| B3. Legitimate-interest assessment (pilot) | One page, dated, signed by both: the interest; why each field is needed; what protects the person (published details only, source told at first contact, one no ends everything, at most four contacts, a retention period). It also covers the proposal pages. | Legitimate interest needs a documented balancing test; IMY calls a marketing interest legitimate but not weighty (R13 Q3). No template was found (R06 §7). D-42. | |
| B4. Say where the details came from (pilot) | First call and first message: who we are and where we found the business. WSM's privacy text gives the rest. | GDPR article 14: at first contact, at the latest within a month (R13 Q3). Whether the spoken version alone is enough is (unverified). | |
| B5. Do-not-contact list (pilot) | Any no, in any channel, is entered the same day and blocks every channel, both founders, every number and address of that business. Checked at tagging and before each first contact. | The right to object to direct marketing is absolute (R13 Q3); a person who has said no may not be called again (R13 Q2). | |
| B6. Channel by company form (pilot) | Sole trader or unknown: phone, visit or addressed letter first; e-mail, SMS or direct message only after a logged yes. AB or HB: cold e-mail only to the general address, never to a named person. | E-mail to a sole trader needs prior consent; a company's general address does not; a named employee's address is unsettled (R13 Q1). Calls are allowed until the person says no (R13 Q2). SMS counts as e-mail; direct messages are untested (R11 §2.1). D-25. | |
| B7. The logged yes (pilot) | Before any written message to a sole trader: date, time and the words used, in the lead's row. Better: the owner sends the first message. | The sender must prove consent (R11 §2.2). Whether a yes on a call is enough was not researched (unverified). D-25. | |
| B8. Marketing e-mail | Each contains the five things in the table below. A "nej tack" (_no thanks_) is acted on the same day. No bought lists or tracking pixels. None in the pilot. | R13 Q1. D-21. | |
| B9. No call recording (pilot) | No call or video meeting is recorded. No recording app, no AI note-taker. | D-24. A recording is personal data and the other party must be told (R11 §2.2). | |
| B10. Retention (open, Q-48) | Default: a lead never reached, or lost, is deleted after 12 months without contact. Proposal files go with the page. The do-not-contact list is kept, with only what identifies the business. | The person must be told how long data is kept (R13 Q3). Whether that list may be kept without limit is (unverified). | |
| B11. Named person; tools | One founder answers for personal data and the do-not-contact list (Q-30; default Sales lead). Before sole traders' details go into a tool: know where it stores data and accept its data-processing terms. | D-42. Where the tools store data was not read (R06 §8) (unverified). | |
| B12. Proposal: content | Only what the may / may not table allows. | D-41, R13 Q15. A legal check first is open (Q-33); default: start with the strict rule. | |
| B13. Proposal: handling | Banner on every picture and page. On WSM's own domain, WSM's own no-index header, no sitemap. Forms and buttons off. Shown only to the business. Deleted after 21 days without a reply, at once on a no. | D-41. Cloudflare marks only preview deployments no-index (R04 §1.4). How the law applies to a private proposal is unsettled (R13 Q15). | |
| B14. WSM's site: identity (pilot) | Registered name (D-50), postal address (Q-43), e-mail, phone; organisation and moms numbers once they exist. Before that: both founders' names and that the company is being registered, only once it is filed. Same block in every e-mail signature. | R13 Q11; R13 Q1 for e-mail. The handelsbolag does not exist before registration (R13 Q4). | |
| B15. WSM's site: privacy text (pilot) | Covers businesses we contact (who holds the data, why, how long, the source, how to say no), customers and visitors. The page "Har du fått ett förslag från oss?" (_Have you received a proposal from us?_) says why, where the details came from, how to have it deleted, and that it gives no right to use the design. | GDPR article 14 (R13 Q3). D-41. | |
| B16. WSM's site: prices and terms | Prices excl. and incl. moms. The seven terms word for word as in the offer ([terms outline](customer-terms-outline.md), section 2); full terms once checked. WSM's own promises listed, no call recording among them; no reference to an industry code. The site itself meets part A. | D-19, D-49, D-24. | |
| B17. Concepts labelled; nothing invented | A design for a non-customer carries the concept label. A customer's site is shown only with written permission; a proposal only to the business it was made for. No invented customers, testimonials, reviews, logos or numbers. | D-18, D-41. | |
| B18. Review never a condition | The founding discount is for permission to show the site. A Google review is asked for once, after launch; no wording suggested; nothing depends on it. | D-18. A discount for a review is probably against Google's review rules (unverified). | |
| B19. No ranking promises, no legal fear | WSM promises correct facts and a working site, never a position on Google, visitors or sales. Never say the law requires a new site. The 14 days are WSM's own promise, never a legal right. None of the scam phrases (playbook, section 1). | D-14. Small firms are exempt from the accessibility law (R13 Q13). A business buyer has no right of withdrawal (R13 Q9). | |

### What every marketing e-mail contains (B8)

Full text: S6 in the scripts. Sections are *marknadsföringslagen* (R13 Q1).

| The e-mail shows | Rule |
|---|---|
| That it is marketing | 9 § |
| Who sends it: founder's name, registered company name, organisation number, postal address | 9 § |
| A working address for saying no; companies included | 20 § |
| Where the address was found | D-25; GDPR article 14 when the address is personal data (R13 Q3) |
| Links only to WSM's own site | 20 a § |

### What an unsolicited proposal may contain (B12)

| May | May not |
|---|---|
| The business name set in type | Their logo file |
| Address, phone number, opening hours and services as published, marked as a draft | Photos from their site, social media or Google profile, their customers' photos included |
| Authorisations as text, after a check in the public register | Authorisation badges or marks |
| Example images, WSM's own or licensed, labelled as examples | AI-generated people, premises, finished work or food |
| A placeholder where reviews will go | Review texts; invented services, prices or reviews |
| | Names or photos of staff and customers |

Sources: D-41; R13 Q15; R12 §2.2; R03 §3; R07 §3.

| Label | Text | Gloss |
|---|---|---|
| Banner on every proposal | Förslag från WSM till [Företag]. Inte publicerad. Inte [Företag]s officiella webbplats. | _Proposal from WSM for [Company]. Not published. Not [Company]'s official website._ |
| Concept design on WSM's site | Konceptdesign – ett exempel på hur en sida kan se ut. Företaget finns inte på riktigt. | _Concept design – an example of how a site can look. The business does not exist._ |
