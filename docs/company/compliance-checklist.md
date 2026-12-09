# Compliance checklist

_Status: Draft v1, 9 December 2026. Items marked (unverified) are on the verification backlog._

## Purpose

Two checklists. Part A is run on every customer site before it goes live. Part B covers WSM's own
operations: the lead list, outreach, WSM's website, unsolicited designs and marketing claims. Each
item says what to do, why, and where to check the rule behind it. This is preparation material, not
legal or tax advice.

## How to use this checklist

- **Part A** is the Tech lead's job (D-32), once per site, before launch. Copy the item numbers and
  the status column into the site's own folder and fill them in. The launch steps are in the
  [delivery procedure](../operations/delivery-sop.md), and how the kits build these rules in is in
  the [architecture](../tech/architecture.md). A site does not go live with an open item unless
  both founders agree and the reason is written down.
- **Part B** is done once by both founders, before full-pace outreach starts on Monday 11 January
  2027, and reviewed every quarter. The items that touch the pilot batch (by 23 December 2026) are
  marked "Pilot".
- **Status** is "To do", "Done" or "Not applicable". Everything starts as "To do".
- **Legal facts are marked (unverified)** and name the authority to check with. Research status on
  9 December 2026: R01, R02, R08 and R09 are finished. R10 (company, tax, compliance), R11 (outreach
  rules) and R12 (the demo-first model) lie in the research folder as drafts written the same day.
  They are sourced from search extracts, have not been fact-checked, and the
  [research index](../research/README.md) still lists them as not done. Where a draft supports a
  statement the pointer reads "R10 draft, section 9"; the statement stays (unverified) until the
  fact-check has run.
- Choices that [`../decisions.md`](../decisions.md) does not make are marked **Proposed (new)** with
  an ID, CC-1 to CC-12, and listed below.
- Text shown to a customer or to a site visitor is in Swedish, followed by an English gloss in
  italics.

## Proposals in this checklist

| ID | Proposed (new) | Why |
|---|---|---|
| CC-1 | Customer sites set **no non-essential cookies** and carry no analytics or advertising pixels by default. A customer who wants them gets a proper consent banner as paid change work. | No banner is needed, the site is faster, and there is nothing to get wrong. |
| CC-2 | Maps, booking widgets, social feeds and video are built as **links or click-to-load**, never loaded with the page. | Embedded services place cookies and send visitor data to third parties. |
| CC-3 | Contact-form messages are **forwarded to the customer's mailbox and not stored** (the design in the [architecture](../tech/architecture.md), its T-9). Logs hold time, site and outcome, never the content. Added here: logs at WSM and at the email service are deleted within 30 days where that can be set. | WSM handles as little personal data as possible for its customers. |
| CC-4 | Every site has a **licence log**: one line per image, font and icon set with source, licence, date and whether it is AI-generated. The starter kits already carry one (architecture, section 6); the site's own log adds what is specific to the customer. | A photographer's claim is one of the realistic ways WSM gets a bill (see [company set-up](company-setup-sweden.md)). |
| CC-5 | **AI images** are allowed only as decoration. They never show staff, premises, food, products, results or customers of a real business. No image marked "Exempelbild" is left at launch. | A made-up picture of a real business misleads its customers. |
| CC-6 | The **WCAG 2.1 AA baseline** in A4 is applied to every site, whether or not a law requires it. | It is a quality point WSM can show, and most of it is built once into the starter kits (D-39). |
| CC-7 | Before launch the customer **confirms the facts in writing**: company details, prices, menu, allergens, opening hours. | Puts the responsibility where the knowledge is ([customer terms outline](customer-terms-outline.md), clause 10). |
| CC-8 | **Reviews** are shown as a link to the customer's Google profile. Review texts are not copied, and no review markup is added to the page. | Review texts belong to their authors, and review rules are strict. |
| CC-9 | WSM writes a one-page **legitimate-interest assessment** for the lead list, and states the source of a lead's details in the first written message. | The two documents an authority or an annoyed owner would ask for. |
| CC-10 | WSM keeps a one-page **record of what personal data it handles**, and a one-page routine for a data incident. | Two people can keep this up; it answers most questions before they are asked. |
| CC-11 | Until WSM is registered, its website shows the founders' names, a phone number, an email address and a postal address, and says that the company is being registered. No organisation number and no F-skatt claim before they exist. | Owners are told to look a seller up. An honest "not yet" is better than a gap. |
| CC-12 | Photos of people on a customer site need the customer's written confirmation that each person has agreed. Photos of children are not used. | Images of people are personal data as well as copyright. |

## Part A — every customer site before launch

