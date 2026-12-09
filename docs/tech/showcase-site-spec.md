# Showcase site specification: WSM's own website

_Status: Draft v2, 9 December 2026, updated after research run 1 (R10-R13). Items still marked (unverified) are on the verification backlog._

## Purpose

What WSM's own website must contain, say and do, page by page, and by which date. In an outbound
model the site is not a shop: it is the place an owner checks, minutes after a call, to see whether
WSM is real (D-19, D-24, D-38), and the page that every proposal's banner links to (D-41). It is
built as `apps/web` in the way described in the [architecture](architecture.md). This is preparation material, not legal or tax advice.

> **Start here — do these first, in this order**
>
> 1. Answer section 13: are both names and photographs public, which address, numbers and mailbox are shown, and what may be said about where details come from (Q-03)?
> 2. Build the one-page MVP in section 10 and have it live by 22 December 2026, before the 30 pilot calls.
> 3. Put the phone script's own sentences on the page: price, no binding period, calls never recorded, nothing decided on the phone, 14 days (sections 4.1 and 4.7; scripts S1 and S3).
> 4. Publish the page "Har du fått ett förslag från oss?" before the first picture is sent (section 4.2).
> 5. Show every price excl. and incl. moms, and the seven terms word for word as in the written offer (sections 4.3 and 4.9).
> 6. Show no organisation number and no "Godkänd för F-skatt" until they exist: about 30 December 2026, and mid-January to mid-February 2027.
> 7. Run the acceptance checklist in section 11 with three outsiders before the first call.

**How to read the labels**

