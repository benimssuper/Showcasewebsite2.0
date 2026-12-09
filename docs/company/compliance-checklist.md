# Compliance checklist

_Status: Draft v2, 9 December 2026, updated after research run 1 (R10-R13). Items still marked (unverified) are on the verification backlog._

## Purpose

Two checklists. Part A is run on every customer site before it goes live. Part B covers WSM's own
operations: the lead list, outreach, WSM's website, unsolicited designs and marketing claims. Each
item says what to do, why, and which rule is behind it.
This is preparation material, not legal or tax advice.

> **Start here**
> 1. By 16 December (Sales lead): tag every lead with company form and source, start the do-not-contact list and write the one-page legitimate-interest assessment (B1; D-42).
> 2. Before the pilot, 30 phone calls by 23 December: do every Part B item marked "Pilot". On each call say who is calling, that it is a sales call, where the details came from and that the company is newly started.
> 3. Before the first design is sent (Tech lead; the first kit is due 22 December): build the proposal rules into the kit: banner, no indexing, forms off, no photos or logos from the business, deleted after 21 days (B5; D-41).
> 4. Before every launch (Tech lead): run Part A on the site and fill in the sign-off row.
> 5. Before Monday 11 January 2027 (both): the rest of Part B. No cold email before WSM has an organisation number, about 30 December 2026.
> 6. On Friday 22 January 2027: read what the telephone-sales inquiry proposed on 15 January and update B2.

## How to use this checklist

- **Part A** is the Tech lead's job (D-32), once per site, before launch. Copy the item numbers and
  the status column into the site's own folder and fill them in. The launch steps are in the
  [delivery procedure](../operations/delivery-sop.md), and how the kits build these rules in is in
  the [architecture](../tech/architecture.md). A site does not go live with an open item unless
  both founders agree and the reason is written down.
- **Part B** is done once by both founders, before full-pace outreach starts on Monday 11 January
  2027, and reviewed at the checkpoint on Friday 9 April 2027 and every quarter after that. The
  items that touch the pilot batch are marked "Pilot".
- **Status** is "To do", "Done" or "Not applicable". Everything starts as "To do".
- **Legal facts.** A reference such as (R13 Q12) means the fact was checked in research run 1
  against the authority's own page or the law text, read from search extracts; the confidence
  level is R13's. A reference to R10, R11 or R12 alone means the report found the fact in a named
  source but the fact-check did not re-read it. **(unverified)** marks what the research did not
  check, with the authority to ask.
- Choices that [`../decisions.md`](../decisions.md) does not make are marked **Proposed (new)** with
  an ID, CC-1 to CC-12, and listed below. The IDs and the Part A item numbers are kept from draft 1
  because other documents refer to them. Part B was rebuilt around D-41 and D-42 and has new
  numbers.
- Text shown to a customer or to a site visitor is in Swedish, followed by an English gloss in
  italics.

## Proposals in this checklist

| ID | Proposed (new) | Why |
|---|---|---|
| CC-1 | Customer sites set **no non-essential cookies** and carry no analytics or advertising pixels by default. A customer who wants them gets a proper consent banner as paid change work. | Analytics cookies need consent (R13 Q12). With none, no banner is needed, the site is faster, and there is nothing to get wrong. |
| CC-2 | Maps, booking widgets, social feeds and video are built as **links or click-to-load**, never loaded with the page. | An embed that stores or reads anything on the visitor's device needs consent before it loads (R13 Q12). |
| CC-3 | Contact-form messages are **forwarded to the customer's mailbox and not stored** (the design in the [architecture](../tech/architecture.md), its T-9). Logs hold time, site and outcome, never the content. Added here: logs at WSM and at the email service are deleted within 30 days where that can be set. | WSM handles as little personal data as possible for its customers. |
| CC-4 | Every site has a **licence log**: one line per image, font and icon set with source, licence, date and whether it is AI-generated. The starter kits already carry one (architecture, section 6); the site's own log adds what is specific to the customer. | A photographer's claim is one of the realistic ways WSM gets a bill (see [company set-up](company-setup-sweden.md)). |
| CC-5 | **AI images** are allowed only as decoration. They never show staff, premises, food, products, results or customers of a real business. No image marked "Exempelbild" is left at launch. | A made-up picture of a real business misleads its customers. |
| CC-6 | The **WCAG 2.1 AA baseline** in A4 is applied to every site, whether or not a law requires it. | Almost no WSM customer is covered by the accessibility law (R13 Q13). It is a quality point WSM can show, and most of it is built once into the starter kits (D-39). |
| CC-7 | Before launch the customer **confirms the facts in writing**: company details, prices, menu, allergens, opening hours. | Puts the responsibility where the knowledge is ([customer terms outline](customer-terms-outline.md), clause 10). |
| CC-8 | **Reviews** are shown as a link to the customer's Google profile. Review texts are not copied, and no review markup is added to the page. | Review texts belong to the people who wrote them (R12 §2.2). |
| CC-9 | **Now D-42:** WSM writes a one-page legitimate-interest assessment for the lead list and tells each person at first contact who is calling and where the details came from. Still proposed here: what the page contains (B1). | The two things an authority or an annoyed owner would ask for (R13 Q3). |
| CC-10 | WSM keeps a one-page **record of what personal data it handles**, and a one-page routine for a data incident. | Two people can keep this up; it answers most questions before they are asked. |
| CC-11 | Until WSM is registered, its website shows the founders' names, a phone number, an email address and a postal address, and says that the company is being registered. No organisation number and no F-skatt claim before they exist. | Owners are told to look a seller up. An honest "not yet" is better than a gap. |
| CC-12 | Photos of people on a customer site need the customer's written confirmation that each person has agreed. Photos of children are not used. | A picture of an identifiable person used in advertising needs that person's consent (R13 Q15). |

## Part A — every customer site before launch

The five rules that Part A is built on:

| Rule | What it means on every site | Source |
|---|---|---|
| Identity details | One footer block: name, address, email address and, where the business has them, organisation number, moms number and licensing authority | R13 Q11 |
| Cookies | No non-essential cookies; maps, video and booking widgets load on a click | R13 Q12 |
| Personal data | A data-processing agreement between WSM and the customer before the form goes live | R10 §9 |
| Accessibility | Built in as a quality point. Never used as a legal threat: services from micro-enterprises are exempt | R13 Q13 |
| The domain | The customer is the holder, always | R13 Q14 |

### A1. Company information on the site

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A1.1 | Show in the footer or on the contact page: the registered business name, postal address, email address and, where the business has them, organisation number and moms registration number. WSM adds the phone number. | A visitor must be able to see who is behind the site and look the business up. It is also the first thing a suspicious buyer checks. | *E-handelslagen* (2002:562) 8 §: a provider of online services must state its name, its address, its email address and, where applicable, its organisation number, moms registration number and competent licensing authority (R13 Q11, HIGH). The section was re-worded from 1 January 2026; the list is as stated. Konsumentverket supervises according to R10 §9 (not re-checked). | To do |
| A1.2 | If the trade needs a permit or authorisation, name it and the licensing authority. Ask in the intake. | Same rule; also a trust signal for trades and clinics. | Same section (R13 Q11). Regulated professions must state more; what exactly was not read (unverified). Check: konsumentverket.se. | To do |
| A1.3 | For an aktiebolag, also show the registered company name exactly, the town of its registered office and the organisation number. | A separate rule for limited companies. | *Aktiebolagslagen* is understood to require this on websites, letters and invoices (unverified). Whether a similar rule applies to a handelsbolag or a sole trader was not researched. Check: bolagsverket.se. | To do |
| A1.4 | For a sole trader, tell the owner before publishing that the organisation number is their personal identity number, and publish only what the rule requires. | The owner should not be surprised by their own website. | A sole trader's organisation number is the personal identity number (R13 Q3). Whether 8 § obliges a sole trader to publish it, and whether the moms number shows the same digits, is (unverified). Check: konsumentverket.se, skatteverket.se. | To do |
| A1.5 | "Godkänd för F-skatt" is shown only if the customer confirms it is true. | Customary on Swedish business sites; a false statement is misleading. | Not known to be required on a website (unverified). Check: skatteverket.se. | To do |
| A1.6 | Name, address and phone number are written the same way on the site, in the Google Business Profile and in the main directories. | Local search and trust (R09, section 7). | — | To do |

Footer block for the starter kits:

```text
[Företagets registrerade namn]
[Gatuadress], [postnummer] [ort]
Telefon [nummer] · E-post [adress]
Org.nr [nummer] · Momsreg.nr [SE…]
[Godkänd för F-skatt]
[Tillstånd: [typ]. Tillsynsmyndighet: [myndighet]]
```