### A1. Company information on the site

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A1.1 | Show in the footer or on the contact page: the registered business name, postal address, email address, phone number, organisation number and moms registration number. | A visitor must be able to see who is behind the site and look the business up. It is also the first thing a suspicious buyer checks. | E-handelslagen (2002:562) 8 § is understood to require name, address, email address, organisation number and moms number from anyone who provides a service online (unverified; R10 draft, section 9). Check: riksdagen.se, konsumentverket.se. | To do |
| A1.2 | If the trade needs a permit or authorisation, name it and the supervising authority. Ask in the intake. | Same rule; also a trust signal for trades and clinics. | The same section is understood to require the supervising authority for activities that need a permit (unverified; R10 draft, section 9). Check: konsumentverket.se. | To do |
| A1.3 | For an aktiebolag, also show the registered company name exactly, the town of its registered office and the organisation number. | A separate rule for limited companies. | Aktiebolagslagen is understood to require this on websites, letters and invoices (unverified). Whether a similar rule applies to a handelsbolag or a sole trader: to be researched. Check: bolagsverket.se. | To do |
| A1.4 | For a sole trader, tell the owner before publishing that the organisation number and the moms number reveal their personal identity number, and publish only what the rule requires. | The owner should not be surprised by their own website. | A sole trader's organisation number is understood to be the personal identity number (unverified). Check: skatteverket.se, verksamt.se. | To do |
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
| A2.1 | The site sets no cookies and uses no local storage, apart from what is strictly needed for a function the visitor asked for. | No consent is needed for nothing. | Lagen (2022:482) om elektronisk kommunikation, 9 kap. 28 §, is understood to require consent before anything is stored on or read from a visitor's device, unless it is strictly necessary (unverified; R10 draft, section 9). Check: pts.se, imy.se. | To do |
| A2.2 | No analytics, advertising pixels or tag managers. If the customer wants visitor numbers, use statistics that work without cookies and without a script in the browser. | Same rule; and most small businesses never open an analytics report. | Whether a given statistics tool needs consent: to be researched per tool. Check: pts.se, imy.se, the vendor's own documentation. | To do |
| A2.3 | Fonts, scripts, styles and icons are served from the site itself. Nothing is fetched from a third party when the page loads. | A third-party request gives that party the visitor's IP address. | Whether loading a font from a third party needs consent or a legal basis in Sweden: to be researched. Check: imy.se. | To do |
| A2.4 | **Map:** the address as text, with a static map picture or without, and a link "Hitta hit". An interactive map loads only after a click, with the notice below. | A map embed is understood to place cookies. | Same rule as A2.1 (unverified). The map provider's terms for embeds and static images: to be researched. Check: the provider's own terms. | To do |
| A2.5 | **Booking:** a button that opens the customer's booking page (D-37). An embedded widget only as click-to-load. | Same; and a link never breaks when the platform changes its widget. | Same rule as A2.1 (unverified). | To do |
| A2.6 | **Instagram and Facebook:** a link to the profile, or photos the customer supplies. No automatic feed. A single post may load after a click. | Feed embeds track visitors and often break. | Same rule as A2.1 (unverified). | To do |
| A2.7 | **Video:** a still image with a play button; the player loads after the click. Short clips can be hosted with the site. | Video players are understood to store data on the device even in their "privacy" modes. | Same rule as A2.1 (unverified). Check: pts.se; the video platform's documentation. | To do |
| A2.8 | If a customer insists on analytics or a pixel: a consent banner where "Neka" (_Reject_) is as easy as "Godkänn" (_Accept_), nothing loads before a yes, and the choice can be changed later. Done as paid change work. | Half a banner is worse than none. | Refusing is understood to have to be as easy as accepting, and withdrawing as easy as giving consent (unverified; R10 draft, section 9). Check: pts.se, imy.se. | To do |
| A2.9 | Test in a private browser window with the developer tools open: no cookies, nothing in local storage, no requests to other domains before a click. Note the date in the site folder. | The only proof is a test. | — | To do |
| A2.10 | The privacy page says that the site uses no cookies for statistics or advertising, and names the services that load on click. | Visitors and authorities look for this text. | An information duty about cookies is understood to follow from the same section (unverified). Check: pts.se. | To do |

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
([customer terms outline](customer-terms-outline.md), clause 13).

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A3.1 | Ask for as little as possible: name, phone or email, message. No personal identity number, no health questions. | Less data, less risk. | Data minimisation is a GDPR principle; health data is a special category with stricter rules (unverified). Check: imy.se. | To do |
| A3.2 | Put the short notice below under every form, with a link to the privacy page. | The visitor must know who gets the message and why, at the moment of sending. | GDPR article 13 is understood to require this information when data is collected (unverified). Check: imy.se. | To do |
| A3.3 | Publish a privacy page from the standard text below, with the customer as the responsible party and the customer's own contact details. The customer approves it. | It is the customer's legal text, not WSM's. | Same article (unverified). Which legal basis fits an enquiry form: to be confirmed. Check: imy.se. | To do |
| A3.4 | Messages are forwarded to the customer's mailbox and not stored. Logs hold time, site and outcome, never the content, and are deleted within 30 days where that can be set (CC-3). Send a real test message before launch. | WSM should hold as little of its customers' data as it can. | — | To do |
| A3.5 | Spam protection without tracking: a hidden field and a rate limit first. A third-party captcha only after checking what it stores on the device. | Captchas can bring back the cookie problem. | To be researched per tool. Check: the vendor's documentation; pts.se. | To do |
| A3.6 | The data processing agreement between WSM and the customer is accepted before the form goes live, and lists WSM's subcontractors. | WSM handles the form data on the customer's behalf. | GDPR article 28 is understood to require a written agreement (unverified; R10 draft, section 9). Data leaving the EU needs its own check (unverified). Check: imy.se, edpb.europa.eu. | To do |
| A3.7 | Tell the customer in the handover message to delete enquiries when they are dealt with. The privacy page states a period. | Data must not be kept longer than needed. | Storage limitation is a GDPR principle (unverified). Check: imy.se. | To do |
| A3.8 | Clinics, beauty and care: add the sentence about not writing sensitive details, and never label a field in a way that invites them. | People write about their health in free-text fields. | See A3.1 (unverified). | To do |
| A3.9 | The form sends over HTTPS, puts nothing in the page address, and shows a clear confirmation. | Basic security and usability. | — | To do |
| A3.10 | A newsletter sign-up is not part of the standard site. If a customer wants one, it is new work with its own consent wording. | Email marketing has its own consent rules. | Marknadsföringslagen (2008:486) 19 § (unverified). Check: konsumentverket.se. | To do |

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