- D-xx points to the [decision log](../decisions.md). Choices the decision log does not make are
  marked **Proposed (new)** with a W-number and collected in
  [section 12](#12-new-proposals-in-this-document). R13 Q9 points to a numbered question in the
  [checked legal and tax facts](../research/13-sweden-verified-facts.md).
- Swedish copy is the text for the site. The line in italics after it is an English gloss, not the
  English page.
- **What the site says must match the phone script word for word** (R12 section 4). Where a
  sentence is taken from the [Swedish scripts](../sales/scripts-sv.md), the script number is given
  (S1, S3, S11, S13). Change the script first, then the site, on the same day.
- Copy rules are those of the scripts: "ni" and "er" about the business, "du" to the person, never
  a capital "Ni"; short sentences; no "fantastisk", "unik" or "marknadens bästa".
- Placeholders: `[Förnamn Efternamn]`, `[telefonnummer]`, `[e-postadress]`, `[wsm-domän]`,
  `[Bolagsnamn]`, `[org.nr]`, `[datum]`, and `[källor]` for the sources the lead list is really
  built from. "WSM" stays the brand; the company will be registered under a longer name that
  contains it (D-50, Q-05, Q-28), and the domain is not registered yet.

---

## 1. What the site is for, and who visits it

The site has one job: **let a suspicious owner confirm, on a phone, in under a minute, that the
people who just called are real, local, and not selling a trap.** Everything else is secondary.

Why that is the job:

- Owners have been warned by the police, Företagarna, Svensk Handel, PTS and Internetstiftelsen
  about exactly this kind of call: a seller who "needs reference customers", a "free" site,
  pressure to decide at once (R09 section 6, R11 section 1).
- The fear has a legal core. Between businesses an oral yes binds, and a business buyer, sole
  traders included, has no right of withdrawal (R13 Q9). So the site says what WSM promises
  instead: nothing is decided on the phone, everything comes in writing, and a new customer has 14
  days to change their mind (D-24, D-40).
- The best-known phone sellers use 12–24 month contracts with automatic renewal, and Svensk
  Handel's warning list held 347 companies when checked (R08 section B).
- Only 18 % of owners without a site plan to get one, so few visitors will arrive by searching
  (R09 section 4). They arrive because WSM contacted them.
- A site that says something else than the caller did undoes the call. R12 section 4 cites a 2025
  Gartner survey in which 69 % of business buyers found that a seller's website and its
  salespeople said different things (not fact-checked).

| Visitor | Arrives from | State of mind | Must find at once |
|---|---|---|---|
| An owner who has just had a call or a voicemail from WSM | Types the address, or searches "WSM Tyresö" or the number that called | Suspicious and busy; on a phone | Two named people in Tyresö; the price; no binding period |
| An owner who has received a proposal, as a picture or a private link | The link in the proposal's banner or in the message | "Who made this, and why does it have my business's name on it?" | The page "Har du fått ett förslag från oss?": why, where the details came from, how to have it deleted |
| An owner in the control half of the first 100 approaches (D-44) | The address sent after the call; nothing else was sent | Curious; the site is all they have | Prices, terms and, once they exist, labelled examples |
| The person the owner asks "är det här seriöst?" — a partner, a relative, an accountant | A forwarded link | Careful; reads the small print | Company details, the seven terms, the FAQ |
| An owner who prefers English | The `/en/` link in an email | As the first row | The same, in English. Many owners in restaurants and hair are foreign-born (R09 section 6) |
| An existing customer | A bookmark | Wants something changed | Phone and email |
| Later: an owner searching for a web supplier | Google | Comparing | Examples, prices |

That the check happens on a phone within minutes of the call is our assumption. Ask every owner
who replies whether they looked at the site, and note it in the CRM.

---

## 2. The three questions it must answer in 10 seconds

On a phone, without scrolling more than once, a visitor must be able to answer all three.

| # | The owner's question | The answer on the page | Where |
|---|---|---|---|
| 1 | **Are these real people?** | Two full names, two real photographs, "Tyresö", a phone number that is answered. Company name and organisation number once registered | Headline and sub-line; the "Vilka är vi?" card; header and footer on every page |
| 2 | **What does it cost?** | "Ungefär en tusenlapp i månaden första året exklusive moms (ungefär 1 250 kr med moms)" with a link to the full price list | The "Vad kostar det?" card; `Priser` in the menu |
| 3 | **What am I tied to?** | "Det finns ingen bindningstid", "domänen står i ert namn" and the 14 days to change your mind | Sub-line; the "Vad binder ni er till?" card; `Villkor` |

The acceptance test in section 11 measures exactly this with three people who have never heard of
WSM.

---

## 3. Page list — Proposed (new) W-1

| Swedish page | Address | English mirror | Address | In the MVP |
|---|---|---|---|---|
| Hem | `/` | Home | `/en/` | Yes — the MVP is this one page, the two short pages marked below, and a short English page |
| Har du fått ett förslag från oss? | `/forslag/` | Have you received a proposal from us? | `/en/proposal/` | Yes, as its own page (D-41) |
| Exempel | `/exempel/` | Examples | `/en/examples/` | Section on the one page only if a concept is ready |
| Priser | `/priser/` | Prices | `/en/prices/` | Section on the one page |
| Så funkar det | `/sa-funkar-det/` | How it works | `/en/how-it-works/` | Section on the one page |
| Om oss | `/om-oss/` | About us | `/en/about/` | Section on the one page |
| Vanliga frågor | `/vanliga-fragor/` | FAQ | `/en/faq/` | Seven questions on the one page |
| Kontakt | `/kontakt/` | Contact | `/en/contact/` | Section on the one page |
| Villkor | `/villkor/` | Terms | `/en/terms/` | The seven terms as a section |
| Integritetspolicy | `/integritetspolicy/` | Privacy policy | `/en/privacy/` | Yes, as its own short page |

Rules for all pages:

- Addresses are lower case, without å, ä and ö, and end with a slash.
- The menu order is: Exempel, Priser, Så funkar det, Om oss, Vanliga frågor, Kontakt. Villkor,
  Integritetspolicy and "Har du fått ett förslag från oss?" are in the footer; the last one is also
  linked from the "Har vi ringt er?" block on Hem.
- The header shows "WSM", the menu, the phone number as a call link, and "English". On a phone the
  number stays visible.
- The footer on every page is the identity footer (section 9): company name, postal address in
  Tyresö, email address and phone, the organisation number and the VAT number once they exist (or
  the line used before registration, section 4.5), the three footer links, and the date the price
  list applies from.
- The English pages are a faithful translation: the same prices in kronor, the same terms, the
  same order. The plan names stay in Swedish with an explanation, for example "A. Start + månad
  (start fee plus monthly fee)".

---

## 4. Page by page: outline and key copy

### 4.1 Hem (`/`)

Page title: `WSM – hemsidor för företag i Tyresö`

| Part | Swedish copy | English gloss |
|---|---|---|
| Headline | Ni ser er nya hemsida innan ni bestämmer er. | _You see your new website before you decide anything._ |
| Sub-line | Vi är två personer i Tyresö som bygger hemsidor åt lokala företag. Fast pris, ingen bindningstid – och domänen står alltid i ert namn. | _We are two people in Tyresö who build websites for local businesses. Fixed price, no binding period – and the domain is always in your name._ |
| Button and link | **Boka ett samtal på 15 minuter** · Se priserna | _Book a 15-minute call · See the prices_ |
| Block for those we have contacted | **Har vi ringt er?** Då var det ett säljsamtal, och det sa vi direkt. Du behöver inte bestämma något i telefon. Allt vi kommer överens om får du skriftligt, och vi har ingen bindningstid. Vill du inte att vi hör av oss igen stryker vi er från listan direkt. Vi spelar aldrig in samtal. → Har du fått ett förslag från oss? | _Have we called you? Then it was a sales call, and we said so straight away. You don't need to decide anything on the phone. Everything we agree on you get in writing, and we have no binding period. If you don't want us to contact you again, we take you off the list right away. We never record calls. → Have you received a proposal from us?_ |
| Card 1 | **Vilka är vi?** [Förnamn Efternamn] och [Förnamn Efternamn]. Vi bor här i Tyresö och kommer gärna förbi. → Om oss | _Who are we? [Name] and [Name]. We live here in Tyresö and are happy to come by._ |
| Card 2 | **Vad kostar det?** Ungefär en tusenlapp i månaden första året exklusive moms (ungefär 1 250 kr med moms). Det finns tre sätt att betala, och alla priser står här, både med och utan moms. → Priser | _What does it cost? About a thousand kronor a month in the first year excluding moms (about 1,250 kr with moms). There are three ways to pay, and all prices are here, both with and without moms._ |
| Card 3 | **Vad binder ni er till?** Det finns ingen bindningstid. Ni säger upp med ett mejl, och tjänsten löper månaden ut. Ångrar ni er inom 14 dagar från ert skriftliga ja får ni tillbaka allt ni har betalat. Domänen står i ert namn, inte i vårt. → Villkor | _What are you tied to? There is no binding period. You cancel with an email, and the service runs to the end of the month. If you change your mind within 14 days of your written yes, you get back everything you have paid. The domain is in your name, not ours._ |
| How it works, in three steps | 1. **Vi gör ett förslag.** Vi visar hur er hemsida kan se ut. Ni har inte beställt något, och förslaget kostar ingenting. 2. **Ni svarar skriftligt och godkänner designen.** Ni får en skriftlig offert. Inget gäller förrän ni har svarat ja skriftligt, och fakturan kommer först när ni har godkänt den färdiga designen. 3. **Sidan läggs ut på er domän.** Sedan sköter vi den: ni mejlar, vi ändrar. | _1. We make a proposal. We show what your website could look like. You have not ordered anything, and the proposal costs nothing. 2. You answer in writing and approve the design. You get a written offer. Nothing counts until you have answered yes in writing, and the invoice comes only when you have approved the finished design. 3. The site goes live on your domain. Then we look after it: you email, we change._ |
| What is included, short | Design och bygge · Text på svenska, som vi skriver · Drift, SSL-certifikat och säkerhetskopior · Bokningsknapp, meny eller prislista · Ändringar: ni mejlar, vi fixar | _Design and build · Swedish text, written by us · Hosting, SSL certificate and backups · Booking button, menu or price list · Changes: you email, we fix_ |
| Examples teaser | **Så här kan det se ut.** Three cards, each labelled "Konceptdesign – påhittat företag" (section 6) | _This is what it can look like._ |
| Closing block | Vill ni se ett förslag för ert företag? Boka ett samtal på 15 minuter, så berättar vi hur det går till. Ni förbinder er inte till något. | _Would you like to see a proposal for your business? Book a 15-minute call and we'll explain how it works. It commits you to nothing._ |
| Closing button | **Boka ett samtal på 15 minuter** — and below it, as plain text: Ring [telefonnummer] · [e-postadress] | _Book a 15-minute call — call … · email …_ |

Notes:

- In the "Har vi ringt er?" block, sentences two to four are part three of S1 word for word, with
  "jag" changed to "vi". The block claims no finished proposal, because in the control half of the
  first 100 approaches (D-44) none has been made.
- Cards 2 and 3 use the price sentence from S1 and S6 and the promises from S3.
- The site never uses the word "gratis" (scripts rule). "Förslaget kostar ingenting" is said about
  the proposal only, never about the website.
- Not on this page: a slider, an animation that delays the text, a pop-up, a customer count.

### 4.2 Har du fått ett förslag från oss? (`/forslag/`)

The page every proposal's banner links to, and the address the emails call `[förslagssida]`
(D-41, R12 section 4). It answers a stranger who has found their own business's name on a design
they never ordered. Page title: `Har du fått ett förslag från oss? – WSM`

| Part | Swedish copy | English gloss |
|---|---|---|
| Headline | Har du fått ett förslag från oss? | _Have you received a proposal from us?_ |
| Intro | Då har du fått en bild eller en länk som visar hur en hemsida för ert företag skulle kunna se ut. Här står varför vi har gjort förslaget, var uppgifterna kommer ifrån och hur ni får det borttaget. | _Then you have received a picture or a link showing what a website for your business could look like. This page says why we made the proposal, where the details come from and how to have it removed._ |
| Why | **Varför har vi gjort det?** Vi är två personer i Tyresö som bygger hemsidor åt lokala företag. Vi letar efter företag här i närheten som saknar hemsida eller har en som är svår att använda i mobilen. Då gör vi ett förslag och hör av oss. Vi vill sälja en hemsida, och det säger vi direkt när vi ringer. | _Why did we make it? We are two people in Tyresö who build websites for local businesses. We look for businesses nearby that have no website or one that is hard to use on a phone. Then we make a proposal and get in touch. We want to sell a website, and we say so straight away when we call._ |
| What it is | **Vad är förslaget – och vad är det inte?** Förslaget är ett utkast som tillhör oss. Inget är publicerat, och det är inte er officiella webbplats. Vi har ställt in det så att sökmotorer inte ska visa det, och formulär och bokningsknappar fungerar inte. Bilderna är bara exempel. Vi har inte använt er logotyp, era bilder eller era omdömen. Ni har inte beställt något, och förslaget kostar ingenting. | _What is the proposal – and what is it not? The proposal is a draft that belongs to us. Nothing has been published, and it is not your official website. We have set it up so that search engines should not show it, and forms and booking buttons do not work. The pictures are only examples. We have not used your logo, your pictures or your reviews. You have not ordered anything, and the proposal costs nothing._ |
| Where the details came from | **Var kommer uppgifterna ifrån?** Företagets namn, adress, telefonnummer, öppettider och tjänster har vi hämtat från offentliga källor: [källor]. Var vi hittade just era uppgifter säger vi när vi ringer, och det står i meddelandet ni fick. Säg till om något inte stämmer. | _Where do the details come from? We took the business's name, address, phone number, opening hours and services from public sources: [sources]. Where we found your details in particular we say when we call, and it is in the message you received. Tell us if anything is wrong._ |
| How to have it deleted | **Hur får vi det borttaget?** Mejla [e-postadress] eller ring [telefonnummer]. Då tar vi bort förslaget samma dag och stryker er från vår lista, så hör vi inte av oss igen. Hör vi inget från er tar vi bort förslaget 21 dagar efter att vi skickade det. En bild som vi har mejlat eller sms:at kan vi inte ta tillbaka, men vår egen kopia tar vi bort. | _How do we have it removed? Email … or call …. We remove the proposal the same day and take you off our list, so we do not contact you again. If we hear nothing from you, we remove the proposal 21 days after we sent it. A picture we have emailed or texted cannot be taken back, but we delete our own copy._ |
| No right to use it | **Får vi använda förslaget?** Titta gärna, och visa det för vem ni vill. Men förslaget tillhör WSM och får inte användas utan överenskommelse med oss. Gillar ni det bygger vi färdigt sidan åt er. | _May we use the proposal? Do look at it, and show it to anyone you like. But the proposal belongs to WSM and may not be used without an agreement with us. If you like it, we finish the site for you._ |
| What happens now | **Vad händer nu?** Ingenting, om ni inte vill. Du behöver inte bestämma något i telefon. Allt vi kommer överens om får du skriftligt, och vi har ingen bindningstid. Vi hör av oss högst fyra gånger under två veckor. Får vi inget svar slutar vi. Har ni inte sagt nej kan vi höra av oss en gång till, tidigast efter ett halvår. | _What happens now? Nothing, unless you want it to. You don't need to decide anything on the phone. Everything we agree on you get in writing, and we have no binding period. We get in touch at most four times in two weeks. If we get no answer, we stop. If you have not said no, we may get in touch once more, after six months at the earliest._ |
| Open counting | **Ser ni om jag öppnar länken?** Ja. Vi räknar hur många gånger länken till ett förslag öppnas. Det gör vi utan kakor, och vi sparar ingenting på din mobil eller dator. Mer står i vår integritetspolicy. | _Can you see whether I open the link? Yes. We count how many times the link to a proposal is opened. We do it without cookies, and we store nothing on your phone or computer. There is more in our privacy policy._ |
| Closing | Vill ni veta mer? **Boka ett samtal på 15 minuter.** → Priser · Villkor · Om oss | _Want to know more? Book a 15-minute call. → Prices · Terms · About us_ |

Rules for this page — Proposed (new) W-14:

- **It is live before the first picture is sent**, so it is part of the MVP. It is indexable: an
  owner who searches for WSM and "förslag" should find it.
- **It shows who is behind it.** A marketing email may not send the reader to a page that hides
  who is responsible (R13 Q1), and the emails link here. The page carries the identity footer like
  every other page.
- **Every sentence must be true of every proposal.** The architecture enforces the claims about
  the banner, indexing, forms, logos, photos and reviews (architecture, section 4). If one of them
  cannot be kept, the sentence is removed the same day.
- **`[källor]` is the real list**, written when the lead list has been documented and tagged with
  the source of every row (Q-03, D-42). It names each kind of source in use, for example the
  business's own profile on Google, its own website, and the open company data from Bolagsverket
  and SCB. A source that is not used is not listed.
- **Why the photos and the logo are missing:** photographs may not be used without the rights
  holder's permission and a logo is a trademark; names, addresses and opening hours are facts
  (R13 Q15). The page does not need to explain the law, only to say what WSM does.
- **The 21 days and the four contacts** are D-41 and D-43. The date is also named in the last
  message (S10).
- **The open-counting paragraph** is published only if opens are counted (architecture, section
  4). Whether counting opens without cookies needs consent, and its GDPR side, were not answered
  by any authority source (unverified; R13 "Still unchecked").

### 4.3 Priser (`/priser/`)

Prices and plan names are exactly those of D-07 and
[offer and pricing](../business/offer-and-pricing.md), shown both excl. and incl. moms (D-49). The
price lines, the list of what is included, the extras and the payment line use the wording of the
written offer (S11), so that the site and the offer never differ.

| Part | Swedish copy | English gloss |
|---|---|---|
| Headline | Priser | _Prices_ |
| Sub-line | Samma hemsida, tre sätt att betala. Ingen bindningstid i något av dem. Varje pris står först exklusive moms och sedan, inom parentes, inklusive 25 % moms. | _The same website, three ways to pay. No binding period in any of them. Each price is given first excluding moms and then, in brackets, including 25 % moms._ |
| **A. Start + månad** | Det vi rekommenderar. Startavgift: 4 900 kr (6 125 kr). Per månad: 595 kr (743,75 kr). År 1: 12 040 kr (15 050 kr). År 2: 7 140 kr (8 925 kr). | _What we recommend. Start fee 4,900 kr (6,125 kr). Per month 595 kr (743.75 kr). Year 1: 12,040 kr (15,050 kr). Year 2: 7,140 kr (8,925 kr)._ |
| **B. Bara månad** | För er som inte vill betala något i början. Startavgift: 0 kr. Per månad: 995 kr (1 243,75 kr). År 1: 11 940 kr (14 925 kr). År 2: 11 940 kr (14 925 kr). Väljer ni B gör vi en kreditupplysning på företaget innan vi börjar. | _For those who don't want to pay anything at the start. No start fee. Per month 995 kr (1,243.75 kr). 11,940 kr (14,925 kr) a year. If you choose B we take a credit report on the business before we start._ |
| **C. Engångspris** | För er som hellre betalar en gång och äger sidan. 12 900 kr (16 125 kr). Drift och support ingår i 12 månader. Därefter kan ni välja ett serviceavtal för 295 kr/mån (368,75 kr/mån). År 1: 12 900 kr (16 125 kr). År 2: 3 540 kr (4 425 kr) med serviceavtal. | _For those who would rather pay once and own the site. 12,900 kr (16,125 kr) including 12 months of hosting and support, then an optional care plan at 295 kr (368.75 kr) a month. Year 1: 12,900 kr (16,125 kr). Year 2: 3,540 kr (4,425 kr) with the care plan._ |
| Included, heading | Det här ingår i alla tre | _This is included in all three_ |
| Included, list | En färdig hemsida: en lång sida eller upp till 5 sidor · Text på svenska – ni svarar på några korta frågor, vi skriver · Drift, SSL-certifikat och säkerhetskopior · Koppling till er .se-domän, som registreras i ert namn · Bokningsknapp, meny eller prislista, och öppettider · Kontaktformulär, ring-knapp och karta · Vi sätter upp eller ser över er företagsprofil på Google · Grunderna för att synas lokalt på Google. Vi lovar ingen viss placering – det kan ingen göra · Ändringar: ni mejlar eller sms:ar, vi gör ändringen. Upp till 60 minuter per månad ingår · Support på svenska och engelska | _A finished website: one long page or up to 5 pages · Swedish text … · Hosting, SSL certificate and backups · Connection of your .se domain, registered in your name · Booking button, menu or price list, opening hours · Contact form, call button and map · Set-up or review of your Google business profile · The basics for being found locally on Google; we promise no particular ranking, nobody can · Changes by email or text, up to 60 minutes a month · Support in Swedish and English_ |
| Extras, heading | Tillval – bara om ni vill | _Extras – only if you want them_ |
| Extras, list | Fotografering på plats: 1 900 kr (2 375 kr) · Engelsk version av sidan: 1 900 kr (2 375 kr) · Extra sida: 900 kr (1 125 kr) · Företagsmejl: 900 kr (1 125 kr) + kostnaden för brevlådan · Ändringar utöver de 60 minuterna: 750 kr (937,50 kr) per timme · Webbutik: egen offert | _On-site photo session · English version · Extra page · Business email, plus the mailbox cost · Changes beyond the 60 minutes, per hour · Webshop: separate quote_ |
| Payment | Vi fakturerar. Månadsavgiften faktureras i förskott, en månad i taget. Betalas en faktura för sent tar vi ut dröjsmålsränta enligt räntelagen och en påminnelseavgift på 60 kr. | _We invoice. The monthly fee is invoiced in advance, one month at a time. If an invoice is paid late we charge late interest under the Interest Act and a reminder fee of 60 kr._ |
| Yearly payment | Betalar ni ett år i förskott får ni två månader utan kostnad. Ni kan ändå säga upp; hela månader som inte har använts betalas tillbaka. | _Pay a year in advance and get two months free. You can still cancel; unused whole months are refunded._ |
| The seven terms | The block "Villkoren i klartext", word for word as in section 4.9 | |
| Date | Prislistan gäller från [datum]. | _The price list applies from [date]._ |
| Closing | Frågor om priserna? Boka ett samtal på 15 minuter, ring [telefonnummer] eller mejla [e-postadress]. | _Questions about the prices? Book a 15-minute call, call … or email …_ |

Notes:

- **Moms.** 25 % is the standard rate, and WSM registers for moms from the start because the
  exemption ends at 120,000 kr of turnover a year (R13 Q6, D-49). The figures in brackets are
  WSM's own arithmetic at 25 %. Most customers deduct the moms; customers whose own sales are
  moms-exempt pay the higher figure in practice (unverified).
- **The payment line** follows D-45 and the offer. Late interest under *räntelagen* is the
  reference rate plus eight percentage points: 10 % a year through 31 December 2026 (R13 Q10). A
  reminder fee must be agreed in advance, which is why it is printed; the 60 kr comes from
  secondary sources and the regulation was not read (unverified). The law also gives a fixed 450 kr
  late-payment compensation between businesses, without prior agreement (*lag (1981:739)* 4 a §,
  R13 Q10). The site says nothing about it until the founders have decided whether to charge it
  (Q-32).
- **The credit report for plan B** is D-45, Proposed. For a sole trader the report concerns the
  owner as a person; how the owner is told about it is (unverified).
- The yearly-payment line comes from the discount rules in offer and pricing, not from the decision
  log. Leave it out if the founders have not confirmed it.
- **The founding-customer offer (D-18) is not on the site** — Proposed (new) W-2. D-18 places it in
  meetings and written offers, and "the first five get half price" on a public page reads as the
  scarcity trick section 8 forbids.
- Do not write "inga dolda avgifter" (no hidden fees). Show the whole list and let it speak.
- Whether the yearly domain fee is inside the price is not settled (architecture, section 13). The
  page must say which before v1.
- The page prints cleanly on one sheet of A4. Owners print things and show them to someone.

### 4.4 Så funkar det (`/sa-funkar-det/`)

Headline: **Så funkar det** — sub-line: _"Från första förslaget till färdig hemsida – och vad som
händer sedan."_ (_From the first proposal to a finished website – and what happens after._)

Three steps, the same three as on Hem (R12 section 4: proposal, approval, live in days), and two
lines about what comes after.

| Step | Swedish copy | English gloss |
|---|---|---|
| 1 | **Vi gör ett förslag.** Vi tar fram ett förslag på hur er hemsida kan se ut och visar det för er. Ni har inte beställt något, och förslaget kostar ingenting. Gillar ni det ses vi en kvart, hos er eller på video. Gillar ni det inte räcker det att säga nej. | _We make a proposal for what your website could look like and show it to you. You have not ordered anything, and the proposal costs nothing. If you like it we meet for fifteen minutes, at your place or on video. If you don't, a no is enough._ |
| 2 | **Ni svarar skriftligt och godkänner designen.** Ni får en skriftlig offert: vad som ingår, vad det kostar och villkoren. Inget gäller förrän ni har svarat ja skriftligt. Sedan svarar ni på några korta frågor och skickar logotyp och bilder om ni har. Vi skriver texten och bygger klart. Ni ser den färdiga sidan på en privat länk, och fakturan kommer först när ni har godkänt den. | _You answer in writing and approve the design. You get a written offer: what is included, what it costs and the terms. Nothing counts until you have answered yes in writing. Then you answer a few short questions and send a logo and pictures if you have them. We write the text and finish the build. You see the finished site on a private link, and the invoice comes only when you have approved it._ |
| 3 | **Sidan läggs ut på er domän.** Domänen registreras i ert namn. Har ni redan mejl på domänen rör vi bara det som styr hemsidan. Er mejl och er domän ändrar vi inte, och vi testar mejlen före och efter. Vårt mål är fem arbetsdagar från ert ja till färdig sida, om vi får underlaget i tid. | _The site goes live on your domain. The domain is registered in your name. If you already have email on the domain, we only touch what controls the website. We don't change your email or your domain, and we test the email before and after. Our aim is five working days from your yes to a finished site, if we get the material in time._ |
| After | **Sedan sköter vi den.** Ni mejlar eller sms:ar när något ska ändras, så gör vi det. Upp till 60 minuter per månad ingår. | _Then we look after it. You email or text when something needs changing and we do it. Up to 60 minutes a month is included._ |
| After | **Ångrar ni er?** Som ny kund kan ni ångra er inom 14 dagar från ert skriftliga ja och få tillbaka allt ni har betalat. Det räcker med ett mejl. Därefter finns det ingen bindningstid: ni säger upp med ett mejl. | _Changed your mind? As a new customer you can change your mind within 14 days of your written yes and get back everything you have paid. An email is enough. After that there is no binding period: you cancel with an email._ |

Notes:

- The email sentences in step 3 are the launch rule (D-48) in the words of S13: WSM changes only
  the website records and leaves name servers, registrar and mail records alone unless the customer
  asks.
- The five-working-day sentence is a stated aim, not a guarantee — Proposed (new) W-7. It comes
  from the plan's milestone M3. **It is left out until WSM can invoice**: a site goes live only when
  the first invoice is paid (D-09), and no invoice can be sent before F-skatt and the moms number
  exist, mid-January to mid-February 2027 (R13 Q4, Q8). Remove it for good if the founders do not
  want a number in public.

### 4.5 Om oss (`/om-oss/`)

| Part | Swedish copy | English gloss |
|---|---|---|
| Headline | Vi som är WSM | _We who are WSM_ |
| Who | Vi heter [Förnamn Efternamn] och [Förnamn Efternamn]. Vi är två personer som precis har startat ett eget företag här i Tyresö. Vi bygger hemsidor åt lokala företag. En av oss är utvecklare. Vi gör allt själva: hör av oss, träffar er, bygger sidan och sköter den efteråt. | _We are [Name] and [Name]. We are two people who have just started a company of our own here in Tyresö. We build websites for local businesses. One of us is a developer. We do everything ourselves: get in touch, meet you, build the site and look after it afterwards._ |
| One card per founder | A real photograph, the full name, what the founder does, "Tyresö" and a direct phone number (R12 section 4) | |
| Why this way | Många företagare har blivit uppringda av säljare som lovar mycket och binder upp dem i flera år. Vi gör tvärtom. Ni ser förslaget först, priserna står här på sidan, och ni kan säga upp när ni vill. | _Many business owners have been called by sellers who promise a lot and tie them up for years. We do the opposite. You see the proposal first, the prices are here on the site, and you can cancel whenever you like._ |
| How we sell | **Så säljer vi.** Vi säger vilka vi är och att det är ett säljsamtal, direkt. · Du bestämmer ingenting i telefon, och vi spelar aldrig in samtal. · Du får allt på mejl – skissen, priserna och villkoren. · Vi hör av oss högst fyra gånger under två veckor. Säger ni nej stryker vi er från listan direkt. · Vi följer branschens etiska regler för telefonförsäljning mellan företag. | _How we sell. We say who we are and that it is a sales call, straight away. · You decide nothing on the phone, and we never record calls. · You get everything by email – the sketch, the prices and the terms. · We get in touch at most four times in two weeks. If you say no, we take you off the list at once. · We follow the industry's ethical rules for phone sales between businesses._ |
| We are new | Vi har inga kundexempel att visa än. Därför är exemplen på sidan konceptdesigner för påhittade företag, och det står vid varje exempel. | _We have no customer examples to show yet. So the examples on the site are concept designs for invented businesses, and each one says so._ |
| Company details | **Företagsuppgifter.** [Bolagsnamn] · Org.nr [org.nr] · Momsreg.nr [nummer] · Godkänd för F-skatt · [Gatuadress], [postnummer] Tyresö · [telefonnummer] · [e-postadress] | _Company details: name, organisation number, VAT number, approved for F-skatt, address, phone, email._ |
| Before registration | WSM drivs av [Förnamn Efternamn] och [Förnamn Efternamn] i Tyresö. Organisationsnummer har vi inte än – bolaget är helt nytt och registreras just nu hos Bolagsverket. Numret läggs upp här så fort det är klart, och ni får det skriftligt innan vi skickar någon faktura. Fram till dess får ni gärna träffa oss på plats. | _WSM is run by [name] and [name] in Tyresö. We don't have an organisation number yet – the company is brand new and is being registered with Bolagsverket right now. The number will be posted here as soon as that is done, and you will get it in writing before we send any invoice. Until then you are welcome to meet us in person._ |
| Closing | Vill ni hellre ses? Vi kommer förbi. Ring [telefonnummer]. | _Would you rather meet? We'll come by. Call …_ |

Rules:

- **What the law asks for.** A business website must show the firm's name, address and e-mail
  address and, where the firm has them, its organisation number and VAT number (*e-handelslagen*
  8 §, R13 Q11). Before WSM is registered the block names both founders, the postal address and the
  e-mail address. How 8 § applies to a company that is still being registered is not checked
  (unverified).
- **Nothing is shown before it is true.** The organisation number is expected about 30 December
  2026 if the handelsbolag is filed by 11 December; "Godkänd för F-skatt" and the VAT number
  between mid-January and mid-February 2027 (R13 Q4). The MVP therefore goes live with the "before
  registration" line, which is S3's answer in the site's voice. Write "registreras just nu hos
  Bolagsverket" only once the application has been filed.
- **Direct numbers.** R12 asks for a direct number per founder; Q-11's default is one shared
  number. If the founders keep one number, both cards show it. The number WSM calls from is always
  one of the numbers printed (W-4).
- **The industry code** (D-24, Proposed). Svensk Handel, Kontakta and Swedma agreed a code for
  phone sales between businesses: written confirmation within 7 working days, 7 working days to
  withdraw, checking that the customer has understood, honesty, ending the call when asked (R11
  section 2.2). It dates from about 2008, and whether the text is current was not checked
  (unverified). The last line of "Så säljer vi" is published when both founders have read the
  current text; it then links to it and uses the code's own name — Proposed (new) W-17. WSM's own
  rules go further on every point.
- **"Högst fyra gånger under två veckor"** makes D-43 a public promise — Proposed (new) W-16.
- Photographs: one of each founder and one of both together, taken in Tyresö.

### 4.6 Exempel (`/exempel/`)

| Part | Swedish copy | English gloss |
|---|---|---|
| Headline | Exempel | _Examples_ |
| Intro | Vi är nya och har inga kunder att visa upp än. Därför visar vi konceptdesigner: hemsidor som vi har byggt för påhittade företag, så att ni ser hur vi jobbar. När våra första kunder har sagt ja till att visas lägger vi upp dem här. | _We are new and have no customers to show yet. So we show concept designs: websites we have built for invented businesses, so that you can see how we work. When our first customers have agreed to be shown, we will add them here._ |
| Label on every card | Konceptdesign – påhittat företag | _Concept design – invented business_ |
| Card text | What the design shows, in one line. For example: "Frisör: prislista, öppettider och en knapp till bokningen." | _Hair salon: price list, opening hours and a button to the booking page._ |
| Card button | Öppna konceptsidan | _Open the concept site_ |
| Closing | Vill ni se hur er sida skulle kunna se ut? Boka ett samtal på 15 minuter, så berättar vi hur det går till. | _Would you like to see what your site could look like? Book a 15-minute call and we'll explain how it works._ |

The rules for concept designs are in section 6. Until this page shows labelled examples, the
control-half opener says "våra priser och villkor" and not "våra priser och exempel" (S1).

### 4.7 Vanliga frågor (`/vanliga-fragor/`)

The FAQ answers the fears directly, in the owner's own words. The answers marked S1, S3 or S13 use
the phone script's own sentences; only the opening words are adapted, and "jag" becomes "vi".

**About the call**

| Question | Answer | English gloss |
|---|---|---|
| Är det här en bluff? | Nej. Det är en bra fråga – det är många oseriösa som ringer om hemsidor. Så här jobbar vi: Du bestämmer ingenting i telefon, och vi spelar aldrig in samtal. Du får allt på mejl – skissen, priserna och villkoren. Det finns ingen bindningstid. Domänen står i ert namn, inte i vårt. Ingen faktura skickas förrän du har sett designen och godkänt den skriftligt. Ångrar ni er inom 14 dagar från ert skriftliga ja får ni tillbaka allt ni har betalat. (S3) | _Is this a scam? No. It's a good question – many dishonest sellers call about websites. This is how we work: You decide nothing on the phone, and we never record calls. You get everything by email – the sketch, the prices and the terms. There is no binding period. The domain is in your name, not ours. No invoice is sent until you have seen the design and approved it in writing. If you change your mind within 14 days of your written yes, you get back everything you have paid._ |
| Måste vi bestämma oss i telefon? | Nej. Du behöver inte bestämma något i telefon. Ett ja i telefon räcker inte hos oss: vi mejlar erbjudandet, och inget gäller förrän du har svarat ja skriftligt. Myndigheternas råd är att aldrig bestämma sig medan säljaren är kvar i luren och att kräva skriftliga villkor. Det tycker vi också. (S1) | _Do we have to decide on the phone? No. You don't need to decide anything on the phone. A yes on the phone is not enough with us: we email the offer, and nothing counts until you have answered yes in writing. The authorities' advice is never to decide while the seller is on the line and to demand written terms. We agree._ |
| Var har ni fått vårt nummer ifrån? | Från offentliga källor: [källor]. Där står numret som företagets nummer. Var vi hittade just er säger vi när vi ringer. Vi använder numret bara för att höra av oss om det här. Vill du att vi stryker er från listan gör vi det direkt. (S3) | _Where did you get our number? From public sources: [sources]. The number is listed there as the business's number. Where we found you in particular we say when we call. We only use the number to get in touch about this. If you want us to take you off the list, we do it right away._ |
| Spelar ni in samtalen? | Nej. Vi spelar aldrig in samtal. Det vi kommer överens om får du skriftligt på mejl i stället, och inget gäller förrän du har svarat ja skriftligt. (S3) | _Do you record the calls? No. We never record calls. What we agree on you get in writing by email instead, and nothing counts until you have answered yes in writing._ |
| Varför kontaktar ni just oss? | För att vi vill sälja en hemsida, och det säger vi direkt när vi ringer. Vi letar efter företag i Tyresö med omnejd som saknar hemsida eller har en som är svår att använda i mobilen. Är det inte intressant räcker det att säga nej. | _Why are you contacting us? Because we want to sell a website, and we say so straight away when we call. We look for businesses in and around Tyresö that have no website or one that is hard to use on a phone. If it is not of interest, a no is enough._ |
| Hur många gånger hör ni av er? | Högst fyra gånger under två veckor. Får vi inget svar slutar vi. Har ni inte sagt nej kan vi höra av oss en gång till, tidigast efter ett halvår. | _How many times do you get in touch? At most four times in two weeks. If we get no answer, we stop. If you have not said no, we may get in touch once more, after six months at the earliest._ |
| Vi vill inte bli kontaktade igen. Hur gör vi? | Säg till, i telefon eller på [e-postadress]. Då stryker vi er från vår lista samma dag och hör inte av oss igen – varken på telefon, mejl eller sms. | _We don't want to be contacted again. Tell us, by phone or at [email]. We take you off our list the same day and do not contact you again – by phone, email or text._ |
| Följer ni några regler när ni ringer? | Ja. Vi följer branschens etiska regler för telefonförsäljning mellan företag. Våra egna regler går längre: du får alltid ett skriftligt erbjudande, inget gäller förrän du har svarat ja skriftligt, och som ny kund har ni 14 dagar på er att ändra er. | _Do you follow any rules when you call? Yes. We follow the industry's ethical rules for phone sales between businesses. Our own rules go further: you always get a written offer, nothing counts until you have answered yes in writing, and as a new customer you have 14 days to change your mind._ |

**Price and terms**

| Question | Answer | English gloss |
|---|---|---|
| Vad kostar det? | Ungefär en tusenlapp i månaden första året exklusive moms (ungefär 1 250 kr med moms). Det finns tre sätt att betala, och alla priser står på sidan Priser, både med och utan moms. | _About a thousand kronor a month in the first year excluding moms (about 1,250 kr with moms). There are three ways to pay; all prices are on the Prices page, both with and without moms._ |
| Tillkommer det något? | Inget utöver det som står i prislistan, där varje pris står både med och utan moms. Tillval som fotografering eller en engelsk version kostar extra, och priserna står i prislistan. Vill ni ha fler ändringar än de 60 minuter som ingår per månad säger vi vad det kostar innan vi gör något. | _Is anything added? Nothing beyond the price list, where every price is given both with and without moms. Extras such as a photo session or an English version cost extra, and the prices are in the price list. If you want more changes than the 60 minutes included each month, we tell you the cost before we do anything._ |
| Finns det någon bindningstid? | Nej. Ni kan säga upp när som helst med ett mejl. Tjänsten löper månaden ut – den månad ni redan har betalat. | _Is there a binding period? No. Cancel any time by email. The service runs to the end of the month you have already paid for._ |
| Kan vi ångra oss? | Ja. Som ny kund kan ni ångra er inom 14 dagar från ert skriftliga ja och få tillbaka allt ni har betalat. Det räcker med ett mejl. | _Can we change our minds? Yes. As a new customer you can change your mind within 14 days of your written yes and get back everything you have paid. An email is enough._ |
| När kommer fakturan? | Först när ni har sett och godkänt den färdiga designen. Månadsavgiften faktureras sedan i förskott. | _When does the invoice come? Only when you have seen and approved the finished design. The monthly fee is then invoiced in advance._ |
| Vad händer om vi inte betalar en faktura? | Då skickar vi först en påminnelse och sedan en skriftlig varning. 30 dagar efter förfallodagen tas sidan tillfälligt ner, och efter 60 dagar stängs den. Vid sen betalning tar vi ut dröjsmålsränta enligt räntelagen och en påminnelseavgift på 60 kr. Domänen och er mejl rör vi aldrig. | _What if we don't pay an invoice? First a reminder, then a written warning. 30 days after the due date the site is taken down temporarily, and after 60 days it is closed. For late payment we charge late interest under the Interest Act and a reminder fee of 60 kr. We never touch the domain or your email._ |

**Ownership and leaving**

| Question | Answer | English gloss |
|---|---|---|
| Vem äger domänen? | Ni. Domänen registreras i ert namn. Vi håller aldrig kvar en domän eller en mejladress. Internetstiftelsen, som ansvarar för .se-domäner, säger att det alltid är företaget självt som ska stå som innehavare. | _Who owns the domain? You do. It is registered in your name. We never hold on to a domain or an email address. Internetstiftelsen, which is responsible for .se domains, says that the business itself must always be the holder._ |
| Händer det något med vår mejl? | Nej. Har ni mejl på er domän rör vi bara det som styr hemsidan. Er mejl och er domän ändrar vi inte, och vi testar mejlen före och efter. (S13) | _Does anything happen to our email? No. If you have email on your domain, we only touch what controls the website. We don't change your email or your domain, and we test the email before and after._ |
| Vem äger hemsidan? | Med engångspriset (C) äger ni sidan, och ni får en skriftlig överlåtelse av sidans design och kod när engångspriset är betalt. Med A eller B äger vi design och kod så länge abonnemanget löper, men ni kan när som helst köpa loss sidan för 12 900 kr minus den startavgift ni har betalat. Efter 24 betalda månader får ni den utan kostnad om ni ber om det. Texter och bilder som ni har lämnat till oss är alltid era. | _Who owns the website? With the one-off price (C) you own it, and you receive a written transfer of the site's design and code when the one-off price is paid. With A or B we own the design and code while the subscription runs, but you can buy the site out at any time for 12,900 kr minus the start fee you have paid. After 24 paid months you get it free on request. Texts and pictures you have given us are always yours._ |
| Vad händer med sidan om vi säger upp? | Med A eller B stängs sidan när den betalda månaden är slut. Vill ni ta med er sidan kan ni köpa loss den. Med engångspriset (C) är sidan redan er. Domänen är alltid er och ligger kvar i ert namn. | _What happens to the site if we cancel? With A or B the site closes when the paid month ends. If you want to take it with you, you can buy it out. With the one-off price (C) the site is already yours. The domain is always yours and stays in your name._ |
| Ni är ett nytt företag. Vad händer om ni lägger ner? | Domänen står i ert namn, så den påverkas inte. Om vi skulle lägga ner får ni er hemsida som färdiga filer, så att en annan leverantör kan ta över. | _You are a new company. What if you close down? The domain is in your name, so it is not affected. If we were to close, you get your website as finished files so that another supplier can take over._ |

**The website itself**

| Question | Answer | English gloss |
|---|---|---|
| Kan vi ändra på sidan själva? | Nej, och det är meningen att ni ska slippa. Ni mejlar eller sms:ar vad som ska ändras, så gör vi det. Upp till 60 minuter per månad ingår. | _Can we change the site ourselves? No, and the point is that you don't have to. You email or text what should change and we do it. Up to 60 minutes a month is included._ |
| Vi har redan bokning hos Bokadirekt. Måste vi byta? | Nej. Hemsidan får en knapp som går till den bokning ni redan har. Samma sak gäller om ni tar emot beställningar via Foodora eller Wolt. | _We already use Bokadirekt for booking. Do we have to switch? No. The site gets a button that goes to the booking you already have. The same applies if you take orders through Foodora or Wolt._ |
| Lovar ni att vi hamnar högst upp på Google? | Nej. Det kan ingen lova, och den som gör det ska man vara försiktig med. Vi gör grunderna rätt: en snabb sida, rätt företagsuppgifter och en företagsprofil på Google som stämmer. | _Do you promise we'll be at the top of Google? No. Nobody can promise that, and be careful with anyone who does. We get the basics right: a fast site, correct business details and an accurate Google business profile._ |
| Kräver lagen att vi skaffar en ny hemsida? | Nej, för de allra flesta små företag gör den inte det. Tillgänglighetslagen från 2025 gäller bland annat e-handel, och tjänster från företag med färre än tio anställda och högst två miljoner euro i omsättning är undantagna. Vi bygger sidor som fungerar för alla ändå – för att det är bra, inte för att lagen kräver det av er. | _Does the law require us to get a new website? No, for the great majority of small businesses it does not. The accessibility law from 2025 covers e-commerce among other things, and services from businesses with fewer than ten employees and at most two million euros in turnover are exempt. We build sites that work for everyone anyway – because it is good, not because the law requires it of you._ |
| Har ni några kunder vi kan prata med? | Inte än. Vi är nya, och det säger vi som det är. Exemplen på sidan är konceptdesigner för påhittade företag. När våra första kunder har sagt ja till att visas lägger vi upp dem här. | _Do you have customers we can talk to? Not yet. We are new, and we say so. The examples on the site are concept designs for invented businesses. When our first customers have agreed to be shown, we will add them here._ |
| Gör ni webbutiker? | Ja, men det är ett eget projekt med en egen offert. En webbutik bygger vi alltid på en färdig butiksplattform. | _Do you build webshops? Yes, but as a separate project with its own quote. We always build a webshop on a ready-made shop platform._ |
| Använder ni AI? | Ja. Vi använder AI-verktyg när vi kodar, och det är en anledning till att vi kan hålla priset nere. En av oss är utvecklare, och en människa går igenom allt innan det läggs ut. Texter och uppgifter stämmer vi alltid av med er. | _Do you use AI? Yes. We use AI tools when we code, which is one reason we can keep the price down. One of us is a developer, and a person checks everything before it goes live. We always confirm texts and facts with you._ |
| Kan vi träffas? | Ja. Vi bor i Tyresö och kommer gärna förbi. | _Can we meet? Yes. We live in Tyresö and are happy to come by._ |
| Använder den här webbplatsen kakor? | Nej, inga kakor för reklam, statistik eller spårning. Därför finns det ingen kakruta att klicka bort. | _Does this website use cookies? No, none for advertising, statistics or tracking. That is why there is no cookie box to click away._ |

Notes on the FAQ:

- **The MVP carries seven of these:** the scam question, deciding on the phone, where the number
  came from, recording, the binding period, who owns the domain, and what happens if an invoice is
  not paid. These are the scam fears R12 section 4 lists, plus the recording question (D-24).
- **Two answers are WSM's own promises, not the law.** Between businesses an oral yes binds and
  there is no right of withdrawal (R13 Q9). "Ett ja i telefon räcker inte hos oss" and "Kan vi
  ångra oss?" are therefore true only because the customer terms say so (terms points 6 and 7;
  D-24, D-40). D-40 is Proposed (Q-25): if the founders change it, the answer changes the same day.