_[The business's registered name] / [Street address], [postcode] [town] / Phone · Email /
Organisation number · Moms registration number / [Approved for F-skatt] / [Permit: [type].
Supervising authority: [authority]]_

### A2. Cookies, tracking and embeds

The design goal is a site that stores nothing on the visitor's device, so that no cookie banner is
needed (CC-1, CC-2).

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A2.1 | The site sets no cookies and uses no local storage, apart from what is strictly needed for a function the visitor asked for. | No consent is needed for nothing. | *Lagen (2022:482) om elektronisk kommunikation* 9 kap. 28 §: information may be stored on or read from a visitor's device only if the visitor is told the purpose and consents. Two exceptions: storage needed to transmit a message, and storage necessary for a service the visitor has expressly asked for (R13 Q12, HIGH). | To do |
| A2.2 | No analytics, advertising pixels or tag managers. If the customer wants visitor numbers, use statistics that work without cookies and without a script in the browser. | Most small businesses never open an analytics report. | Analytics is not a necessary purpose: PTS required consent before statistics cookies were set, and counts visits on its own site only after consent (R13 Q12, HIGH). No authority statement was found on statistics that store and read nothing on the device (unverified). Check: pts.se, imy.se, the vendor's own documentation. | To do |
| A2.3 | Fonts, scripts, styles and icons are served from the site itself. Nothing is fetched from a third party when the page loads. | A third-party request gives that party the visitor's IP address. | Whether loading a font from a third party needs consent or a legal basis was not researched (unverified). Check: imy.se. | To do |
| A2.4 | **Map:** the address as text, with a static map picture or without, and a link "Hitta hit". An interactive map loads only after a click, with the notice below. | A map embed may store cookies on the device. | No PTS statement on maps or video was found. The rule covers any storage or reading on the device, so an embed that sets cookies needs consent before it loads (R13 Q12, MEDIUM; the fact-checker's reading). What a given map embed stores, and the provider's terms for static images, are (unverified). Check: the provider's own terms. | To do |
| A2.5 | **Booking:** a button that opens the customer's booking page (D-37). An embedded widget only as click-to-load. | Same; and a link never breaks when the platform changes its widget. | As A2.4. | To do |
| A2.6 | **Instagram and Facebook:** a link to the profile, or photos the customer supplies. No automatic feed. A single post may load after a click. | Feed embeds track visitors and often break. | As A2.4. | To do |
| A2.7 | **Video:** a still image with a play button; the player loads after the click. Short clips can be hosted with the site. | Video players are understood to store data on the device even in their "privacy" modes (unverified). | As A2.4. Check: the video platform's documentation. | To do |
| A2.8 | If a customer insists on analytics or a pixel: a consent banner where "Neka" (_Reject_) is as easy as "Godkänn" (_Accept_), nothing loads before a yes, and the choice can be changed later. Done as paid change work. | Half a banner is worse than none. | PTS: consent must be voluntary, specific, informed and active. Saying no must be as easy as saying yes, in the same view, and withdrawing as easy as giving. Pre-ticked boxes, cookie walls and "continued use means consent" are not accepted (R13 Q12). | To do |
| A2.9 | Test in a private browser window with the developer tools open: no cookies, nothing in local storage, no requests to other domains before a click. Note the date in the site folder. | The only proof is a test. | — | To do |
| A2.10 | The privacy page says that the site uses no cookies for statistics or advertising, and names the services that load on click. | Visitors and authorities look for this text. | Where something is stored, the visitor must be told the purpose, and third-party cookies must be described (R13 Q12). On a site that stores nothing the text is a courtesy. | To do |

Click-to-load notice for a map:

> Kartan kommer från Google Maps. När du klickar på "Visa kartan" hämtas den från Google, som då kan
> lagra kakor på din enhet.
>
> [Visa kartan] [Hitta hit]

_The map comes from Google Maps. When you click "Show the map" it is fetched from Google, which can
then store cookies on your device. [Show the map] [Find us]_

Booking button:

> Boka tid – bokningen öppnas hos Bokadirekt.

_Book a time – the booking opens at Bokadirekt._

### A3. Contact forms and personal data

The customer is responsible for the messages its visitors send. WSM only passes them on
([customer terms outline](customer-terms-outline.md), clauses 13 and 13a).

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A3.1 | Ask for as little as possible: name, phone or email, message. No personal identity number, no health questions. | Less data, less risk. | Data minimisation is a GDPR principle; health data is a special category with stricter rules (unverified). Check: imy.se. | To do |
| A3.2 | Put the short notice below under every form, with a link to the privacy page. | The visitor must know who gets the message and why, at the moment of sending. | GDPR article 13 is understood to require this information when data is collected from the person (unverified). Check: imy.se. | To do |
| A3.3 | Publish a privacy page from the standard text below, with the customer as the responsible party and the customer's own contact details. The customer approves it. | It is the customer's legal text, not WSM's. | Same article (unverified). Which legal basis fits an enquiry form is to be confirmed. Check: imy.se. | To do |
| A3.4 | Messages are forwarded to the customer's mailbox and not stored. Logs hold time, site and outcome, never the content, and are deleted within 30 days where that can be set (CC-3). Send a real test message before launch. | WSM should hold as little of its customers' data as it can. | — | To do |
| A3.5 | Spam protection without tracking: a hidden field and a rate limit first. A third-party captcha only after checking what it stores on the device. | A captcha that stores or reads anything on the device brings back the consent rule in A2.1. | Per tool (unverified). Check: the vendor's documentation; pts.se. | To do |
| A3.6 | The data-processing agreement between WSM and the customer is accepted with the order, before the form goes live, and lists WSM's sub-processors. | WSM handles the form data on the customer's behalf. | GDPR article 28 calls for a written agreement when WSM hosts a form or analytics for a customer. It covers instructions, security, sub-processors and transfers outside the EU/EEA (R10 §9, MEDIUM). Where the hosting and email services process data is not known yet (unverified). The agreement is outlined in the [customer terms outline](customer-terms-outline.md), clause 13a. Check: imy.se, edpb.europa.eu. | To do |
| A3.7 | Tell the customer in the handover message to delete enquiries when they are dealt with. The privacy page states a period. | Data must not be kept longer than needed. | Storage limitation is a GDPR principle (unverified). Check: imy.se. | To do |
| A3.8 | Clinics, beauty and care: add the sentence about not writing sensitive details, and never label a field in a way that invites them. | People write about their health in free-text fields. | See A3.1 (unverified). | To do |
| A3.9 | The form sends over HTTPS, puts nothing in the page address, and shows a clear confirmation. | Basic security and usability. | — | To do |
| A3.10 | A newsletter sign-up is not part of the standard site. If a customer wants one, it is new work with its own consent wording. | Email marketing has its own consent rule. | Marketing by email to a natural person needs consent in advance (*marknadsföringslagen* (2008:486) 19 §; R13 Q1, HIGH). | To do |

Notice under the form:

> Vi använder dina uppgifter bara för att svara på ditt meddelande. Skriv inte känsliga uppgifter,
> till exempel om din hälsa. Läs mer i vår integritetspolicy.

_We use your details only to reply to your message. Do not write sensitive information, for example
about your health. Read more in our privacy policy._

The first sentence is the one the [architecture](../tech/architecture.md) already puts under every
form. The second and third are added here and should be built into the kits.

Standard text for the privacy page:

> **Så hanterar vi dina personuppgifter**
>
> [Företagets namn], org.nr [nummer], ansvarar för de personuppgifter som samlas in på den här
> webbplatsen.
>
> **Vilka uppgifter.** Det du själv skriver i kontaktformuläret: namn, telefonnummer eller
> e-postadress och ditt meddelande.
>
> **Varför.** För att vi ska kunna svara på din fråga.
>
> **Rättslig grund.** Vårt berättigade intresse av att svara den som kontaktar oss.
>
> **Vem som tar del av uppgifterna.** Vi själva och vår webbleverantör WSM – [Bolagsnamn], som
> driver webbplatsen åt oss, samt deras driftleverantör.
>
> **Hur länge.** Vi sparar ditt meddelande så länge ärendet pågår och raderar det senast
> [12 månader] efteråt, om inte lagen kräver att vi sparar det längre.
>
> **Kakor.** Webbplatsen använder inga kakor för statistik eller reklam. Kartan och bokningen
> hämtas från andra företag först när du klickar på dem, och då gäller deras villkor.
>
> **Dina rättigheter.** Du kan be att få veta vilka uppgifter vi har om dig, få dem rättade eller
> raderade och invända mot hur vi använder dem. Mejla [e-postadress]. Du kan också klaga hos
> Integritetsskyddsmyndigheten (IMY).

_How we handle your personal data. [Business name], organisation number [number], is responsible
for the personal data collected on this website. — What data: what you write in the contact form:
name, phone number or email address, and your message. — Why: so that we can answer your question.
— Legal basis: our legitimate interest in answering those who contact us. — Who sees the data: we
ourselves and our web supplier WSM – [registered name], which runs the website for us, and their
hosting supplier. — How long: we keep your message while the matter is open and delete it at the
latest [12 months] afterwards, unless the law requires us to keep it longer. — Cookies: the website
uses no cookies for statistics or advertising. The map and the booking are fetched from other
companies only when you click on them, and then their terms apply. — Your rights: you can ask what
data we hold about you, have it corrected or deleted, and object to how we use it. Email [address].
You can also complain to the Swedish Authority for Privacy Protection (IMY)._

The legal basis, the retention period and the list of rights in this text are (unverified) and are
on the list for the legal review. Check: imy.se.

### A4. Accessibility baseline

A practical version of WCAG 2.1 level AA, applied to every site as a quality point (CC-6). The
ratios and limits below are quoted from memory (unverified); check them against the WCAG 2.1 text
published by W3C (w3.org) and the Swedish guidance at digg.se. Most items are solved once in the
starter kits (D-39) and then only checked.

| # | What to do | Why | Status |
|---|---|---|---|
| A4.1 | **Language.** `lang="sv"` on the page; a `lang` attribute on any passage in another language. | Screen readers choose pronunciation from it. | To do |
| A4.2 | **Page titles.** Every page has its own descriptive title. | It is the first thing a screen reader says and what a search result shows. | To do |
| A4.3 | **Headings.** One h1 per page; levels in order without gaps; headings describe what follows. | Many users navigate by headings. | To do |
| A4.4 | **Contrast.** Body text at least 4.5:1 against its background; large text at least 3:1; buttons, form borders and icons at least 3:1 (unverified; w3.org). Check text placed on photos. | Low contrast is a very common fault and affects everyone reading a phone in sunlight. | To do |
| A4.5 | **Alt text.** Pictures that carry meaning are described; decorative pictures have an empty alt; a logo's alt is the business name. Menus, price lists and opening hours are real text, never pictures of text. | A picture of a menu cannot be read aloud, searched or translated. | To do |
| A4.6 | **Keyboard.** Everything can be reached and used with the Tab key, in a sensible order, with a visible focus mark. A "skip to content" link comes first. The mobile menu and click-to-load buttons work from the keyboard. | Some visitors cannot use a mouse or a touch screen. | To do |
| A4.7 | **Forms.** Every field has a visible label tied to it; required fields are marked in words; errors are explained in text next to the field; `autocomplete` is set for name, email and phone; nothing is shown by colour alone. | The contact form is the point of the site. | To do |
| A4.8 | **Links and buttons.** The text says where it leads ("Boka tid", _Book a time_, not "Klicka här", _Click here_). Phone numbers are `tel:` links. Touch targets are at least 44 by 44 pixels. | Clear for everyone; essential for screen readers. | To do |
| A4.9 | **Zoom and narrow screens.** The page works at 200 % zoom and at a width of 320 pixels without sideways scrolling (unverified; w3.org). | Many people enlarge text. | To do |
| A4.10 | **Motion and media.** Nothing plays sound by itself; animation stops when the visitor has asked for reduced motion; video has captions. | Movement and sound can make a page unusable. | To do |
| A4.11 | **Structure.** Header, navigation, main content and footer are marked up as such; lists are lists; tables are tables. | Assistive tools rely on it. | To do |
| A4.12 | **Test.** Run an automated accessibility test and fix every error. Then go through the page once with only the keyboard. Once per starter kit, listen to it in a screen reader. | Automated tests find only part of the problems. | To do |

The law, for the conversation with customers:

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A4.13 | **Never sell on legal fear.** Know which accessibility law could apply to the customer, and never use it as a sales argument. | Telling a small firm that the law forces it to buy a new site is false for almost all of WSM's customers, and it is the kind of pressure the trust kit (D-24) exists to avoid. | *Lagen (2023:254) om vissa produkters och tjänsters tillgänglighet* has applied since 28 June 2025. It covers e-commerce, consumer banking, electronic communications, e-books, audiovisual media and passenger transport, plus certain products. **Services from micro-enterprises are exempt** (10 §): fewer than ten employees and at most EUR 2 million in turnover or balance-sheet total. The exemption does not cover products (R13 Q13, HIGH). A site on which no consumer contract can be concluded falls outside the definition of an e-commerce service (R13 Q13, MEDIUM; the fact-checker's reading; PTS gives no advance rulings). Whether an online booking function makes a site an e-commerce service was not answered (unverified). That the law for public-sector websites leaves private small businesses out is (unverified). Check: pts.se, digg.se. | To do |
| A4.14 | If a customer has 10 or more employees or more than EUR 2 million in turnover, sells online to consumers, or works for the public sector, stop and check before launch. | These are the cases where a duty may exist. | Only the parts of a site that belong to the e-commerce service are covered. PTS supervises and began with larger web shops in autumn 2025 (R13 Q13). One source says a new agency takes over on 1 January 2027 (unverified). | To do |

### A5. Images, fonts and icons: licences

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A5.1 | Every image comes from one of four sources: the customer (A7), WSM's own camera, licensed stock, or AI under the rule in A6. Each is entered in the licence log (CC-4). | An unlicensed picture on a site WSM built is WSM's problem as well as the customer's. | A picture may not be used without the rights holder's permission. A photograph is protected for 50 years under *upphovsrättslagen* (1960:729) 49 a § even when it is not an original work, and being on the internet changes nothing. In PMÖD 2019:27 a man was sentenced to day-fines for publishing on his website a photo taken from Instagram (R13 Q15, HIGH). Commentary says the business whose site shows the picture is the one that pays (R12 §2.2). | To do |
| A5.2 | Never use pictures from an image search, from someone's Instagram or Facebook, from a competitor's site or from a supplier's catalogue without written permission. | These are the usual sources of claims. | As A5.1. | To do |
| A5.3 | Stock images: the licence must allow commercial use and must let the customer keep using the image after a handover. Note the restrictions, for example on recognisable people and brands. | Licences differ, and "free" libraries have conditions too. | Each library's licence terms (unverified until read). Check: the vendor's own licence page. | To do |
| A5.4 | Fonts: the licence allows use on websites and hosting with the site. Keep the licence file next to the font. | Many fonts are licensed for print or desktop only. | Each font's licence (unverified until read). Check: the licence text supplied with the font. | To do |
| A5.5 | Icon sets and code libraries: open licences only; give credit where the licence asks for it. | Same. | Each licence (unverified until read). | To do |
| A5.6 | Logos of other companies — booking platforms, payment methods, social networks, trade bodies — only as their brand rules allow, and only if the customer really uses or belongs to them. | A logo is a trademark, and a membership badge is a claim. | Nobody but the holder may, without permission, use in the course of trade a sign that is identical or confusingly similar to a trademark (*varumärkeslagen* (2010:1877) 1 kap. 10 §; R13 Q15). Each company's brand guidelines are (unverified until read). | To do |
| A5.7 | A map picture carries the credit its source requires. | Map data has licence conditions. | Each map provider's terms (unverified until read). | To do |

### A6. AI-generated images

| Acceptable | Never |
|---|---|
| Abstract backgrounds, textures, patterns | Staff, owners or customers who do not exist |
| Decorative illustrations and drawn icons | The premises, inside or outside, of a real business |
| A generic mood picture that does not claim to show this business, and that the customer has approved knowing it is AI-made | Food or drink for a real restaurant or café: the dish shown must be the dish served |
| Retouching a real photo: crop, light, removing clutter | Products the business sells; "before and after" results of a treatment or a job |
| Placeholder pictures in a demo, marked "Exempelbild" (D-41) | Review portraits, certificates, awards, press logos |
| | Changing what a real photo shows: adding dishes, guests, rooms or equipment |

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A6.1 | Apply the table above to every picture (CC-5). | A made-up picture of a real business misleads its customers. | Misleading marketing is understood to be prohibited by *marknadsföringslagen* (2008:486) 10 §; the rules on claims were not researched (unverified). Check: konsumentverket.se. | To do |
| A6.2 | Mark AI-generated pictures in the licence log, with the tool used. | Rules on labelling may change; the log makes it possible to find them. | EU rules on marking AI-generated content were not researched. Whether an AI picture has copyright protection is uncertain (unverified). Check: prv.se; the EU's official legal texts. | To do |
| A6.3 | Tell the customer which pictures are AI-made and get a written OK. | The customer answers for its own marketing. | — | To do |
| A6.4 | No picture marked "Exempelbild" and no placeholder text is left on a live site. | A demo picture on a live site is a false picture. | — | To do |

Message to the customer:

> De här bilderna är gjorda med AI och visar inte er verksamhet: [lista]. Är det okej att vi
> använder dem som dekoration, eller vill ni byta dem mot egna bilder?

_These pictures are made with AI and do not show your business: [list]. Is it all right that we use
them as decoration, or do you want to replace them with your own pictures?_

### A7. Customer-supplied photos

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A7.1 | The customer confirms in writing, in the intake, that it has the right to use what it sends. | Puts the responsibility where the knowledge is ([customer terms outline](customer-terms-outline.md), clause 10). | — | To do |
| A7.2 | Ask who took each set of pictures. A hired photographer: does the agreement cover the website, and must the photographer be named? | The business often does not own the pictures it has paid for. | Copyright arises with the person who creates the work and passes only by agreement, and only as far as the agreement says (R10 §8). A photograph is protected even when it is not an original work (R13 Q15). The photographer's right to be named is (unverified). Check: prv.se. | To do |
| A7.3 | Pictures taken from the customer's own Instagram or Google profile are used only after the customer confirms that the business took them. | Profiles mix the owner's pictures with other people's (R12 §2.2). | As A5.1. | To do |
| A7.4 | People who can be recognised — staff, clients in a salon chair, restaurant guests — appear only if the customer confirms that each of them has agreed. No pictures of children (CC-12). | A picture of a person is personal data. | A picture of an identifiable person used in advertising needs that person's consent (R13 Q15). What GDPR adds is (unverified). Check: imy.se. | To do |
| A7.5 | If someone objects to a picture, WSM removes it within 2 working days and tells the customer. | The quickest way to end a complaint. | — | To do |
| A7.6 | Product pictures from suppliers or brands: the customer confirms that resellers may use them. | Supplier images come with conditions. | The supplier's terms (unverified until read). | To do |

Line in the intake form:

> Jag intygar att [Företag] har rätt att använda de bilder, texter och logotyper som vi skickar till
> WSM, och att de personer som syns på bilderna har sagt ja till att vara med på webbplatsen.

_I confirm that [Company] has the right to use the pictures, texts and logos that we send to WSM,
and that the people who appear in the pictures have agreed to be on the website._

### A8. Maps and reviews

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A8.1 | The address is always there as text, with a link to a map. The interactive map follows A2.4. | Works for everyone, with or without scripts. | — | To do |
| A8.2 | Reviews: a link "Läs våra omdömen på Google". No review texts copied into the site (CC-8). | The texts belong to the people who wrote them. | Review texts are written by the reviewers, and Google's terms say that content may not be used without the owner's permission (R12 §2.2; not re-read in the fact-check). Check: Google's own terms and review policy. | To do |
| A8.3 | If the customer wants a quote from a client on the site: a real person, their own words, their written permission, and the name shown as they wish. | A testimonial is a marketing claim. | Marketing rules on reviews and testimonials were not researched (unverified). Check: konsumentverket.se. | To do |
| A8.4 | Never write, edit, select misleadingly or invent a review. Never show a star rating WSM has calculated. | Fake or edited reviews are a classic form of misleading marketing. | Understood to be prohibited as misleading marketing; a business that shows reviews may also have to say how it checks that they are genuine (unverified). Check: konsumentverket.se. | To do |
| A8.5 | No review or rating markup in the page's structured data. | Search engines restrict ratings a business publishes about itself. | Google's rules for review markup (unverified). Check: Google's own developer documentation. | To do |
| A8.6 | A review widget from a third party is an embed and follows A2. | Cookies and tracking. | See A2.4. | To do |

_"Läs våra omdömen på Google" — Read our reviews on Google._

### A9. Restaurant and café menus

The customer is responsible for allergens and prices
([customer terms outline](customer-terms-outline.md), clause 10). WSM's job is to publish exactly
what the customer supplies, and to make it easy to keep current. None of the rules in A9, A10 and
A11 was researched in run 1 (R10 §9 lists price information and claims on sites as not researched),
so every legal fact in them stays (unverified).

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A9.1 | The menu is text on the page. A PDF may be offered as well, never instead. | Readable on a phone, by a screen reader and by a search engine (A4.5). | — | To do |
| A9.2 | The customer approves every dish, description and price in writing before launch and at every change (CC-7). | A wrong price or ingredient on the site is the customer's promise to a guest. | — | To do |
| A9.3 | Allergens: publish only what the customer supplies, word for word. Never guess, never let an AI tool fill them in. The line "Fråga oss" below is used only if the customer confirms that this is how they inform guests. | A mistake here can hurt someone. | What a restaurant must say about allergens, and whether information on request is enough, is set by EU and Swedish food information rules (unverified). Check: livsmedelsverket.se. | To do |
| A9.4 | Prices are in kronor including moms. The menu shows the date it was last updated. | Guests are consumers. | Prices to consumers are understood to have to be clear and include moms, under *prisinformationslagen* (2004:347) (unverified). Check: konsumentverket.se. | To do |
| A9.5 | Ordering buttons open the customer's page on the ordering platform (D-37). If prices differ there, the customer decides whether to say so. | The platform's menu is the platform's. | — | To do |
| A9.6 | Alcohol is listed plainly, as part of the menu. No offers, no pushy wording, no pictures aimed at young people. | Alcohol marketing has its own strict rules. | *Alkohollagen* (2010:1622) is understood to require particular moderation in marketing (unverified). Check: konsumentverket.se. | To do |
| A9.7 | Food pictures show the restaurant's own dishes (A6). | The dish shown must be the dish served. | See A6.1 (unverified). | To do |
| A9.8 | A weekly lunch menu: agree who sends it and by when. The page hides last week's menu by itself. | A stale lunch menu is worse than none. | — | To do |

Line under a menu:

> Menyn uppdaterades [datum]. Priserna är inklusive moms. Har du en allergi? Fråga oss, så berättar
> vi vad rätterna innehåller.

_The menu was updated on [date]. Prices include moms. Do you have an allergy? Ask us and we will
tell you what the dishes contain._

### A10. Price information to consumers

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A10.1 | Prices aimed at private customers are in kronor, include moms, and say what is included. | The price a consumer sees should be the price they pay. | *Prisinformationslagen* (2004:347) (unverified). Check: konsumentverket.se. | To do |
| A10.2 | On a site aimed at other businesses, prices may exclude moms if each price says "exkl. moms". | Clear to both kinds of visitor. | Same (unverified). | To do |
| A10.3 | A "från"-price is a price someone can really get. | Otherwise it is bait. | *Marknadsföringslagen* 10 § (unverified). Check: konsumentverket.se. | To do |
| A10.4 | Trades and home services: a price "after ROT" or "after RUT" says so in the same place, and says that it applies to those entitled to the deduction. The percentage is easy to update. | The deduction depends on the buyer, and the rates change (R09, section 7). | How prices after ROT and RUT may be presented (unverified). Check: skatteverket.se, konsumentverket.se. | To do |
| A10.5 | A sale price or "ordinarie pris" is shown only if the customer can show the earlier price. | Price comparisons are regulated. | A rule on the lowest price in the previous 30 days is understood to apply to price reductions (unverified). Check: konsumentverket.se. | To do |
| A10.6 | Every price list shows the date it applies from, and the customer has approved it in writing (CC-7). | Old prices cause arguments at the till. | — | To do |
| A10.7 | "Gratis" is used only for something that is free with no conditions. | A favourite word of misleading marketing. | *Marknadsföringslagen* (unverified). Check: konsumentverket.se. | To do |

Line for a price after ROT:

> Priset gäller efter ROT-avdrag, för dig som har rätt till avdraget.

_The price applies after the ROT deduction, for those entitled to the deduction._

_"exkl. moms" — excluding moms; "från" — from; "ordinarie pris" — regular price; "gratis" — free._

### A11. Trade-specific rules

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A11.1 | Ask in the intake: "Behöver er verksamhet tillstånd, och vilken myndighet har tillsyn över er?" | Feeds A1.2 and warns WSM of a regulated trade. | — | To do |
| A11.2 | Clinics, dental, beauty and care: claims about results, and before-and-after pictures, are published only if the customer confirms they are allowed in its trade. | Health and treatment marketing has extra rules. | Not researched per trade (unverified). Check: konsumentverket.se; the trade's own supervising authority. | To do |
| A11.3 | Certificates, authorisations and trade-body memberships are shown only if the customer confirms they are current. | A badge is a claim. | *Marknadsföringslagen* 10 § (unverified). | To do |
| A11.4 | No "bäst i Tyresö", "billigast" or "störst" unless the customer can prove it. | Superlatives must be provable. | Same (unverified). Check: konsumentverket.se. | To do |

_"Does your business need a permit, and which authority supervises you?" — "best in Tyresö",
"cheapest", "biggest"._

### A12. Launch hygiene

| # | What to do | Why | Status |
|---|---|---|---|
| A12.1 | HTTPS everywhere; no content loaded over plain HTTP. | Browsers warn otherwise, and forms must be encrypted. | To do |
| A12.2 | The proposal banner, every "Exempelbild", every example price and the search-engine block from the preview are gone. The preview link is closed. | A live site must contain only real things. | To do |
| A12.3 | The customer's written approval of the design and of the facts is saved with the customer's records, outside the repository. | Proof for clause 10 of the terms; and nothing personal goes into git. | To do |
| A12.4 | The domain's registered holder is the customer: the customer's name and organisation number, with the customer's own email as contact (D-11). | Internetstiftelsen says the business itself must always be the holder of its .se domain, also when someone else registers the name for it (R13 Q14, HIGH). "The domain is always yours" must be true in the registry. | To do |
| A12.5 | The customer is the primary owner of the Google Business Profile; WSM is a manager. | Same principle. | To do |
| A12.6 | The licence log is complete and the cookie test (A2.9) and accessibility test (A4.12) are dated. | The file is the evidence. | To do |
| A12.7 | **The launch rule (D-48).** Only the website records in the customer's DNS were changed. Name servers, the registrar and the mail records were left alone unless the customer asked in writing. A test email was sent to and from the customer's address before and after the change. | A name-server change starts from an empty zone and copies nothing; this is how a web supplier breaks a customer's email (R12 §2.6). | To do |

### Out of scope: webshop pages

A webshop with cart and checkout is always a separate quote on a hosted shop platform (D-17). It
brings its own rules: distance-selling information, the consumer's right of withdrawal, delivery
and returns terms, payment, and possibly the accessibility law in A4.13, which names e-commerce
first. None of that is covered here. A checklist for shops is written when the first shop is
quoted, not before.

### Launch sign-off

| Site | Date | Part A complete, exceptions listed | Customer's written approval saved | Checked by |
|---|---|---|---|---|
| | | | | |

## Part B — WSM's own operations

Part B rests on R13 Q1–Q3 and Q15 and on D-24, D-25, D-41 and D-42. The working detail, with every
script, is in the [outbound playbook](../sales/outbound-playbook.md) and the
[scripts](../sales/scripts-sv.md); this part is the list to tick.

### B1. The lead list and personal data (D-26, D-42)

Company details are not personal data. A sole trader's name, number and organisation number are,
and so is a named person's direct number or name-based email address at an AB (R13 Q3, HIGH).

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| B1.1 | Write down where the list came from, when, with which tool, which fields it holds and how old it is (Q-03). By 14 December. Pilot. | Nothing else on this list can be done without it. | — | To do |
| B1.2 | **Tag every lead** with its company form (AB, HB, sole trader; unknown counts as sole trader) and with the source and date of each contact detail (D-42). By 16 December. Pilot. | The company form decides the channel (D-25). No source, no contact. | See the sentence above the table (R13 Q3). | To do |
| B1.3 | Rebuild or complete the list from the free Bolagsverket and SCB company data (D-42). | Clean origin, and the company form of every firm. | Both removed their fees in 2025 and offer free access to names, addresses and industry codes (R11 §3). No guidance from IMY on prospect lists built from scraped listings was found, and Google's terms for such data were not read (unverified). | To do |
| B1.4 | Write the **one-page legitimate-interest assessment** from the outline below (D-42). By 16 December. Pilot. | The legal basis has to exist on paper before the first call. | Direct marketing can rest on legitimate interest after a documented three-step balancing test (GDPR article 6.1 f; R13 Q3, HIGH). | To do |
| B1.5 | Record only what outreach needs: the fields in the [outbound playbook](../sales/outbound-playbook.md), section 7. Notes are factual and about the business. | Less data, less risk; the row can be requested by the person it is about. | Data minimisation and the right of access (unverified). Check: imy.se. | To do |
| B1.6 | **Say where the details came from, unprompted, at first contact** (D-42): on the call, in every first written message ("Vi hittade er adress på [källa]"), and in the privacy notice on WSM's site. Pilot. | An owner should never have to ask "where did you get my number?". | When data did not come from the person, they must be told who holds it, why, for how long, where it came from and that they can object: at the first contact if the data is used to contact them, at the latest within a month (GDPR article 14; R13 Q3, HIGH). Whether the short spoken version is enough without the written notice is (unverified). | To do |
| B1.7 | **The do-not-contact list.** A "no" in any channel is entered the same day and blocks every channel, both founders and every number and address of that business (D-42). The list is checked when a lead is tagged and again before each first contact. Pilot. | The right to say no to marketing has no exceptions. | A person can object to direct marketing at any time, and the data may then no longer be used for it. Nothing is weighed (GDPR article 21; R13 Q3, HIGH). | To do |
| B1.8 | The do-not-contact list holds the minimum needed to recognise the business again: name, organisation number or phone number, the date, the channel and who made the entry. It is kept without a time limit. | It cannot work if it is deleted. | Whether keeping such a list for good is acceptable is (unverified). Check: imy.se. | To do |
| B1.9 | **Before calling a sole trader, check that the firm is active,** and note where and when it was checked (D-42). Pilot. | The owner of a firm that is no longer active is a consumer, and the block register for private individuals then applies. | NIX-Telefonen does not apply to a call aimed at an active firm, also on a private mobile number; a person whose firm is no longer active is covered (R13 Q2, MEDIUM; from NIX-nämnden's decisions). The exact wording of the NIX rule today was not read (unverified). | To do |
| B1.10 | Delete rows for leads that were never contacted or were lost more than 12 months ago (playbook P-13). | Data is not kept without a purpose. | Storage limitation (unverified). | To do |
| B1.11 | The list stays outside this repository and outside every other git repository (D-26). No exports, screenshots or copies in chat tools. Access for the two founders only, each with their own login and two-step verification; no share links. Pilot. | A repository keeps every version for ever. `.gitignore` already blocks the common file names as a safety net. | — | To do |
| B1.12 | Know where the spreadsheet is stored, and accept the provider's data-processing terms. | The provider handles the data on WSM's behalf. | GDPR article 28; storage outside the EU needs its own check (unverified). Check: imy.se; the provider's own terms. | To do |
| B1.13 | Name the founder who is responsible for personal data and keeps the do-not-contact list (Q-30; default the Sales lead). A request from an owner to see or delete their data is answered within a month. | It is a right, and a fast answer ends most complaints. | The one-month limit for such a request (unverified). Check: imy.se. | To do |
| B1.14 | Keep the one-page record of what personal data WSM handles, and the incident routine: who decides, and that a serious incident may have to be reported quickly (CC-10). | Preparedness on two pages. | A record of processing and a 72-hour reporting limit to IMY are understood to follow from GDPR articles 30 and 33 (unverified). Check: imy.se. | To do |
| B1.15 | A design made for a prospect contains that prospect's details. It follows B5: private link, not indexed, deleted 21 days after it was sent if there is no reply (D-41). | A forgotten demo is a published page about someone else's business. | — | To do |

**The one-page legitimate-interest assessment.** IMY tests legitimate interest in three steps
(R13 Q3). The page answers them for WSM and is dated and signed by both founders.

| Step | Question | What WSM writes down |
|---|---|---|
| 1 | Is there a legitimate interest? | To offer a website to local businesses that have none or a weak one. IMY accepts a commercial marketing interest as legitimate but has said that it does not weigh especially heavily (R13 Q3), so steps 2 and 3 carry the page |
| 2 | Is the processing necessary for it? | The fields kept per lead and why each is needed: business name, company form, organisation number, the published contact details and their source, trade, website status, contact history. Nothing private |
| 3 | Do the person's interests weigh heavier? | What keeps the weight low: only contact details the business itself publishes; told at first contact who we are and where we found them; one "no" stops every channel the same day; at most four contacts in 14 days (D-43); rows deleted after 12 months; the list kept outside the repository with two personal logins |
| Also on the page | — | Who is responsible (Q-30), where the list is stored, how a person objects or asks for their data, and the date of the next review |

On the call, the source is part of the opener (S1 in the scripts): _"Jag hittade [Företag] på
[källa] …"_ (_I found [Company] on [source] …_). If the owner asks where the number came from, the
answer is S3:

> Vi hittade [Företag] på [källa], där numret står som företagets nummer. Vi använder det bara för
> att höra av oss om det här. Vill du att jag stryker er från listan gör jag det direkt. Hur vi
> hanterar uppgifter står på [wsm-domän].

_We found [Company] on [source], where the number is listed as the business's number. We only use
it to get in touch about this. If you want me to take you off the list, I'll do it right away. How
we handle details is described on [website]._

### B2. Channels: phone, email, SMS and messages (D-25, D-43)

**Channel by company form.** The form is looked up before the first contact. Unknown counts as a
sole trader, and so does a kommanditbolag until it has been checked.

| Channel | Sole trader (*enskild firma*) | Company (AB, HB): general address or number | Company: a named person's address or direct number | Source |
|---|---|---|---|---|
| Phone call | Allowed unless the person has clearly said no. Check first that the firm is active (B1.9) | Allowed. Nothing in the Marketing Act restricts calls to companies | Allowed. The number is personal data, so B1 applies | R13 Q2, HIGH; R13 Q3 for the personal data |
| Email | **Only after a logged yes.** This covers an info@ address at a sole trader's firm too | **Allowed without consent,** with the content in B2.5 | Unsettled. Phone first, or write to the general address | R13 Q1: HIGH; LOW for named addresses (unverified) |
| SMS | Only after a logged yes | No rule found (unverified). WSM treats it as email | Only after a yes | R11 §2.1 |
| Direct message on Instagram or Facebook | Only after a logged yes | Business accounts only, sent by hand, asking before any picture or link is sent | Never to a private profile | R11 §2.1, LOW: not tested in court (unverified) |
| Addressed letter | Allowed unless the person has objected | Allowed | — | R11 §2.1 |
| Visit | No rule was found (unverified). Leave when asked | Same | — | R11 §2.1 |

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| B2.1 | Record every lead's company form before any written message is sent (B1.2). Pilot. | The company form decides the channel. | — | To do |
| B2.2 | **The pilot is 30 phone calls and nothing else** (D-21): no cold email, no invoices, and every call says openly that the company is newly started. Cold email starts when WSM has an organisation number for the signature, about 30 December 2026 (playbook P-6). Pilot. | A seller with no organisation number fails the check owners are told to make (R11), so say it before they ask. | A handelsbolag exists only once it is in the trade register (R13 Q4). | To do |
| B2.3 | Cold email only to an AB or HB, and only to the company's general address (D-25). | Email to a natural person needs consent first. | *Marknadsföringslagen* (2008:486) 19 § requires prior consent for marketing by email to a natural person, and the preparatory works say this covers sole traders who get the email as business owners. A legal person needs no consent; an HB is a legal person (R13 Q1, HIGH). | To do |
| B2.4 | Sole traders get a call, a visit or a letter first. An email, SMS or direct message goes to them only after they have said yes; the yes is logged with date, time, who said it and to what (D-25). Pilot. | The sender carries the burden of proving the consent (R11 §2.2). | As B2.3. SMS to a natural person is treated as electronic mail (R11 §2.1). Direct messages have not been tested in court (unverified). Whether a yes on a call covers the email or SMS that follows was not researched (unverified). | To do |
| B2.5 | Every marketing email carries the six things in the table below (D-25). A "nej tack" is acted on the same day. | The sender must be identifiable and the opt-out must work. | See the table (R13 Q1, HIGH). | To do |
| B2.6 | On the phone: full name, WSM, Tyresö, "det här är ett säljsamtal" and where we found the business, in the first sentences (D-24, D-42). Stop when asked. Never call again after a no. Pilot. | It is the rule, and it is the opposite of the scam pattern (R09, section 6). | A call by a person is allowed unless the natural person has clearly objected, and that holds for a sole trader's mobile number too (*marknadsföringslagen* 21 §; R13 Q2, HIGH). | To do |
| B2.7 | **At most four contacts in 14 days** — day 0, 2, 5–7 and 14 — then stop. One new attempt after six months if nothing was refused (D-43). | A fourth follow-up is where complaints start to rise (R12 §2.5). | — | To do |
| B2.8 | No bought email lists, no automated sending, no tracking pixels in cold emails (playbook P-6). Which links are opened is counted from the server logs, without cookies, and the privacy notice says so. | Each of the first three adds legal risk and looks like spam. | Counting requests in server logs stores nothing on the device, so it should fall outside the cookie rule in A2.1; no authority has confirmed that (R12 §2.4) (unverified). That a named sole trader opened a link is personal data (R12 §2.4). | To do |
| B2.9 | No agreement on the phone: a written offer, a written yes, an order confirmation (D-24). Every new customer gets 14 days to change their mind (D-40). **Never call the 14 days a legal right.** Pilot. | An oral yes binds a business and a business buyer has no right of withdrawal, which is exactly why owners fear these calls. | Both checked: an oral yes binds between businesses (R13 Q9, MEDIUM); no business buyer, sole traders included, has a statutory right of withdrawal, and the written-confirmation rule from 2018 covers consumers only (R13 Q9 and Q2, HIGH). | To do |
| B2.10 | Read the industry code for phone sales between businesses, follow it, and say so on WSM's site (D-24). | Parliament points to it as the existing protection (R11 §2.2), and WSM's own rules already go further. | The code asks for a 7-working-day right of withdrawal, a written confirmation within 7 working days with price, period and terms, honesty, and ending the call when asked (R11 §2.2). Whether its text is current is (unverified). | To do |
| B2.11 | On Friday 22 January 2027, read what the government inquiry on telephone sales proposed on 15 January and update this section. | It may tighten the rules for sales calls. | The inquiry is to consider prior consent for sales calls and a possible ban. It is framed around consumers; whether it touches calls to businesses is not known (R13 Q2) (unverified). | To do |

**What every marketing email contains** (R13 Q1; D-25). The full text is S6 in the scripts.

| The email shows | Rule | In WSM's email |
|---|---|---|
| That it is marketing | *Marknadsföringslagen* 9 § | _"Det här är reklam som ni inte har bett om"_ in the first paragraph |
| Who is behind it | 9 § | The founder's full name, WSM, the registered company name, organisation number, postal address and phone number |
| A valid address for saying no. This applies to companies too | 20 § | _"Vill ni inte ha fler mejl från oss? Svara 'nej tack', så tar jag bort er adress direkt."_ The reply address works and is read every working day |
| No link to a page that hides who is behind it | 20 a § | Links go only to WSM's own site |
| Where the address was found | D-25; GDPR article 14 when the address is personal data | _"Vi hittade er adress på [källa]."_ |
| Why the business got a design and how to have it deleted | D-41 | A link to the page "Har du fått ett förslag från oss?" |

_"This is advertising that you have not asked for" — "Don't want more emails from us? Reply 'nej
tack' and I will remove your address at once." — "We found your address on [source]." — "Have you
received a proposal from us?" — "det här är ett säljsamtal": this is a sales call._

### B3. Calls are never recorded (D-24)

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| B3.1 | Do not record calls. No recording app on the phones that are used for sales. If an owner asks, the answer is the line below. Pilot. | A written yes makes a recording pointless, and "I will just start the recording" is part of the scam pattern (R11 §1.4). | Recording a call you take part in is not a crime, but a business recording is personal data, and the other party must be told that it happens, why and for how long it is kept (R11 §2.2, MEDIUM). Recording would need a change to D-24 first. | To do |
| B3.2 | Video meetings are treated the same way: not recorded, and no AI note-taker joins without the owner's yes. | Same. | Same. | To do |
| B3.3 | Call notes are written as if the owner will read them. | They may ask to (B1.13). | — | To do |

> Nej. Vi spelar aldrig in samtal. Det vi kommer överens om får du skriftligt på mejl i stället,
> och inget gäller förrän du har svarat ja skriftligt.

_No. We never record calls. What we agree on you get in writing by email instead, and nothing
counts until you have answered yes in writing._

### B4. WSM's own website (D-19, D-38)

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| B4.1 | Company information as in A1: registered name, address, email, phone, organisation number, moms number. The same block in every email signature. | WSM must pass the check it builds for others. | *E-handelslagen* 8 § (R13 Q11). | To do |
| B4.2 | Until WSM is registered: the founders' full names, phone, email and postal address, and the text below (CC-11). The organisation number is added when it arrives, about 30 December 2026 if the handelsbolag is filed by 11 December. "Godkänd för F-skatt" and the moms number are added when they exist, mid-January to mid-February 2027. Pilot. | Honest about being new. Never show a number that does not exist. | 8 § asks for the organisation and moms numbers where the firm has them (R13 Q11), so name, address and email are what can be given before registration (our reading). The dates are from R13 Q4. | To do |
| B4.3 | A privacy notice for WSM itself, covering three groups: businesses WSM contacts, customers (contact and invoice details), and visitors to the site. For the first group it says who holds the data, why, for how long, where it came from, how to say no, and that link opens are counted (B2.8). Pilot. | WSM is the responsible party for all three. | The content for contacted businesses follows GDPR article 14 (R13 Q3). What article 13 requires for customers and visitors is (unverified). Check: imy.se. | To do |
| B4.4 | The page **"Har du fått ett förslag från oss?"** is live by 22 December: why WSM made the design, where the details came from, how to have it deleted, and that the proposal gives no right to use the design (D-41). Pilot. | Every banner and every first message links to it. | — | To do |
| B4.5 | Prices published, each shown excl. and incl. moms (D-19, D-49). | Hidden prices are what phone sellers do (R08). | WSM registers for moms from the start; the exemption ends at 120,000 kr of turnover a year (R13 Q6). | To do |
| B4.6 | The seven terms in plain language, word for word as in the [customer terms outline](customer-terms-outline.md), and the full terms once they are reviewed (D-19). | The terms are part of the trust kit (D-24). | Points 6 and 7 are WSM's own promises, not legal duties (R13 Q9). | To do |
| B4.7 | The site says that calls are never recorded and that WSM follows the industry code for phone sales between businesses (D-24; B2.10). | Said in public, it can be checked. | — | To do |
| B4.8 | No cookies, no analytics, no third-party requests; the A2 test is run on WSM's own site. | Same standard as for customers. | See A2.1. | To do |
| B4.9 | The accessibility baseline in A4 is met. | WSM's own site is the first example a prospect sees. | — | To do |
| B4.10 | The Swedish and English versions say the same thing (D-38). The page states that the Swedish text applies if they differ. | Two versions drift apart. | Which language version governs is a question for the lawyer. | To do |
| B4.11 | Examples: a concept design is labelled as a concept, for a business that does not exist. A customer's site is shown only with written permission (D-18). No prospect's design is ever shown. | An invented portfolio is a false claim about experience. | See B6. | To do |

Text for WSM's site before registration. Use it once the application has been filed:

> WSM drivs av [Förnamn Efternamn] och [Förnamn Efternamn] i Tyresö. Företaget är under registrering
> hos Bolagsverket. Organisationsnumret publiceras här så snart vi har fått det.

_WSM is run by [First name Surname] and [First name Surname] in Tyresö. The company is being
registered with Bolagsverket. The organisation number will be published here as soon as we have it._

Label on a concept design:

> Konceptdesign – ett exempel på hur en sida kan se ut. Företaget finns inte på riktigt.

_Concept design – an example of how a site can look. The business does not really exist._

### B5. What an unsolicited design may and may not contain (D-41)

No source covers a proposal that is shown only to the business itself, so WSM uses nothing that
needs permission (R13 Q15). Q-33 asks whether a lawyer should check this before the pilot; the
default is to start with the strict rule below. In the first 100 approaches only every second lead
gets a design at all (D-44).

| # | Material | In the design? | How | Basis |
|---|---|---|---|---|
| B5.1 | Business name | Yes | Set in a typeface, as text | D-41. A name is a fact; that facts are not protected as such is general knowledge (unverified). A sole trader's name is personal data (R13 Q15) |
| B5.2 | Address, phone number, opening hours and services, as published | Yes | Under the line "Utkast – kontrollera uppgifterna". Ask the owner to check them | D-41. Facts, as above |
| B5.3 | Prices and menu items | Only as labelled examples | "Exempelpriser – stäms av med er" | Not on D-41's list. A wrong price for a real business could mislead its customers |
| B5.4 | Colours and general style | Yes | As inspiration, not as a copy of their graphic identity | — |
| B5.5 | Their logo file | **No** | The name in type, or a box "Er logotyp här". Ask for the logo after a yes | D-41. A logo is a trademark: nobody but the holder may use it in the course of trade without permission (*varumärkeslagen* 1 kap. 10 §; R13 Q15). Whether a logo is also a copyright work was not checked (unverified) |
| B5.6 | Photos from their website, Instagram, Facebook or Google profile | **No** | WSM's own kit pictures or licensed stock, labelled "Exempelbild" | D-41. Not without the rights holder's permission; a Swedish court fined a man for publishing a photo taken from Instagram (PMÖD 2019:27; R13 Q15, HIGH) |
| B5.7 | Photos that customers uploaded to their Google profile | **No** | — | Google's terms: content may not be used without the owner's permission (R12 §2.2) |
| B5.8 | Photos or names of staff and customers | **No** | — | Personal data; a picture of an identifiable person in advertising needs that person's consent (R13 Q15) |
| B5.9 | Review texts | **No** | A placeholder: "Här visas era omdömen från Google" | D-41. Written by the reviewers (R12 §2.2) |
| B5.10 | Text from their current site | No | Write new text from the facts | WSM's caution; not researched (unverified) |
| B5.11 | Invented services, prices or reviews | **No** | Only facts from their public profile | AI-invented facts are a named risk in demo outreach (R12 §1.3) |
| B5.12 | A screenshot of their own site or listing, sent only to them | With care | Cut away photos and review texts. Describing the difference in words is always safe | How the rules apply to something shown only to the business itself is not settled (R13 Q15, MEDIUM) (unverified) |

Rules for every unsolicited design, whatever it contains (D-41):

| # | What to do | Why | Status |
|---|---|---|---|
| B5.13 | Every picture and every page carries the banner below. It cannot be switched off in the kit. | Nobody should take it for the business's own site. | To do |
| B5.14 | A live demo sits on WSM's own domain on a link that cannot be guessed. It is not indexed and is in no sitemap. Its forms and booking buttons do not work. | A stranger must never believe that a message reached the business. Whether a preview could count as misleading towards the business's customers was not checked (R12 §2.2) (unverified). | To do |
| B5.15 | **Deleted 21 days after it was sent if the owner has not replied,** and at once when the owner says no or asks. The last message names the date. | D-41. Draft 1 said 30 days; that is replaced. | To do |
| B5.16 | The banner and the first message link to the page "Har du fått ett förslag från oss?" (B4.4). | The owner sees why, from where, and how to have it deleted. | To do |
| B5.17 | The proposal gives the business no right to use the design, and WSM no right to their material. The page and the message that carries the picture say so. | Keeps both sides clean if there is no deal. | To do |
| B5.18 | Show it only to the business. Never in WSM's portfolio, never on social media, never to another prospect. | Publishing is where the legal risks start. | To do |
| B5.19 | Never register a prospect's business name as a domain (playbook P-4). | It is the classic domain-seller trick, and the name is theirs. | To do |
| B5.20 | If two or more owners in any 100 approaches are upset about how their details were used, stop using that kind of material (R12 §2.7). | The owners' reaction is the test no law text gives. | To do |

> Förslag från WSM till [Företag]. Inte publicerad. Inte [Företag]s officiella webbplats.

_Proposal from WSM for [Company]. Not published. Not [Company]'s official website._

_"Utkast – kontrollera uppgifterna": draft – please check the details. "Exempelpriser – stäms av
med er": example prices – to be confirmed with you. "Er logotyp här": your logo here. "Exempelbild":
example picture. "Här visas era omdömen från Google": your reviews from Google are shown here._

### B6. Honest marketing claims

These apply to WSM's website, calls, emails, offers and social media. The rule behind most of them
is understood to be the ban on misleading marketing in *marknadsföringslagen* (2008:486) 10 §; the
rules on claims were not researched (unverified). Check: konsumentverket.se.

| # | What to do | Why | Status |
|---|---|---|---|
| B6.1 | **No ranking promises.** WSM says "grunderna för att synas lokalt på Google" and never "först på Google" or any position, visitor number or sales figure. | Nobody can promise a ranking, and SEO sold by phone is on the warning lists (R08). | To do |
| B6.2 | **Concept designs are labelled as concepts.** A design for a business that is not a customer is never shown as customer work. | An invented portfolio is a false claim about experience. | To do |
| B6.3 | **No invented testimonials, customers, logos or numbers.** "Våra kunder" is used when there are customers. Until then WSM says it is new. | Same; and Tyresö is small enough for it to be noticed. | To do |
| B6.4 | **Never say** "vi behöver referenskunder", "ni har blivit utvalda", "gratis hemsida", "erbjudandet gäller bara i dag", "vi samarbetar med Google" (D-18; scripts). | These are the phrases official warnings teach owners to recognise (R09, section 6; R11 §1). | To do |
| B6.5 | **Statistics only with a source.** A figure on the website or in a pitch comes from a research report and names where it is from. | An unsourced number is a claim WSM cannot defend. | To do |
| B6.6 | **Competitors.** Do not name them in marketing. If an owner brings one up, say only what can be shown on the competitor's own published price list. | Comparative advertising is understood to have its own conditions (unverified; konsumentverket.se). | To do |
| B6.7 | **Reviews of WSM.** Ask founding customers for an honest review after launch. Never write or suggest the text, and never make anything depend on what it says. | Rewards for reviews may break Google's rules and marketing law (unverified; Google's review policy, konsumentverket.se). D-18 links the discount to a review; the open question is in the playbook. | To do |
| B6.8 | **How the sites are made.** If asked, say that the founders build the sites themselves with AI-assisted coding (D-34). Never claim "handkodad" or "helt unik" if a starter kit was used (D-39). | An owner who later learns otherwise will feel tricked. | To do |
| B6.9 | **The website, the offer and the terms say the same thing.** "Ingen bindningstid", the prices excl. and incl. moms and the seven points are identical everywhere. Change them in one sitting. | A difference between the page and the contract is misleading by itself. | To do |
| B6.10 | **Never sell on legal fear.** Not "lagen kräver en ny hemsida", not about accessibility, not about GDPR. | Services from micro-enterprises are exempt from the 2025 accessibility law (R13 Q13; A4.13), and pressure is the scam pattern. | To do |
| B6.11 | **The 14 days are WSM's promise, not the law's.** Say "vi ger er 14 dagar att ändra er", never "ni har ångerrätt enligt lag". | A business buyer has no statutory right of withdrawal (R13 Q9). Claiming one would be a false statement about the law. | To do |
| B6.12 | **Promises WSM can keep.** Response times and delivery dates in marketing match the [customer terms outline](customer-terms-outline.md), CT-11. | A marketing promise can become part of the agreement. | To do |

_"the basics for being found locally on Google" — "first on Google" — "our customers" — "we need
reference customers", "you have been selected", "free website", "the offer is only valid today",
"we work with Google" — "hand-coded", "completely unique" — "no binding period" — "the law requires
a new website" — "we give you 14 days to change your mind", "you have a right of withdrawal by
law"._

### B7. Records and routines

| # | What to do | Why | Status |
|---|---|---|---|
| B7.1 | Offers, written yeses, order confirmations, design approvals, cancellations and the log of every "yes, send it" from a sole trader are saved outside git. | They are WSM's evidence, and they contain personal data. | To do |
| B7.2 | The data-processing agreement and the list of WSM's sub-processors are kept current; customers are told before a sub-processor changes. | Promised in the agreement ([customer terms outline](customer-terms-outline.md), clause 13a). | To do |
| B7.3 | This checklist is reviewed on 22 January 2027 (B2.11), at the checkpoint on Friday 9 April 2027 and every quarter after that. Items that turn out wrong are corrected here and on live sites. | The fact-check of R10 to R12 has run, and what is left is in the table at the end. | To do |
| B7.4 | A complaint from an authority, a photographer or an owner goes to both founders the same day and is answered in writing within 2 working days. If money is claimed, the insurer is told as the policy requires (D-46). | In a handelsbolag both partners answer for all the firm's debts, and a creditor can claim the whole amount from either of them (R13 Q4). | To do |

## Where to check what

| Topic | Authority or source |
|---|---|
| Personal data, GDPR, data-processing agreements, call recording | Integritetsskyddsmyndigheten, imy.se; the European Data Protection Board, edpb.europa.eu |
| Cookies and similar storage | Post- och telestyrelsen, pts.se; imy.se where personal data is involved |
| Marketing law, email and phone rules, price information, reviews, company information on websites | Konsumentverket, konsumentverket.se |
| The block register for private individuals | NIX-nämnden, nixnamnden.se |
| Statute texts and government bills | Sveriges riksdag, riksdagen.se |
| Accessibility law and guidance | pts.se; Myndigheten för digital förvaltning, digg.se; W3C, w3.org for WCAG itself |
| Copyright, trademarks, company names | Patent- och registreringsverket, prv.se |
| Company information for an AB, HB or sole trader | Bolagsverket, bolagsverket.se; verksamt.se |
| Moms, F-skatt, ROT and RUT, invoices | Skatteverket, skatteverket.se |
| Food information and allergens | Livsmedelsverket, livsmedelsverket.se |
| .se domains and holders | Internetstiftelsen, internetstiftelsen.se |
| Reviews, maps, business profiles, structured data | Google's own terms, policies and developer documentation |
| Image, font and icon licences | Each vendor's own licence page |

## What changed from draft 1, and what is still unverified

Corrected in this draft:

- A sole trader has no statutory 14-day right of withdrawal; no business buyer has one (R13 Q9).
- An unsolicited design is deleted after 21 days without a reply, not 30 (D-41).
- *E-handelslagen* 8 § asks for the organisation and moms numbers where the business has them, and
  for the licensing authority where there is one; the phone number is WSM's addition (R13 Q11).
- NIX does not apply to a call aimed at an active firm, also on a private mobile number. The check
  before a call to a sole trader is that the firm is active (R13 Q2).
- The source of a lead's details is said at first contact, not only when the owner asks (D-42).

Still unverified, for the verification backlog. "High" means the fact decides how every site is
built or how outreach is run.

| # | Statement (unverified) | Items | Check with | Priority |
|---|---|---|---|---|
| 1 | Whether *marknadsföringslagen* 19 § covers a named employee's work address | B2 table | konsumentverket.se | High |
| 2 | SMS to a company and direct messages to anyone: no rule or court case found; whether a yes on a call covers the email or SMS that follows | B2 table, B2.4 | konsumentverket.se | High |
| 3 | What the telephone-sales inquiry proposes on 15 January 2027, and whether it touches calls to businesses | B2.11 | regeringen.se | High |
| 4 | IMY's view on prospect lists built from scraped listings; Google's terms for such data; whether the spoken information at first contact is enough | B1.3, B1.6 | imy.se; Google's own terms | High |
| 5 | Whether the do-not-contact list may be kept without a time limit; the one-month limit for a request; record of processing and 72-hour incident reporting | B1.8, B1.13, B1.14 | imy.se | Medium |
| 6 | The exact wording of the NIX rule on sole traders today | B1.9 | nixnamnden.se | Medium |
| 7 | Whether the industry code for phone sales between businesses is current | B2.10 | Svensk Handel; Kontakta | Medium |
| 8 | Counting link opens and visits without cookies needs no consent | A2.2, B2.8 | pts.se, imy.se | High |
| 9 | What map, video, booking and social embeds store on the device; no PTS statement on embeds was found | A2.4 to A2.7 | pts.se; each platform's documentation | High |
| 10 | Loading a font from a third party needs consent or a legal basis | A2.3 | imy.se | Medium |
| 11 | Where the hosting and email services process data, and what a transfer outside the EU requires | A3.6, B1.12 | imy.se; each vendor's own terms | High |
| 12 | GDPR article 13 information at a form; legitimate interest as the basis for an enquiry form; storage limitation; health data as a special category | A3.1 to A3.3, A3.7, A3.8, B4.3 | imy.se | High |
| 13 | What regulated professions must add to the identity details; whether a sole trader must publish the organisation number; the rule for an aktiebolag's website; "Godkänd för F-skatt" on a website | A1.2 to A1.5 | konsumentverket.se, bolagsverket.se, skatteverket.se | Medium |
| 14 | Whether an online booking function is an e-commerce service; the law for public-sector websites; a new accessibility agency on 1 January 2027 | A4.13, A4.14 | pts.se, digg.se | Medium |
| 15 | WCAG 2.1 AA contrast ratios (4.5:1, 3:1), 200 % zoom, 320 pixel reflow; 44 pixel targets are a house rule above AA | A4.4, A4.8, A4.9 | w3.org, digg.se | Medium |
| 16 | Facts are not protected as such; copyright in logos; how copyright and trademark law apply to a proposal shown only to the business itself; whether a preview could mislead the business's customers | B5 | prv.se; a lawyer (Q-33) | High |
| 17 | The photographer's right to be named; what GDPR adds for pictures of recognisable people | A7.2, A7.4 | prv.se, imy.se | Medium |
| 18 | Misleading marketing under *marknadsföringslagen* 10 §: AI pictures of a real business, fake reviews, false "from" prices, unprovable superlatives, comparative advertising | A6.1, A8.4, A10.3, A11.4, B6 | konsumentverket.se | High |
| 19 | EU rules on labelling AI-generated content; copyright status of AI pictures | A6.2 | The EU's official legal texts; prv.se | Medium |
| 20 | A business showing reviews must say how it checks them; self-published rating markup is restricted; rewards for reviews | A8.3 to A8.5, B6.7 | Google's own terms and documentation; konsumentverket.se | Medium |
| 21 | Allergen information duties for restaurants, including on a website | A9.3 | livsmedelsverket.se | High |
| 22 | Consumer prices must be clear and include moms; a 30-day rule applies to price reductions; how prices after ROT and RUT may be presented | A9.4, A10.1, A10.4, A10.5 | konsumentverket.se, skatteverket.se | Medium |
| 23 | Alcohol marketing requires particular moderation; trade-specific rules for clinics and care | A9.6, A11.2 | konsumentverket.se | Medium |
| 24 | Licence terms of each stock library, font, icon set and map source | A5.3 to A5.7, A7.6 | Each vendor's own licence page | Medium |