A practical version of WCAG 2.1 level AA, applied to every site (CC-6). The ratios and limits below
are quoted from memory (unverified); check them against the WCAG 2.1 text published by W3C (w3.org)
and the Swedish guidance at digg.se. Most items are solved once in the starter kits (D-39) and then
only checked.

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
| A4.13 | Know which accessibility law could apply to the customer, and never use it as a sales argument. | Telling a small firm that the law forces it to buy a new site is false for almost all of WSM's customers, and it is the kind of pressure the trust kit (D-24) exists to avoid. | Lagen (2023:254) om vissa produkters och tjänsters tillgänglighet is understood to apply from 28 June 2025 to e-commerce and certain other consumer services, with an exemption for services from micro-enterprises: fewer than 10 employees and at most EUR 2 million in turnover or balance sheet total (unverified; R10 draft, section 9). The law for public-sector websites is a different one and is understood not to cover private small businesses (unverified). Check: pts.se, digg.se, riksdagen.se. | To do |
| A4.14 | If a customer has 10 or more employees, sells online to consumers, or works for the public sector, stop and check before launch. | These are the cases where a duty may exist. | Same sources (unverified). | To do |

### A5. Images, fonts and icons: licences

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A5.1 | Every image comes from one of four sources: the customer (A7), WSM's own camera, licensed stock, or AI under the rule in A6. Each is entered in the licence log (CC-4). | An unlicensed picture on a site WSM built is WSM's problem as well as the customer's. | Photos are protected by copyright or a neighbouring right, and the site that shows the picture is the one that pays (unverified; R12 draft, section 2.2, citing the court case PMÖD 2019:27). Check: riksdagen.se, upphovsrättslagen (1960:729); prv.se. | To do |
| A5.2 | Never use pictures from an image search, from someone's Instagram or Facebook, from a competitor's site or from a supplier's catalogue without written permission. | These are the usual sources of claims. | Same (unverified). | To do |
| A5.3 | Stock images: the licence must allow commercial use and must let the customer keep using the image after a handover. Note the restrictions, for example on recognisable people and brands. | Licences differ, and "free" libraries have conditions too. | Each library's licence terms (unverified until read). Check: the vendor's own licence page. | To do |
| A5.4 | Fonts: the licence allows use on websites and hosting with the site. Keep the licence file next to the font. | Many fonts are licensed for print or desktop only. | Each font's licence (unverified until read). Check: the licence text supplied with the font. | To do |
| A5.5 | Icon sets and code libraries: open licences only; give credit where the licence asks for it. | Same. | Each licence (unverified until read). | To do |
| A5.6 | Logos of other companies — booking platforms, payment methods, social networks, trade bodies — only as their brand rules allow, and only if the customer really uses or belongs to them. | A logo is a trademark, and a membership badge is a claim. | Varumärkeslagen (2010:1877) (unverified; R12 draft, section 2.2). Check: prv.se; each company's brand guidelines. | To do |
| A5.7 | A map picture carries the credit its source requires. | Map data has licence conditions. | Each map provider's terms (unverified until read). | To do |

### A6. AI-generated images

| Acceptable | Never |
|---|---|
| Abstract backgrounds, textures, patterns | Staff, owners or customers who do not exist |
| Decorative illustrations and drawn icons | The premises, inside or outside, of a real business |
| A generic mood picture that does not claim to show this business, and that the customer has approved knowing it is AI-made | Food or drink for a real restaurant or café: the dish shown must be the dish served |
| Retouching a real photo: crop, light, removing clutter | Products the business sells; "before and after" results of a treatment or a job |
| Placeholder pictures in a demo, marked "Exempelbild" | Review portraits, certificates, awards, press logos |
| | Changing what a real photo shows: adding dishes, guests, rooms or equipment |

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A6.1 | Apply the table above to every picture (CC-5). | A made-up picture of a real business misleads its customers. | Misleading marketing is understood to be prohibited by marknadsföringslagen (2008:486) 10 § (unverified). Check: konsumentverket.se. | To do |
| A6.2 | Mark AI-generated pictures in the licence log, with the tool used. | Rules on labelling may change; the log makes it possible to find them. | EU rules on marking AI-generated content: to be researched. Whether an AI picture has copyright protection is uncertain (unverified). Check: prv.se; the EU's official legal texts. | To do |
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
| A7.2 | Ask who took each set of pictures. A hired photographer: does the agreement cover the website, and must the photographer be named? | The business often does not own the pictures it has paid for. | The photographer is understood to hold the rights unless they were transferred, and to have a right to be named (unverified). Check: riksdagen.se, upphovsrättslagen; prv.se. | To do |
| A7.3 | Pictures taken from the customer's own Instagram or Google profile are used only after the customer confirms that the business took them. | Profiles mix the owner's pictures with other people's (R12 draft, section 2.2). | Same as A5.1 (unverified). | To do |
| A7.4 | People who can be recognised — staff, clients in a salon chair, restaurant guests — appear only if the customer confirms that each of them has agreed. No pictures of children (CC-12). | A picture of a person is personal data. | Publishing a recognisable person's picture is understood to need a legal basis under GDPR, in practice their agreement (unverified). Check: imy.se. | To do |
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
| A8.2 | Reviews: a link "Läs våra omdömen på Google". No review texts copied into the site (CC-8). | The texts belong to the people who wrote them. | Review texts are understood to belong to their authors, and Google's terms to forbid reuse without the owner's permission (unverified; R12 draft, section 2.2). Check: Google's own terms and review policy. | To do |
| A8.3 | If the customer wants a quote from a client on the site: a real person, their own words, their written permission, and the name shown as they wish. | A testimonial is a marketing claim. | Marketing rules on reviews and testimonials: to be researched. Check: konsumentverket.se. | To do |
| A8.4 | Never write, edit, select misleadingly or invent a review. Never show a star rating WSM has calculated. | Fake or edited reviews are a classic form of misleading marketing. | Understood to be prohibited as misleading marketing; a business that shows reviews may also have to say how it checks that they are genuine (unverified). Check: konsumentverket.se. | To do |
| A8.5 | No review or rating markup in the page's structured data. | Search engines restrict ratings a business publishes about itself. | Google's rules for review markup (unverified). Check: Google's own developer documentation. | To do |
| A8.6 | A review widget from a third party is an embed and follows A2. | Cookies and tracking. | See A2.1 (unverified). | To do |