- **"Var har ni fått vårt nummer ifrån?"** cannot be published until the lead list's sources are
  documented (Q-03, D-42). The answer must be true and specific. Phone calls to a business are
  allowed unless the person has said no (R13 Q2); the answer is there for trust, not because a call
  needs a defence.
- **"Följer ni några regler när ni ringer?"** is published on the same condition as the last line
  of "Så säljer vi" (section 4.5, W-17).
- **No NIX question yet.** NIX is an industry register for private individuals and does not apply
  to a call aimed at an active firm, also on a private mobile number (R13 Q2, MEDIUM; the rule's
  current wording was not read — unverified). If owners start asking, write the answer in S3 first
  and then here.
- **"Hur många gånger hör ni av er?"** is D-43 made public (W-16).
- **"Vem äger domänen?"** rests on Internetstiftelsen's own guide (R13 Q14). Link the guide when
  the live page has been read.
- **"Vem äger hemsidan?"** The written transfer is D-47; what exactly is handed over is open (Q-31).
- **"Kräver lagen att vi skaffar en ny hemsida?"** is Proposed (new) W-18. The law (2023:254) has
  been in force since 28 June 2025, and services from micro-enterprises are exempt: fewer than ten
  employees and at most EUR 2 million in turnover or balance-sheet total (R13 Q13). It is published
  only after the legal review, because it is a statement about the law. Its purpose is to say that
  WSM never sells on legal fear.