_"Läs våra omdömen på Google" — Read our reviews on Google._

### A9. Restaurant and café menus

The customer is responsible for allergens and prices
([customer terms outline](customer-terms-outline.md), clause 10). WSM's job is to publish exactly
what the customer supplies, and to make it easy to keep current.

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A9.1 | The menu is text on the page. A PDF may be offered as well, never instead. | Readable on a phone, by a screen reader and by a search engine (A4.5). | — | To do |
| A9.2 | The customer approves every dish, description and price in writing before launch and at every change (CC-7). | A wrong price or ingredient on the site is the customer's promise to a guest. | — | To do |
| A9.3 | Allergens: publish only what the customer supplies, word for word. Never guess, never let an AI tool fill them in. The line "Fråga oss" below is used only if the customer confirms that this is how they inform guests. | A mistake here can hurt someone. | What a restaurant must say about allergens, and whether information on request is enough, is set by EU and Swedish food information rules (unverified). Check: livsmedelsverket.se. | To do |
| A9.4 | Prices are in kronor including moms. The menu shows the date it was last updated. | Guests are consumers. | Prices to consumers are understood to have to be clear and include moms, under prisinformationslagen (2004:347) (unverified). Check: konsumentverket.se. | To do |
| A9.5 | Ordering buttons open the customer's page on the ordering platform (D-37). If prices differ there, the customer decides whether to say so. | The platform's menu is the platform's. | — | To do |
| A9.6 | Alcohol is listed plainly, as part of the menu. No offers, no pushy wording, no pictures aimed at young people. | Alcohol marketing has its own strict rules. | Alkohollagen (2010:1622) is understood to require particular moderation in marketing (unverified). Check: konsumentverket.se. | To do |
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
| A10.1 | Prices aimed at private customers are in kronor, include moms, and say what is included. | The price a consumer sees should be the price they pay. | Prisinformationslagen (2004:347) (unverified). Check: konsumentverket.se. | To do |
| A10.2 | On a site aimed at other businesses, prices may exclude moms if each price says "exkl. moms". | Clear to both kinds of visitor. | Same (unverified). | To do |
| A10.3 | A "från"-price is a price someone can really get. | Otherwise it is bait. | Marknadsföringslagen 10 § (unverified). Check: konsumentverket.se. | To do |
| A10.4 | Trades and home services: a price "after ROT" or "after RUT" says so in the same place, and says that it applies to those entitled to the deduction. The percentage is easy to update. | The deduction depends on the buyer, and the rates change (R09, section 7). | How prices after ROT and RUT may be presented (unverified). Check: skatteverket.se, konsumentverket.se. | To do |
| A10.5 | A sale price or "ordinarie pris" is shown only if the customer can show the earlier price. | Price comparisons are regulated. | A rule on the lowest price in the previous 30 days is understood to apply to price reductions (unverified). Check: konsumentverket.se. | To do |
| A10.6 | Every price list shows the date it applies from, and the customer has approved it in writing (CC-7). | Old prices cause arguments at the till. | — | To do |
| A10.7 | "Gratis" is used only for something that is free with no conditions. | A favourite word of misleading marketing. | Marknadsföringslagen (unverified). Check: konsumentverket.se. | To do |

Line for a price after ROT:

> Priset gäller efter ROT-avdrag, för dig som har rätt till avdraget.

_The price applies after the ROT deduction, for those entitled to the deduction._

_"exkl. moms" — excluding moms; "från" — from; "ordinarie pris" — regular price; "gratis" — free._

### A11. Trade-specific rules

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| A11.1 | Ask in the intake: "Behöver er verksamhet tillstånd, och vilken myndighet har tillsyn över er?" | Feeds A1.2 and warns WSM of a regulated trade. | — | To do |
| A11.2 | Clinics, dental, beauty and care: claims about results, and before-and-after pictures, are published only if the customer confirms they are allowed in its trade. | Health and treatment marketing has extra rules. | To be researched per trade. Check: konsumentverket.se; the trade's own supervising authority. | To do |
| A11.3 | Certificates, authorisations and trade-body memberships are shown only if the customer confirms they are current. | A badge is a claim. | Marknadsföringslagen 10 § (unverified). | To do |
| A11.4 | No "bäst i Tyresö", "billigast" or "störst" unless the customer can prove it. | Superlatives must be provable. | Same (unverified). Check: konsumentverket.se. | To do |

_"Does your business need a permit, and which authority supervises you?" — "best in Tyresö",
"cheapest", "biggest"._

### A12. Launch hygiene

| # | What to do | Why | Status |
|---|---|---|---|
| A12.1 | HTTPS everywhere; no content loaded over plain HTTP. | Browsers warn otherwise, and forms must be encrypted. | To do |
| A12.2 | The draft banner, every "Exempelbild", every example price and the search-engine block from the preview are gone. The preview link is closed. | A live site must contain only real things. | To do |
| A12.3 | The customer's written approval of the design and of the facts is saved with the customer's records, outside the repository. | Proof for clause 10 of the terms; and nothing personal goes into git. | To do |
| A12.4 | The domain's registered holder is the customer, with the customer's own email as contact (D-11). | "The domain is always yours" must be true in the registry. | To do |
| A12.5 | The customer is the primary owner of the Google Business Profile; WSM is a manager. | Same principle. | To do |
| A12.6 | The licence log is complete and the cookie test (A2.9) and accessibility test (A4.12) are dated. | The file is the evidence. | To do |

### Out of scope: webshop pages

A webshop with cart and checkout is always a separate quote on a hosted shop platform (D-17). It
brings its own rules: distance-selling information, the consumer's right of withdrawal, delivery
and returns terms, payment, and possibly the accessibility law in A4.13. None of that is covered
here. A checklist for shops is written when the first shop is quoted, not before.

### Launch sign-off

| Site | Date | Part A complete, exceptions listed | Customer's written approval saved | Checked by |
|---|---|---|---|---|
| | | | | |