- **"Vad händer om ni lägger ner?"** is a new promise — Proposed (new) W-8. It costs little on a
  static stack (architecture, section 9) but it must also be in the customer agreement.
- **"Använder ni AI?"** is Proposed (new) W-9. The founders decide whether to say it; if the
  question is on the page, the answer must be this honest.
- **"Myndigheternas råd"** refers to the advice reported in R09 section 6 and R11 section 1. Name
  the organisations in the answer once the exact pages have been read and can be linked.
- **The cookie answer** rests on the rule that consent is needed before anything is stored on or
  read from the visitor's device, unless it is strictly necessary, and that statistics cookies are
  not necessary (R13 Q12). It stays true only while the site sets none.
- The answer on unpaid invoices and the answers on ownership restate D-09 to D-12 and D-45, which
  are Proposed and waiting for a legal check. Change the FAQ the same day those change.
- Not decided anywhere yet: what happens to the hosting of a plan C site when the 12 included
  months end and the customer does not take the care plan. The FAQ says nothing about it until the
  founders have decided (section 13).

### 4.8 Kontakt (`/kontakt/`)

| Part | Swedish copy | English gloss |
|---|---|---|
| Headline | Kontakt | _Contact_ |
| Sub-line | Boka ett samtal, ring eller mejla. Vi svarar samma arbetsdag. | _Book a call, phone or email. We answer the same working day._ |
| Book a call | **Boka ett samtal på 15 minuter.** Föreslå en tid som passar er, så bekräftar vi på mejl. Du behöver inte förbereda något, och du behöver inte bestämma något under samtalet. | _Book a 15-minute call. Suggest a time that suits you and we confirm by email. You don't need to prepare anything, and you don't need to decide anything during the call._ |
| Phone | [telefonnummer]. Vardagar [tider]. Det är också från det numret vi ringer. | _… Weekdays [hours]. That is also the number we call from._ |
| Email | [e-postadress] | |
| Meet | Vi finns i Tyresö och kommer gärna förbi. | _We are in Tyresö and are happy to come by._ |
| Form fields | Ditt namn · Företag · Telefon eller e-post · Vad vill du veta? · **Skicka** | _Your name · Business · Phone or email · What would you like to know? · Send_ |
| Under the form | Vi använder dina uppgifter bara för att svara dig. Läs mer i vår integritetspolicy. | _We use your details only to answer you. Read more in our privacy policy._ |
| Opt-out | **Vill ni inte bli kontaktade av oss?** Skriv det här eller mejla [e-postadress], så stryker vi er från vår lista samma dag. | _Don't want to be contacted by us? Write it here or email …, and we take you off our list the same day._ |
| Company details | The same block as on Om oss | |

The printed number is the number WSM calls from, written the way people type it into a search box.
An owner who searches the number that just called should land here — Proposed (new) W-4.

### 4.9 Villkor (`/villkor/`)

Headline: **Villkor** — intro: _"Här är villkoren i klartext. De fullständiga avtalsvillkoren får
ni tillsammans med offerten, innan ni svarar ja."_ (_Here are the terms in plain language. You get
the full contract terms with the offer, before you answer yes._)

The seven terms, word for word as in the written offer (S11). They restate D-08 to D-12 and D-40:

> **Villkoren i klartext**
>
> 1. **Ingen bindningstid.** Ni kan säga upp när som helst med ett mejl. Tjänsten löper månaden
>    ut – den månad ni redan har betalat.
> 2. **Ni ser designen innan ni betalar.** Startavgiften eller engångspriset faktureras först när
>    ni har godkänt designen, innan sidan läggs ut på er domän. Månadsavgiften faktureras i
>    förskott.
> 3. **Domänen är alltid er.** Den registreras i ert namn. Vi håller aldrig kvar en domän eller en
>    mejladress.
> 4. **Om fakturor inte betalas** skickar vi först en påminnelse och sedan en skriftlig varning.
>    30 dagar efter förfallodagen tas sidan tillfälligt ner, och efter 60 dagar stängs den.
> 5. **Om ni vill ta med er sidan.** Med engångspriset (C) äger ni sidan. Med A eller B kan ni när
>    som helst köpa loss den för 12 900 kr minus den startavgift ni har betalat. Efter 24 betalda
>    månader får ni den utan kostnad om ni ber om det.
> 6. **Alltid skriftligt.** Inget som sägs i telefon gäller förrän ni har fått erbjudandet på mejl
>    och svarat ja skriftligt.
> 7. **14 dagar att ändra sig.** Som ny kund kan ni ångra er inom 14 dagar från ert skriftliga ja
>    och få tillbaka allt ni har betalat. Det räcker med ett mejl.