## Part B — WSM's own operations

### B1. The lead list and personal data (D-26)

The list holds names and phone numbers of sole traders, which are personal data. Company names and
switchboard numbers of an AB are not, but a named contact person is (unverified).

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| B1.1 | Write down where the list came from, when, with which tool and which fields it holds (Q-03). Pilot. | Nothing else on this list can be done without it. | — | To do |
| B1.2 | Write a one-page assessment: why WSM needs the data, why that outweighs the owner's interest, and what limits WSM sets itself (CC-9). | The legal basis has to exist on paper before the first call. | Direct marketing to businesses is understood to be possible on the basis of legitimate interest after a balancing test, GDPR article 6 (unverified; R11 draft, section 2.2). Check: imy.se. | To do |
| B1.3 | Record only what outreach needs: the fields in the [outbound playbook](../sales/outbound-playbook.md), section 7, including legal form. Notes are factual and about the business. | Less data, less risk; the row can be requested by the person it is about. | Data minimisation and the right of access (unverified). Check: imy.se. | To do |
| B1.4 | Say where the details came from: in the first written message ("Vi hittade era uppgifter på [källa]"), on the phone when asked, and in the privacy policy on WSM's site. Pilot. | An owner who asks "where did you get my number?" gets a straight answer. | GDPR article 14 is understood to require this information when data was not collected from the person (unverified; R11 draft, section 2.2). Check: imy.se. | To do |
| B1.5 | A "no" in any channel goes on the do-not-contact list the same day and blocks every channel. The list is checked before each first contact. Pilot. | The right to say no to marketing has no exceptions. | The right to object to direct marketing is understood to be unconditional, GDPR article 21 (unverified; R11 draft, section 2.2). Check: imy.se. | To do |
| B1.6 | The do-not-contact list holds the minimum needed to recognise the business again, and is kept without a time limit. | It cannot work if it is deleted. | Whether indefinite storage for this purpose is acceptable (unverified). Check: imy.se. | To do |
| B1.7 | Delete rows for leads that were never contacted or were lost more than 12 months ago (playbook P-13). | Data is not kept without a purpose. | Storage limitation (unverified). | To do |
| B1.8 | The list stays outside this repository and outside every other git repository. No exports, screenshots or copies in chat tools. Access for the two founders only, each with their own login and two-step verification; no share links. Pilot. | A repository keeps every version for ever. `.gitignore` already blocks the common file names as a safety net. | — | To do |
| B1.9 | Know where the spreadsheet is stored, and accept the provider's data processing terms. | The provider handles the data on WSM's behalf. | GDPR article 28; storage outside the EU needs its own check (unverified). Check: imy.se; the provider's own terms. | To do |
| B1.10 | A request from an owner to see or delete their data is answered within a month. Name the founder who answers such requests. | It is a right, and a fast answer ends most complaints. | The one-month limit (unverified). Check: imy.se. | To do |
| B1.11 | Keep the one-page record of what personal data WSM handles, and the incident routine: who decides, and that a serious incident may have to be reported quickly (CC-10). | Preparedness on two pages. | A record of processing and a 72-hour reporting limit to IMY are understood to follow from GDPR articles 30 and 33 (unverified). Check: imy.se. | To do |
| B1.12 | Check the terms of the source the list was scraped from. If they cannot be documented, rebuild the list from official open company data. | A list with unknown origin fails B1.1 and B1.4. | Free company data from Bolagsverket and SCB is described in R11 draft, section 3 (unverified). The terms of commercial directories and map services: to be researched. | To do |
| B1.13 | Demo pages contain a prospect's details. They follow the preview rules in the playbook: private link, hidden from search engines, removed 30 days after the last contact. | A forgotten demo is a published page about someone else's business. | — | To do |

Answer on the phone:

> Vi hittade [Företag] och numret på [källa]. Vill du att vi tar bort er från vår lista gör jag det
> direkt.

_We found [Company] and the number on [source]. If you want us to remove you from our list I will do
it straight away._

### B2. Marketing rules for email, SMS, messages and phone (D-25)

D-25 is the working rule until the law is checked. Everything in the fourth column is (unverified);
the draft outreach research (R11 draft, section 2) supports it but has not been fact-checked.

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| B2.1 | Record every lead's legal form before any email is sent. Unknown counts as sole trader. Pilot. | The legal form decides the channel. | — | To do |
| B2.2 | Cold email only to an AB or HB at a company address (D-25). Pilot. | Email to a natural person needs consent first. | Marknadsföringslagen (2008:486) 19 § is understood to require prior consent for marketing by email to natural persons, and a sole trader counts as one (unverified). Check: konsumentverket.se, riksdagen.se. | To do |
| B2.3 | Sole traders are approached by phone. An email, SMS or direct message goes to them only after they have said yes; the yes is logged with date and channel. Pilot. | Same rule, applied with caution to SMS and messages. | SMS is understood to be treated as email; direct messages are untested (unverified). Check: konsumentverket.se. | To do |
| B2.4 | Every marketing email says who sends it (name, company, postal address, organisation number once it exists), that it is marketing, and how to say no. A "nej tack" is acted on the same day. Pilot. | The sender must be identifiable and the opt-out must work. | 20 § is understood to require a valid address for opting out, also when writing to companies; marketing must be identifiable as such (unverified). Check: konsumentverket.se. | To do |
| B2.5 | On the phone: name, company, town and "det här är ett säljsamtal" in the first sentences. Stop when asked. Never call again after a no. Pilot. | It is the rule, and it is the opposite of the scam pattern (R09, section 6). | Calls by a person are understood to be allowed unless the person has clearly objected, 21 § (unverified). Check: konsumentverket.se. | To do |
| B2.6 | Find out whether the telephone block register for private individuals matters for a sole trader's mobile number. Until then, call only numbers the business itself publishes. | Many sole traders use a private mobile. | The register is understood to cover private individuals only; the position for a sole trader's number was not found (unverified; R11 draft, section 2.2). Check: konsumentverket.se. | To do |
| B2.7 | No bought email lists, no automated sending, no tracking pixels in cold emails (playbook P-6). | Each one adds legal risk and looks like spam. | Tracking in email may fall under the cookie rule in A2.1: to be researched. | To do |
| B2.8 | No agreement on the phone. A written offer, a written yes, an order confirmation (D-24). | WSM applies to businesses the protection that the law gives consumers. | The written-form rule for phone sales is understood to protect consumers only (unverified; R11 draft, section 2.2). A sole trader may have a 14-day right of withdrawal (unverified): see the [customer terms outline](customer-terms-outline.md), CT-2. Check: konsumentverket.se. | To do |
| B2.9 | Read the industry code for phone sales between businesses and decide whether WSM follows it openly. | It is what Parliament points to as the existing protection. | The code and its content (unverified; R11 draft, section 2.2). | To do |