_1. No binding period; cancel any time by email; the service runs to the end of the month already
paid. 2. You see the design before you pay; the start fee or one-off price is invoiced only when
you have approved the design, before the site goes live on your domain; the monthly fee is invoiced
in advance. 3. The domain is always yours, registered in your name; we never hold on to a domain or
an email address. 4. If invoices are not paid we send a reminder, then a written warning; 30 days
after the due date the site is taken down temporarily, and after 60 days it is closed. 5. Leaving
with the site: with the one-off price you own it; with A or B you can buy it out at any time for
12,900 kr minus the start fee you have paid, and after 24 paid months you get it free on request.
6. Always in writing: nothing said on the phone counts until you have the offer by email and have
answered yes in writing. 7. 14 days to change your mind: as a new customer you can change your mind
within 14 days of your written yes and get back everything you have paid; an email is enough._

Below the seven points: _"Villkoren gäller från [datum]."_ (_The terms apply from [date]._) and the
block "Så säljer vi" from section 4.5.

Rules — Proposed (new) W-10:

- The seven points are published from the MVP. The full contract terms are published on this page
  only after the legal review of the
  [customer terms outline](../company/customer-terms-outline.md). Until then the intro sentence
  above is the honest position.
- **Points 6 and 7 are WSM's own promises, not legal duties.** Between businesses an oral yes
  binds, and a business buyer, sole traders included, has no right of withdrawal (R13 Q9). They
  hold only because the full terms repeat them. Point 7 is D-40, Proposed (Q-25).
- **The seven points are a summary, not the whole agreement.** The full terms also hold the three
  clauses in D-47, which the summary does not mention: WSM may transfer the agreement to a company
  that takes over the business, the written transfer for plan C and buy-outs, and a cap on WSM's
  liability. The intro sentence says where the full terms are.
- The wording is stored once in the code and used on Hem, Priser, Villkor and in the offer email,
  so the four can never differ.
- When a term changes, the date changes and the earlier version stays reachable from the page.
- On the English page, a line says that the Swedish version applies if the two differ (for the
  legal review to confirm — unverified).

### 4.10 Integritetspolicy (`/integritetspolicy/`)

Short and plain. What is checked (R13 Q3): contact details of a company are not personal data, but
a sole trader's name, number and organisation number are, and so are a named person's direct number
and name-based address. WSM's basis for using them is legitimate interest, after a written
balancing test. The person must be told who WSM is, why it writes, where the details came from and
that they can object, at the first contact. An objection to direct marketing always ends it. The
one-page assessment (D-42) exists before this page is published. The exact wording the notice needs
is for the [compliance checklist](../company/compliance-checklist.md) (unverified).

| Heading | What it says |
|---|---|
| Vilka vi är | Who is responsible for the data: the company, with organisation number and contact details, and the founder who answers questions about it (Q-30). Who is responsible before the company is registered must be settled first (unverified) |
| Vilka uppgifter vi har, och varifrån | Contact details of businesses we approach, and the sources they come from: the same `[källor]` as in sections 4.2 and 4.7. Messages sent through the form. Details of customers |
| Varför vi har dem, och med vilket stöd | To contact businesses about our service, on the basis of legitimate interest (*berättigat intresse*). To answer, to make an offer, to deliver and invoice the service |
| Förslag och öppnade länkar | That a proposal holds only details the business has published; that it is removed 21 days after it was sent if we hear nothing (D-41); and that we count how many times a private link is opened, without cookies (R12 section 2.4) |
| Hur länge | A period for each kind, matching the retention rule in the playbook. The do-not-contact list is kept so that a no stays a no |
| Vilka som hjälper oss | The suppliers that process data for WSM: hosting, email, bookkeeping. Whether the AI tool vendor belongs here is (unverified) (architecture, section 13) |
| Era rättigheter | How to see, correct or remove data, and how to stop being contacted: one email or one word on the phone is enough, and it applies to every channel (D-42) |
| Kakor | That the site uses none for advertising, statistics or tracking |
| Klagomål | That a complaint can be made to IMY, which supervises GDPR (R11 section 2.2). The wording is (unverified) |

Three lines to include in plain words: _"Vi säljer aldrig uppgifter vidare."_ (_We never sell data
on._), _"Vi spelar aldrig in samtal."_ (_We never record calls._) and _"Vill ni inte att vi
kontaktar er räcker det att säga till."_ (_If you don't want us to contact you, telling us is
enough._)

---

## 5. Trust elements

Each one answers a specific warning owners have heard (D-24; R09 section 6; R11 section 1; R08
section B).

| Element | Where | Rule |
|---|---|---|
| The founders' real names | Hem, Om oss, footer, every email | First name and surname, the same as said on the phone |
| The founders' real photographs | Hem (small), Om oss (large) | Real, recent, taken in Tyresö. Never stock, never generated. Both founders agree in writing to their picture being used |
| Direct phone numbers | Om oss, Kontakt; one number in the header on every page | Answered, and the same number WSM calls from (R12 section 4) |
| Tyresö | Headline or sub-line, footer, Om oss, Kontakt | A real postal address in the footer; the law requires an address (R13 Q11). Which address to publish is a question for the founders (section 13) |
| Organisation number and VAT number | Footer, Om oss, Kontakt | Shown from the day each exists. Before that, the line in section 4.5. Never invented |
| "Godkänd för F-skatt" | Om oss, footer | Only once it is true |
| Published prices, excl. and incl. moms | Priser; summary on Hem | The whole list, including extras (D-19, D-49) |
| The seven plain-language terms | Villkor, Priser; summary on Hem | Word for word as in the offer, dated |
| "Det var ett säljsamtal", no recording, nothing decided on the phone | "Har vi ringt er?" block; "Så säljer vi"; FAQ | The script's own sentences (D-24) |
| 14 days to change your mind | Card 3, Så funkar det, FAQ, term 7 | WSM's own promise; the law gives a business buyer none (D-40, R13 Q9) |
| The industry code for phone sales between businesses | "Så säljer vi" on Om oss and Villkor; FAQ | Published when both founders have read the current text (D-24, W-17) |
| The page "Har du fått ett förslag från oss?" | Footer, Hem, every proposal banner | Live before the first proposal is sent (D-41) |
| A limit on how often WSM gets in touch | "Så säljer vi", FAQ, the proposal page | At most four times in 14 days (D-43) |
| An FAQ that names the fear | Vanliga frågor; seven on Hem in the MVP | "Är det här en bluff?" is the first question |
| An address on WSM's own domain | Kontakt, footer | Never a free-mail address |
| No pressure | Every page | Nothing on the site asks for a decision. No claim that a law forces anyone to buy (R13 Q13) |
| A way to be left alone | Kontakt, FAQ, the proposal page, Integritetspolicy | Same-day removal from the list, for every channel (D-42) |
| Honest newness | Om oss, Exempel, FAQ | "Vi är nya" is said once, plainly, without apology |

Later, as they become true: real customer examples with the customer's written consent (D-18); a
link to WSM's own Google reviews from founding customers (whether the founding discount may be tied
to a review under Google's rules is unverified; scripts, note to S11); the year the company was
registered.

---

## 6. Showing examples before there are customers

WSM has no customers yet. The site shows **concept designs for invented businesses, clearly
labelled as examples** (R12 section 4). It never shows invented customers, testimonials, logos,
review stars or numbers (CLAUDE.md rule 6).

Rules — Proposed (new) W-5:

1. **Three concepts, one per starter kit** (D-39): a salon or barber, a restaurant or café, a
   tradesperson. They are built with the real kits, so they are also the kits' test sites.
2. **The label appears in three places:** on the card on Exempel, as a fixed ribbon on every page
   of the concept site, and at the start of its page title. The text is always _"Konceptdesign –
   påhittat företag"_.
3. **The business is invented, and visibly so on inspection.** The name is checked against a web
   search, a company register for the Stockholm area and a trademark search, and the date of the
   check is noted: a sign that is identical or confusingly similar to someone's trademark may not
   be used in trade without permission (R13 Q15). How that applies to an invented name on a
   labelled concept is (unverified). The street address does not exist. Phone numbers come from the
   series reserved for fiction (unverified — confirm with PTS). Email addresses use a reserved
   example domain.
4. **Nothing on a concept site claims a history:** no founding year, no awards, no staff names, no
   reviews, no "över 500 nöjda kunder".
5. **Pictures** are WSM's own or licensed for commercial use, with the licence recorded: a
   photograph may not be used without the rights holder's permission, and a picture of an
   identifiable person in advertising also needs that person's consent (R13 Q15). No generated
   picture is presented as a photograph of a real place or person.
6. **Booking and ordering buttons lead to a short explanation**, not to a real service: _"På en
   riktig hemsida går den här knappen till er bokning, till exempel hos Bokadirekt."_ (_On a real
   website this button goes to your booking page, for example at Bokadirekt._)
7. **Concept sites are never indexed** and live on addresses such as
   `<namn>.koncept.<wsm-domän>`, with the status `concept` (architecture, section 3).
8. **The words never imply a customer.** Not "våra kunder", "case", "referenser" or "vi har
   hjälpt". Always "konceptdesign" and "så här kan det se ut".
9. **A design made for a prospect is never an example.** A proposal is private, expires after 21
   days and is deleted (D-41). Only customers who have agreed in writing are shown (D-18).

When real customers exist, Exempel gets a second group above the concepts, labelled
_"Kundexempel"_ (_Customer examples_), each with a link to the live site and one line on what WSM
did. The concepts stay, still labelled. A result figure is shown only if the customer supplied it
and agreed to it.

---

## 7. The one call to action

The site has **one call to action: book a 15-minute call** (R12 section 4). It is not a shop, and
nothing is ordered on it — Proposed (new) W-15.

| Element | Text | How it works |
|---|---|---|
| The call to action, the only button styled as one | Boka ett samtal på 15 minuter | MVP and v1: a "suggest a time" field or a mail link; WSM confirms by email — Proposed (new) W-6. A scheduling tool is added only if the volume justifies it, and then as a link, never an embedded script (R13 Q12). The call follows the meeting agenda S13 |
| Phone number | [telefonnummer] | A call link in the header on every page and as plain text under the button. It is a contact detail, there so that an owner can check and call back the number that rang |
| Email | [e-postadress] | A mail link in the footer and on Kontakt, and the form on Kontakt |

Supporting links, styled as links: _"Se priserna"_, _"Se exempel"_, _"Så funkar det"_.

Rules:

- Every page ends with the same closing block: the button, the phone number and the email address
  under it, and the line _"Vi svarar samma arbetsdag."_ — Proposed (new) W-11; the founders set the
  answering hours.
- No pop-up, no chat window, no newsletter sign-up, no form with more than four fields.
- No action asks for a decision. The strongest request on the site is to book a call.

---

## 8. What must not be on the site

| Never | Why |
|---|---|
| Promises about Google rankings, numbers of new customers or revenue | Nobody can keep them; it is what the warnings describe (playbook, working rule 4) |
| "Lagen kräver", or any hint that a law forces a small business to buy a new site | Services from micro-enterprises are exempt from the 2025 accessibility law (R13 Q13). WSM never sells on legal fear |
| Stock photographs of a "team", or generated faces | The first question is whether WSM is real |
| Countdown timers, "erbjudandet gäller bara i dag", "bara 3 platser kvar" | Invented urgency is the scam pattern (R09 section 6) |
| "Gratis hemsida", "vi behöver referenskunder", "ni har blivit utvalda" | The textbook scam opening (D-18, R09 section 6, R11 section 1) |
| Invented customers, testimonials, logos, star ratings, "X nöjda kunder" | Dishonest; the marketing rules on this are (unverified), the principle is not |
| "Vi samarbetar med Google", partner badges, award or security seals WSM has not earned | The same |
| Hidden prices, "kontakta oss för pris", "från"-prices that are not the real price, a price without its figure including moms | D-19, D-49 |
| Superlatives: "fantastisk", "unik", "marknadens bästa", "vi brinner för" | Scripts rule; owners have heard them all |
| Pop-ups, exit pop-ups, chat robots, auto-playing video or sound | Pressure, and they slow the page |
| Advertising pixels, tag managers, third-party trackers, a cookie banner, a map, video or scheduling widget that loads by itself | Section 9; anything that stores or reads on the visitor's device needs consent first (R13 Q12), and a site with nothing to consent to needs no banner |
| A design made for a prospect, or a link to one | Proposals are private and deleted after 21 days (D-41) |
| A prospect's or customer's logo, photo or review text without written permission | R13 Q15; D-41 |
| An organisation number, VAT number, F-skatt statement or founding year that is not true yet | Section 5 |
| The sentence about the industry code before both founders have read the code | W-17 |
| A town or trade page that is the same text with the name swapped | Section 10 |
| The founding-customer offer | W-2 |

---

## 9. Technical requirements

The site is `apps/web` in the repository and follows the [architecture](architecture.md): the same
components, the same deploy flow, and budgets that are the same or stricter. It is the first user
of everything the customer sites will use, and it is itself the first example of WSM's work.

| Area | Requirement |
|---|---|
| Build | Static pages from Astro. No database, no login |
| Speed | Mobile Lighthouse 90 or more in performance, accessibility, best practices and SEO on every page; first view of Hem at most 400 KB; no JavaScript needed to read or navigate anything |
| Accessibility | WCAG 2.1 level AA as the working target: contrast, visible focus, labels on every form field, headings in order, text that survives 200 % zoom, call buttons at least 44 pixels high. It is a quality target: the 2025 accessibility law exempts services from micro-enterprises such as WSM (R13 Q13) |
| Identity footer | The shared footer component (architecture, section 6) with WSM's name, postal address and e-mail address and, once they exist, organisation number and VAT number (*e-handelslagen* 8 §, R13 Q11). Before registration it shows the line in section 4.5 |
| Cookies | No non-essential cookies and no third-party scripts, so there is nothing to ask consent for (R13 Q12). No analytics in the MVP; a cookieless counter later, only once it is confirmed that it stores and reads nothing on the device — Proposed (new) W-12. The architecture's CI test fails the build if a page sets a cookie or contacts another domain before a click |
| Private proposals | Served from a separate host (architecture, section 4). This site never links to one, lists one or shows one. `/forslag/` is an ordinary, indexable page |
| Fonts and pictures | Self-hosted fonts with å, ä, ö; pictures in modern formats with width and height set; real photographs of the founders, not larger than they need to be |
| Languages | Swedish at the root, English under `/en/` (D-38). Language attribute and alternate-language links on every page; a switch labelled "English" / "Svenska" |
| Forms | The shared forms function; a plain HTML form that works without JavaScript; simple spam checks; nothing stored |
| Search | A title and description per page; a sitemap; indexable from the first day; registered in Search Console at launch. Page titles carry "WSM" and "Tyresö", and Om oss carries both founders' names, so that a search for any of them finds the site |
| Link previews | A title, description and picture for previews, so that a link sent by text or email looks right on a phone |
| Structured data | WSM as a local service business: name, address, phone, area served. No ratings, no reviews |
| Email | Mailboxes on WSM's domain with sender authentication, as the playbook requires |
| One source for prices and terms | Prices excl. and incl. moms, plan names, the seven terms and the "Så säljer vi" block are stored once in the code and reused on every page and language — W-10 |
| Print | Priser prints on one A4 sheet |
| Errors | A Swedish "page not found" with the phone number and the menu |
| Security | HTTPS only; security headers from the shared file; no secrets in the repository |

A new domain may not show up in search results for days (assumption). Until it does, every call and
email gives the exact address, and the email signature carries it.

Look and feel, in four lines: calm and plain; one accent colour; body text at least 18 pixels;
the phone number never more than one thumb-reach away. If the site looks like every generated
landing page, it fails at its job.

---

## 10. Scope by date