_"nej tack" — no thanks; "det här är ett säljsamtal" — this is a sales call._

### B3. Recording calls

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| B3.1 | Do not record calls (playbook P-18). Pilot. | A written yes makes a recording pointless, and "this call is being recorded" is part of the scam pattern. | — | To do |
| B3.2 | If recording is ever introduced: tell the other person before it starts, say why and for how long it is kept, and store it outside git with the same care as the lead list. | A recording is personal data. | Recording a call you take part in is understood not to be a crime, but a business recording falls under GDPR (unverified; R11 draft, section 2.2). Check: imy.se. | To do |
| B3.3 | Do not record video meetings or use an AI note-taker in them without asking first. | Same. | Same (unverified). | To do |
| B3.4 | Call notes are written as if the owner will read them. | They may ask to. | See B1.3 (unverified). | To do |

### B4. WSM's own website (D-19, D-38)

| # | What to do | Why | Legal fact and where to check | Status |
|---|---|---|---|---|
| B4.1 | Company information as in A1: registered name, address, email, phone, organisation number, moms number. The same block in every email signature. | WSM must pass the check it builds for others. | See A1.1 (unverified). | To do |
| B4.2 | Until WSM is registered: the founders' full names, phone, email and postal address, and the text below. No organisation number, no "Godkänd för F-skatt" (CC-11). Pilot. | Honest about being new. | Whether the information duty in A1.1 can be met before registration: to be researched. Check: konsumentverket.se. | To do |
| B4.3 | A privacy policy for WSM itself, covering three groups: businesses WSM contacts (source of data, purpose, how to say no), customers (contact and invoice details), and visitors to the site. Pilot. | WSM is the responsible party for all three. | GDPR articles 13 and 14 (unverified). Check: imy.se. | To do |
| B4.4 | Prices published, each marked "exkl. moms", with the price including moms beside it (D-19). | Hidden prices are what phone sellers do (R08). | — | To do |
| B4.5 | The six terms in plain language, word for word as in the [customer terms outline](customer-terms-outline.md), and the full terms once they are reviewed (D-19). | The terms are part of the trust kit (D-24). | — | To do |
| B4.6 | No cookies, no analytics, no third-party requests; the A2 test is run on WSM's own site. | Same standard as for customers. | See A2.1 (unverified). | To do |
| B4.7 | The accessibility baseline in A4 is met. | WSM's own site is the first example a prospect sees. | — | To do |
| B4.8 | The Swedish and English versions say the same thing (D-38). The page states that the Swedish text applies if they differ. | Two versions drift apart. | Which language version governs: a question for the lawyer. | To do |
| B4.9 | Examples: a concept design is labelled as a concept, for a business that does not exist. A customer's site is shown only with written permission (D-18). No prospect's design is ever shown. | See B6. | See B6.2 (unverified). | To do |
| B4.10 | Preview pages for prospects: unguessable address, hidden from search engines, draft banner, forms switched off, removed after 30 days (playbook P-4). | A preview must never be mistaken for the business's real site. | Whether a preview could count as misleading towards the business's customers was not checked (unverified; R12 draft, section 2.2). | To do |

Text for WSM's site before registration:

> WSM drivs av [Förnamn Efternamn] och [Förnamn Efternamn] i Tyresö. Företaget är under registrering
> hos Bolagsverket. Organisationsnumret publiceras här så snart vi har fått det.

_WSM is run by [First name Surname] and [First name Surname] in Tyresö. The company is being
registered with Bolagsverket. The organisation number will be published here as soon as we have it._

Label on a concept design:

> Konceptdesign – ett exempel på hur en sida kan se ut. Företaget finns inte på riktigt.

_Concept design – an example of how a site can look. The business does not really exist._

### B5. Using a business's name, logo and photos in an unsolicited design

The safe defaults below are the same as in the [outbound playbook](../sales/outbound-playbook.md),
section 3. The legal column is (unverified); it rests on general knowledge and on the draft
demo-first research (R12 draft, section 2.2). Check: riksdagen.se for upphovsrättslagen (1960:729)
and varumärkeslagen (2010:1877); prv.se; imy.se for pictures and names of people.

| # | Material | Safe default | Legal fact (unverified) | Status |
|---|---|---|---|---|
| B5.1 | Business name | Use it, as plain text in a neutral typeface. | A name is a fact; it may also be a protected company name or trademark, which matters if the design is published, not when it is shown privately to the business itself. | To do |
| B5.2 | Address, phone, opening hours, list of services | Use them, and tell the owner they need checking. | Facts are understood not to be protected as such. A sole trader's name and mobile number are personal data (B1). | To do |
| B5.3 | Prices and menu items | As examples only, marked "exempel". | Publishing wrong prices for a real business could mislead its customers. | To do |
| B5.4 | Logo | Do not use the file. Write the name in type, or show a box "Er logotyp här". Ask for the logo after a yes. | Only the holder is understood to have the right to use a trademark in business, varumärkeslagen 1 kap. 10 §; a logo may also be protected by copyright (not researched). | To do |
| B5.5 | Photos from their website, Instagram, Facebook or Google profile | Do not use. Use WSM's own kit pictures marked "Exempelbild". | Not allowed without the rights holder's consent; the holder is often a photographer or a customer, not the business. A Swedish court case on a reused Instagram photo is cited in R12 draft (PMÖD 2019:27). | To do |
| B5.6 | Photos or names of staff and customers | Do not use. | Personal data as well as copyright. | To do |
| B5.7 | Review texts | Do not copy. A placeholder: "Här visas era omdömen från Google". | Written by third parties; the platform's terms are understood to forbid reuse. | To do |
| B5.8 | Text from their current site | Do not copy. Write new text. | Text is protected by copyright. | To do |
| B5.9 | Colours and general style | As inspiration, not a copy of their graphic identity. | — | To do |
| B5.10 | A screenshot of their own site or listing, sent only to them | With care; describing it in words is always safe. | Low risk in a private message (unverified). | To do |

Rules for every unsolicited design, whatever it contains:

| # | What to do | Why | Status |
|---|---|---|---|
| B5.11 | Label it: "Designförslag från WSM – utkast, inte publicerat" on an image, "Utkast – förslag från WSM till [Företag]" on a live preview. | Nobody should take it for the business's own site. | To do |
| B5.12 | Show it only to the business. Never in WSM's portfolio, never on social media, never to another prospect. | Publishing is where the legal risks start. | To do |
| B5.13 | Never register a prospect's business name as a domain. | It is the classic domain-seller trick, and the name is theirs. | To do |
| B5.14 | Remove the design and the prospect's details when they say no, or 30 days after the last contact. | See B1.13. | To do |
| B5.15 | The proposal gives the business no right to use the design, and WSM no right to their material. Say so in the message that carries it. | Keeps both sides clean if there is no deal. | To do |

_"Design proposal from WSM – draft, not published" — "Draft – proposal from WSM to [Company]" —
"Your logo here" — "Your reviews from Google are shown here" — "Example picture"._

### B6. Honest marketing claims

These apply to WSM's website, calls, emails, offers and social media. The rule behind all of them is
understood to be the ban on misleading marketing in marknadsföringslagen (2008:486) 10 §
(unverified). Check: konsumentverket.se.

| # | What to do | Why | Status |
|---|---|---|---|
| B6.1 | **No ranking promises.** WSM says "grunderna för att synas lokalt på Google" and never "först på Google" or any position, visitor number or sales figure. | Nobody can promise a ranking, and SEO sold by phone is on the warning lists (R08). | To do |
| B6.2 | **Concept designs are labelled as concepts.** A design for a business that is not a customer is never shown as customer work. | An invented portfolio is a false claim about experience. | To do |
| B6.3 | **No invented testimonials, customers, logos or numbers.** "Våra kunder" is used when there are customers. Until then WSM says it is new. | Same; and Tyresö is small enough for it to be noticed. | To do |
| B6.4 | **Never say** "vi behöver referenskunder", "ni har blivit utvalda", "gratis hemsida", "erbjudandet gäller bara i dag", "vi samarbetar med Google" (D-18; scripts). | These are the phrases official warnings teach owners to recognise (R09, section 6). | To do |
| B6.5 | **Statistics only with a source.** A figure on the website or in a pitch comes from a research report and names where it is from. | An unsourced number is a claim WSM cannot defend. | To do |
| B6.6 | **Competitors.** Do not name them in marketing. If an owner brings one up, say only what can be shown on the competitor's own published price list. | Comparative advertising is understood to have its own conditions (unverified; konsumentverket.se). | To do |
| B6.7 | **Reviews of WSM.** Ask founding customers for an honest review after launch. Never write or suggest the text, and never make anything depend on what it says. | Rewards for reviews may break Google's rules and marketing law (unverified; Google's review policy, konsumentverket.se). D-18 links the discount to a review; the open question is in the playbook. | To do |
| B6.8 | **How the sites are made.** If asked, say that the founders build the sites themselves with AI-assisted coding (D-34). Never claim "handkodad" or "helt unik" if a starter kit was used (D-39). | An owner who later learns otherwise will feel tricked. | To do |
| B6.9 | **The website, the offer and the terms say the same thing.** "Ingen bindningstid", the prices and the six points are identical everywhere. Change them in one sitting. | A difference between the page and the contract is misleading by itself. | To do |
| B6.10 | **Never sell on legal fear.** Not "lagen kräver en ny hemsida", not about accessibility, not about GDPR. | False for most customers (A4.13), and pressure is the scam pattern. | To do |
| B6.11 | **Promises WSM can keep.** Response times and delivery dates in marketing match the [customer terms outline](customer-terms-outline.md), CT-11. | A marketing promise can become part of the agreement. | To do |

_"the basics for being found locally on Google" — "first on Google" — "our customers" — "we need
reference customers", "you have been selected", "free website", "the offer is only valid today",
"we work with Google" — "hand-coded", "completely unique" — "no binding period" — "the law requires
a new website"._

### B7. Records and routines

| # | What to do | Why | Status |
|---|---|---|---|
| B7.1 | Offers, written yeses, order confirmations, design approvals and cancellations are saved per customer, outside git. | They are WSM's evidence, and they contain personal data. | To do |
| B7.2 | The data processing agreement and the list of WSM's subcontractors are kept current; customers are told before a subcontractor changes. | Promised in the agreement. | To do |
| B7.3 | This checklist is reviewed every quarter, and at once when the fact-check of R10, R11 and R12 has run. Items that turn out wrong are corrected here and on live sites. | Half of it rests on unverified facts today. | To do |
| B7.4 | A complaint from an authority, a photographer or an owner goes to both founders the same day and is answered in writing within 2 working days. | In a handelsbolag both partners are understood to be personally liable (unverified; D-29). | To do |