| | **MVP: one page** | **v1: full site** | **Later** |
|---|---|---|---|
| Date | Live by 22 December 2026, before the pilot batch: 30 phone calls by 23 December, said openly to come from a newly started company | By 10 January 2027, before full-pace outreach starts on Monday 11 January 2027 | Phase 3, April–June 2027, after the checkpoint on Friday 9 April 2027 |
| Milestone | M0 | M2 | — |
| Pages | `/` in Swedish with sections: headline, "Har vi ringt er?", the three cards, how it works in three steps, the three plans excl. and incl. moms and what is included, the seven terms, who we are with photographs and direct numbers, "Så säljer vi", seven FAQ answers, contact. Plus `/forslag/` and `/integritetspolicy/` | All ten pages in Swedish and in English | Pages per trade and per area |
| English | One condensed page at `/en/`, with a short paragraph for owners who have received a proposal — Proposed (new) W-13 | Full mirror | — |
| Examples | None, or one concept if a kit is ready. Never an empty "Exempel" page | Three concept designs, labelled | Real customer examples with consent; case descriptions with real figures |
| Call to action | "Boka ett samtal på 15 minuter" as a mail link; phone and email as text | The same with a "suggest a time" form | Scheduling tool, as a link, if needed |
| Company details | Names, Tyresö, postal address, phone, email, and the "before registration" line | The organisation number from about 30 December 2026; "Godkänd för F-skatt" and the VAT number when they arrive, mid-January to mid-February 2027 | The longer registered name if it changes (D-50); the new organisation number if WSM becomes an aktiebolag (D-29) |
| Measurement | None | None, or cookieless after the check | A monthly look at which pages are read |

Three dates outside the build that change the text:

- **About 30 December 2026:** replace the "before registration" line with the organisation number.
- **15 January 2027:** a government inquiry on telephone sales reports. It is framed around
  consumers; check whether it touches calls to businesses, and re-read "Så säljer vi" and the FAQ
  group about the call against it (R13 Q2).
- **About 22 January 2027:** the first 100 approaches are read (D-44). In the control half the
  site is the only thing an owner was sent, so note what those owners asked about that the site
  did not answer.

**Pages per trade and per area come last, and only with something real on them.** "Hemsida för
frisör", "Hemsida för hantverkare", "Hemsida för företag i Haninge" are for inbound search. R08
found six to nine Swedish vendors with a dedicated page for each of hair, trades and restaurants,
so these pages will not rank by existing. Google's spam policy treats pages made to rank for
similar searches, which only lead the visitor on to something less useful, as doorway abuse (R12
section 4; Google's own policy page, not fact-checked). The warning sign is a town page that still
reads correctly with the town name swapped. So each page must carry what only that page can: a
customer example in that trade or town, prices, and an explanation of the integrations that matter
there. A Haninge page waits until there is a Haninge customer to show (D-51).

---

## 11. Acceptance checklist

### MVP (before the first pilot call)

- [ ] **The 10-second test.** Three people who have never heard of WSM each see the page on a
      phone for 10 seconds. Each can then say who is behind it, roughly what it costs and whether
      there is a binding period. If one cannot, the top of the page is rewritten.
- [ ] **The script test.** One founder reads S1 part three and the three answers in S3 aloud while
      the other follows on the site. Every sentence about price, binding period, recording, the
      written yes, the 14 days and the domain is the same in both. A difference is corrected the
      same day, in the script first.
- [ ] Both founders' full names, real photographs and phone numbers are on the page.
- [ ] "Tyresö" is visible without scrolling.
- [ ] The phone number is a call link, is answered, and is the number WSM calls from.
- [ ] The email address is on WSM's own domain and a test message to it arrives.
- [ ] The three plans show exactly the names and prices of D-07, each excl. and incl. moms, and
      the figures match the written offer (S11).
- [ ] The seven terms match the written offer (S11) word for word.
- [ ] `/forslag/` is live, says why, where the details came from and how to have a proposal
      deleted, and is the address the proposal banner and the emails use.
- [ ] `[källor]` is filled in with the real sources, on `/forslag/`, in the FAQ and in the privacy
      policy, or the three passages are left out.
- [ ] No organisation number, VAT number or F-skatt statement is shown unless it exists; the
      "before registration" line is there instead.
- [ ] The sentence about the industry code is there only if both founders have read the code.
- [ ] The only button styled as a call to action is "Boka ett samtal på 15 minuter".
- [ ] The page contains none of the items in section 8.
- [ ] Mobile Lighthouse is 90 or more in all four categories.
- [ ] The page sets no cookies and loads nothing from a third party.
- [ ] The page is indexable, and the address is in both founders' email signatures.
- [ ] Both founders have read every Swedish sentence aloud and changed what did not sound like them.
- [ ] `/integritetspolicy/` exists, names who is responsible and where the details come from, and
      the one-page legitimate-interest assessment has been written (D-42).

### v1 (before Monday 11 January 2027)

- [ ] All ten pages exist in Swedish and English, and each English page says the same as its
      Swedish page.
- [ ] Prices and terms come from one place in the code; changing a price there changes every page
      and both moms figures.
- [ ] The organisation number is in the footer and on Om oss, if it has arrived.
- [ ] Three concept designs are live, each labelled in three places, none indexable, none with an
      invented review, customer or history.
- [ ] Each invented business name has been checked, with the date noted.
- [ ] The FAQ has the scam question first, and no answer promises what the terms do not.
- [ ] The contact form delivers a test message, and a message asking to be left alone leads to a
      do-not-contact entry the same day.
- [ ] Priser prints on one A4 sheet.
- [ ] Keyboard-only use, a screen reader on Hem, and 200 % zoom have each been tried once.
- [ ] Every page passes the CI gates in the architecture, section 6.
- [ ] The text of Villkor, Integritetspolicy and the FAQ answer about the law has been through the
      same review as the customer terms.
- [ ] Someone outside WSM has read the whole site and marked every sentence that sounds like an
      advertisement. Those sentences are rewritten or removed.

---

## 12. New proposals in this document

None of these is in the decision log yet, except W-3, which has become D-49. Each stands as the
working default until a founder confirms or changes it.

| # | Proposal | Section |
|---|---|---|
| W-1 | The ten pages, their Swedish addresses and their English mirrors under `/en/` | 3 |
| W-2 | The founding-customer offer (D-18) is not published on the site | 4.3, 8 |
| W-3 | Prices are shown excluding moms, with the figures including moms beside them. Now D-49 | 4.3 |
| W-4 | A "Har vi ringt er?" block on Hem; the number WSM calls from printed on the site; a visible way to be removed from the contact list | 4.1, 4.8 |
| W-5 | Three concept designs for invented businesses, labelled "Konceptdesign – påhittat företag" in three places, never indexed, with checked names and fictional contact details | 6 |
| W-6 | The 15-minute call is booked by suggesting a time; no scheduling tool until volume justifies it, and then as a link | 7 |
| W-7 | "Fem arbetsdagar" is published as an aim, not a guarantee, and only once WSM can invoice | 4.4 |
| W-8 | A public promise that customers get their site as files if WSM closes down | 4.7 |
| W-9 | An FAQ answer that says openly that WSM codes with AI tools | 4.7 |
| W-10 | The seven terms are published from the MVP, dated, stored once in the code; full contract terms are published only after legal review; the Swedish version applies | 4.9, 9 |
| W-11 | "Vi svarar samma arbetsdag" and published answering hours | 4.8, 7 |
| W-12 | No analytics in the MVP; cookieless measurement only once the tool is confirmed to store and read nothing on the device | 9 |
| W-13 | The MVP includes one condensed English page; the full English mirror comes in v1 | 10 |
| W-14 | New in v2: the page "Har du fått ett förslag från oss?" at `/forslag/`, with the wording in section 4.2, live before the first proposal is sent | 4.2 |
| W-15 | New in v2: one call to action, "Boka ett samtal på 15 minuter"; phone and email are contact details, not competing buttons | 7 |
| W-16 | New in v2: the contact limit in D-43 is published as a promise | 4.2, 4.5, 4.7 |
| W-17 | New in v2: the sentence "Vi följer branschens etiska regler för telefonförsäljning mellan företag" is published when both founders have read the current code, with a link to it | 4.5, 4.7 |
| W-18 | New in v2: an FAQ answer that the law does not force most small businesses to buy a new site, published after the legal review | 4.7 |

---

## 13. Questions for the founders

| # | Question | Needed for |
|---|---|---|
| 1 | What does WSM stand for, which longer name is filed, and which domain will the site use (Q-05, Q-28)? | Everything; the MVP date |
| 2 | Will both of you publish your full names and photographs? | The first of the three questions |
| 3 | Which postal address is published: a home address, or another? The law requires an address (R13 Q11); whether a box or c/o address is enough is (unverified) | Footer, Om oss |
| 4 | One shared number, or a direct number each? Which mailbox do customers see, and during which hours is the phone answered (Q-11)? | Header, Om oss, Kontakt |
| 5 | Which sources is the lead list really built from (Q-03)? | `[källor]` on `/forslag/`, in the FAQ and in the privacy policy |
| 6 | Have you both read the industry code for phone sales between businesses, and do you want to say that you follow it (D-24, W-17)? | Om oss, FAQ |
| 7 | Do you accept the 14 days (D-40, Q-25) and the public contact limit (D-43, W-16)? | Terms point 7, FAQ, the proposal page |
| 8 | Who is named as responsible for personal data (Q-30)? | Integritetspolicy |
| 9 | Do you want to say in public that you use AI tools (W-9)? | The FAQ |
| 10 | Will you promise the site as files if WSM closes (W-8)? | The FAQ and the customer agreement |
| 11 | Do you want "fem arbetsdagar" in public once you can invoice (W-7)? | Så funkar det |
| 12 | Is the yearly domain fee inside the price, and is the yearly-payment discount confirmed? | Priser |
| 13 | A plan C customer does not take the care plan after the 12 included months. Is the site handed over as files and taken down, or does it stay up? | The FAQ, Priser, the customer agreement |
| 14 | What is the one-sentence story of why you started this, in your own words? | Om oss |