## Where to check what

| Topic | Authority or source |
|---|---|
| Personal data, GDPR, data processing agreements, call recording | Integritetsskyddsmyndigheten, imy.se; the European Data Protection Board, edpb.europa.eu |
| Cookies and similar storage | Post- och telestyrelsen, pts.se; imy.se where personal data is involved |
| Marketing law, email and phone rules, price information, reviews, company information on websites | Konsumentverket, konsumentverket.se |
| Statute texts | Sveriges riksdag, riksdagen.se |
| Accessibility law and guidance | pts.se; Myndigheten för digital förvaltning, digg.se; W3C, w3.org for WCAG itself |
| Copyright, trademarks, company names | Patent- och registreringsverket, prv.se |
| Company information for an AB, HB or sole trader | Bolagsverket, bolagsverket.se; verksamt.se |
| Moms, F-skatt, ROT and RUT, invoices | Skatteverket, skatteverket.se |
| Food information and allergens | Livsmedelsverket, livsmedelsverket.se |
| .se domains and holders | Internetstiftelsen, internetstiftelsen.se |
| Reviews, maps, business profiles, structured data | Google's own terms, policies and developer documentation |
| Image, font and icon licences | Each vendor's own licence page |

## Unverified facts in this checklist

Grouped for the verification backlog. "High" means the fact decides how every site is built or how
outreach is run.

| # | Statement (unverified) | Items | Check with | Priority |
|---|---|---|---|---|
| 1 | E-handelslagen 8 § requires name, address, email, organisation number, moms number and, where relevant, the supervising authority on a business website | A1.1, A1.2, B4.1 | konsumentverket.se, riksdagen.se | High |
| 2 | An aktiebolag must show its registered name, seat and organisation number on its website; the position for HB and sole traders is unknown | A1.3 | bolagsverket.se | Medium |
| 3 | A sole trader's organisation number is the personal identity number | A1.4 | skatteverket.se | Medium |
| 4 | LEK 9 kap. 28 § requires consent before storing or reading anything on a device unless strictly necessary; refusing must be as easy as accepting | A2.1, A2.8, A2.10 | pts.se, imy.se | High |
| 5 | Map, video and social embeds place cookies or similar when they load | A2.4 to A2.7 | pts.se; each platform's documentation | High |
| 6 | GDPR article 13 requires information at the point of collection; legitimate interest is a suitable basis for an enquiry form; storage must be limited | A3.2, A3.3, A3.7 | imy.se | High |
| 7 | GDPR article 28 requires a written processor agreement between the customer and WSM; data leaving the EU needs a transfer mechanism | A3.6, B1.9 | imy.se, edpb.europa.eu | High |
| 8 | Health data is a special category under GDPR | A3.1, A3.8 | imy.se | Medium |
| 9 | WCAG 2.1 AA contrast ratios (4.5:1, 3:1), 200 % zoom, 320 pixel reflow; 44 pixel targets are a house rule above AA | A4.4, A4.8, A4.9 | w3.org, digg.se | Medium |
| 10 | The accessibility law (2023:254) applies from 28 June 2025 to e-commerce and certain consumer services and exempts services from micro-enterprises | A4.13, A4.14 | pts.se, riksdagen.se | High |
| 11 | Photos are protected, the publisher pays for unlicensed use, and the photographer has a right to be named | A5.1, A7.2, B5.5 | riksdagen.se, prv.se | High |
| 12 | A logo is a trademark that only the holder may use in business | A5.6, B5.4 | prv.se, riksdagen.se | Medium |
| 13 | Misleading marketing is prohibited by marknadsföringslagen 10 §; this covers AI pictures of a real business, fake reviews, false "from" prices and unprovable superlatives | A6.1, A8.4, A10.3, A11.4, B6 | konsumentverket.se | High |
| 14 | EU rules on labelling AI-generated content; copyright status of AI pictures | A6.2 | The EU's official legal texts; prv.se | Medium |
| 15 | A recognisable person's picture needs a legal basis under GDPR, in practice their agreement | A7.4 | imy.se | Medium |
| 16 | Review texts belong to their authors; Google's terms forbid reuse; a business showing reviews must say how it checks them; self-published rating markup is restricted | A8.2, A8.4, A8.5 | Google's own terms and documentation; konsumentverket.se | Medium |
| 17 | Allergen information duties for restaurants, including on a website | A9.3 | livsmedelsverket.se | High |
| 18 | Consumer prices must be clear and include moms; a 30-day rule applies to price reductions | A9.4, A10.1, A10.5 | konsumentverket.se | Medium |
| 19 | Alcohol marketing requires particular moderation | A9.6 | konsumentverket.se | Medium |
| 20 | How prices after ROT and RUT may be presented | A10.4 | skatteverket.se, konsumentverket.se | Medium |
| 21 | Prospecting can rest on legitimate interest; article 14 information duty; unconditional right to object; one month to answer a request; record of processing; 72-hour incident reporting | B1.2 to B1.11 | imy.se | High |
| 22 | Marknadsföringslagen 19 § requires prior consent for email marketing to natural persons, including sole traders; 20 § requires an opt-out address; 21 § allows calls unless the person has objected | B2.2 to B2.5 | konsumentverket.se, riksdagen.se | High |
| 23 | SMS is treated as email; direct messages are untested; the telephone block register covers private individuals only | B2.3, B2.6 | konsumentverket.se | High |
| 24 | The written-form rule for phone sales protects consumers only; a sole trader may have a 14-day right of withdrawal | B2.8 | konsumentverket.se; a lawyer | High |
| 25 | Recording a call you take part in is not a crime, but a business recording falls under GDPR | B3.2 | imy.se | Low |
| 26 | Comparative advertising has its own conditions; rewards for reviews may break Google's rules and marketing law | B6.6, B6.7 | konsumentverket.se; Google's review policy | Medium |
