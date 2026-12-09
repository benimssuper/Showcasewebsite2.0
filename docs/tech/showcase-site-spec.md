# Showcase site specification: WSM's own website

_Status: Draft v1, 9 December 2026. Items marked (unverified) are on the verification backlog._

## Purpose

What WSM's own website must contain, say and do, page by page, and by which date. In an outbound
model the site is not a shop: it is the place an owner checks, minutes after a call, to see whether
WSM is real (D-19, D-24, D-38). It is built as `apps/web` in the way described in the
[architecture](architecture.md). This is preparation material, not legal or tax advice.

**How to read the labels**

- D-xx points to the [decision log](../decisions.md). Choices the decision log does not make are
  marked **Proposed (new)** with a W-number and collected in
  [section 12](#12-new-proposals-in-this-document).
- Swedish copy is the text for the site. The line in italics after it is an English gloss, not the
  English page.
- Copy rules are those of the [Swedish scripts](../sales/scripts-sv.md): "ni" and "er" about the
  business, "du" to the person, never a capital "Ni"; short sentences; no "fantastisk", "unik" or
  "marknadens bästa".
- Placeholders: `[Förnamn Efternamn]`, `[telefonnummer]`, `[e-postadress]`, `[wsm-domän]`,
  `[Bolagsnamn]`, `[org.nr]`, `[datum]`. The name WSM and its domain are not checked or registered
  yet (D-27, open question Q-05).

---

## 1. What the site is for, and who visits it

The site has one job: **let a suspicious owner confirm, on a phone, in under a minute, that the
people who just called are real, local, and not selling a trap.** Everything else is secondary.

Why that is the job:

- Swedish owners have been warned by Internetstiftelsen and PTS about exactly this kind of call: a
  seller who "needs reference customers", a "free" site, pressure to decide at once. The advice
  they have been given is never to decide on the phone and to demand written terms (R09 section 6).
- The best-known phone sellers use 12–24 month contracts with automatic renewal, and Svensk
  Handel's warning list held 347 companies when checked (R08 section B).
- Only 18 % of owners without a site plan to get one, so few visitors will arrive by searching
  (R09 section 4). They arrive because WSM contacted them.

| Visitor | Arrives from | State of mind | Must find at once |
|---|---|---|---|
| An owner who has just had a call, a voicemail or a text from WSM | Types the address, or searches "WSM Tyresö" or the number that called | Suspicious and busy; on a phone | Two named people in Tyresö; the price; no binding period |
| An owner with WSM's email and design proposal open | The link in the email | Curious | Prices, how it works, the terms |
| The person the owner asks "är det här seriöst?" — a partner, a relative, an accountant | A forwarded link | Careful; reads the small print | Company details, the six terms, the FAQ |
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
| 2 | **What does it cost?** | "Ungefär en tusenlapp i månaden första året, exklusive moms" with a link to the full price list | The "Vad kostar det?" card; `Priser` in the menu |
| 3 | **What am I tied to?** | "Det finns ingen bindningstid. Ni säger upp med ett mejl" and "domänen står alltid i ert namn" | Sub-line; the "Vad binder ni er till?" card; `Villkor` |

The acceptance test in section 11 measures exactly this with three people who have never heard of
WSM.

---

## 3. Page list — Proposed (new) W-1

| Swedish page | Address | English mirror | Address | In the MVP |
|---|---|---|---|---|
| Hem | `/` | Home | `/en/` | Yes — the MVP is this one page, plus a short English page |
| Exempel | `/exempel/` | Examples | `/en/examples/` | Section on the one page only if a concept is ready |
| Priser | `/priser/` | Prices | `/en/prices/` | Section on the one page |
| Så funkar det | `/sa-funkar-det/` | How it works | `/en/how-it-works/` | Section on the one page |
| Om oss | `/om-oss/` | About us | `/en/about/` | Section on the one page |
| Vanliga frågor | `/vanliga-fragor/` | FAQ | `/en/faq/` | Five questions on the one page |
| Kontakt | `/kontakt/` | Contact | `/en/contact/` | Section on the one page |
| Villkor | `/villkor/` | Terms | `/en/terms/` | The six terms as a section |
| Integritetspolicy | `/integritetspolicy/` | Privacy policy | `/en/privacy/` | Yes, as its own short page |

Rules for all pages:

- Addresses are lower case, without å, ä and ö, and end with a slash.
- The menu order is: Exempel, Priser, Så funkar det, Om oss, Vanliga frågor, Kontakt. Villkor and
  Integritetspolicy are in the footer.
- The header shows "WSM", the menu, the phone number as a call link, and "English". On a phone the
  number stays visible.
- The footer on every page shows: company name and organisation number (or the line used before
  registration, section 5), postal address in Tyresö, phone, email, links to Villkor and
  Integritetspolicy, and the date the price list applies from.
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
| Buttons | **Ring [telefonnummer]** · Se priserna | _Call … · See the prices_ |
| Block for those we have contacted | **Har vi ringt er?** Har vi ringt eller mejlat er? Då har vi gjort ett förslag på hur er hemsida kan se ut. Ni behöver inte bestämma något i telefon. Ni får allt skriftligt och svarar när ni vill. | _Have we called you? If we have called or emailed you, we have made a proposal for what your website could look like. You don't need to decide anything on the phone. You get everything in writing and answer when you like._ |
| Card 1 | **Vilka är vi?** [Förnamn Efternamn] och [Förnamn Efternamn]. Vi bor i Tyresö och kommer gärna förbi. → Om oss | _Who are we? [Name] and [Name]. We live in Tyresö and are happy to come by._ |
| Card 2 | **Vad kostar det?** Ungefär en tusenlapp i månaden första året, exklusive moms. Det finns tre sätt att betala, och alla priser står här. → Priser | _What does it cost? About a thousand kronor a month in the first year, excluding moms. There are three ways to pay, and all prices are here._ |
| Card 3 | **Vad binder ni er till?** Det finns ingen bindningstid. Ni säger upp med ett mejl, och tjänsten löper månaden ut. Domänen är alltid er. → Villkor | _What are you tied to? There is no binding period. You cancel with an email, and the service runs to the end of the month. The domain is always yours._ |
| How it works, short | 1. **Vi gör ett förslag.** Vi visar hur er hemsida kan se ut. Det kostar ingenting. 2. **Ni får en skriftlig offert.** Inget gäller förrän ni har svarat ja skriftligt. 3. **Vi bygger klart.** Ni svarar på några korta frågor, vi gör resten. 4. **Ni godkänner – sedan kommer fakturan.** | _1. We make a proposal. It costs nothing. 2. You get a written offer. Nothing counts until you have answered yes in writing. 3. We finish the build. You answer a few short questions, we do the rest. 4. You approve – then the invoice comes._ |
| What is included, short | Design och bygge · Text på svenska, som vi skriver · Drift, SSL-certifikat och säkerhetskopior · Bokningsknapp, meny eller prislista · Ändringar: ni mejlar, vi fixar | _Design and build · Swedish text, written by us · Hosting, SSL certificate and backups · Booking button, menu or price list · Changes: you email, we fix_ |
| Examples teaser | **Så här kan det se ut.** Three cards, each labelled "Konceptdesign – påhittat företag" (section 6) | _This is what it can look like._ |
| Closing block | Vill ni se ett förslag för ert företag? Hör av er, så gör vi ett. Det kostar ingenting, och ni förbinder er inte till något. | _Would you like to see a proposal for your business? Get in touch and we'll make one. It costs nothing and commits you to nothing._ |
| Closing buttons | Ring [telefonnummer] · Mejla oss · Boka ett samtal på 15 minuter | _Call … · Email us · Book a 15-minute call_ |

Not on this page: a slider, an animation that delays the text, a pop-up, a customer count.

### 4.2 Priser (`/priser/`)

Prices and plan names are exactly those of D-07 and
[offer and pricing](../business/offer-and-pricing.md). The price lines, the list of what is
included and the extras use the wording of the written offer (S11 in the scripts), so that the site
and the offer never differ.

| Part | Swedish copy | English gloss |
|---|---|---|
| Headline | Priser | _Prices_ |
| Sub-line | Samma hemsida, tre sätt att betala. Ingen bindningstid i något av dem. Alla priser är exklusive moms. | _The same website, three ways to pay. No binding period in any of them. All prices exclude moms._ |
| **A. Start + månad** | Det vi rekommenderar. 4 900 kr i startavgift + 595 kr/mån. År 1: 12 040 kr. År 2: 7 140 kr. | _What we recommend. 4,900 kr start fee + 595 kr/month. Year 1: 12,040 kr. Year 2: 7,140 kr._ |
| **B. Bara månad** | För er som inte vill betala något i början. 0 kr i startavgift, 995 kr/mån. År 1: 11 940 kr. År 2: 11 940 kr. | _For those who don't want to pay anything at the start. No start fee, 995 kr/month. 11,940 kr a year._ |
| **C. Engångspris** | För er som hellre betalar en gång och äger sidan. 12 900 kr. Drift och support ingår i 12 månader. Därefter kan ni välja ett serviceavtal för 295 kr/mån. År 1: 12 900 kr. År 2: 3 540 kr med serviceavtal. | _For those who would rather pay once and own the site. 12,900 kr including 12 months of hosting and support, then an optional care plan at 295 kr/month. Year 1: 12,900 kr. Year 2: 3,540 kr with the care plan._ |
| Moms line | 25 % moms tillkommer på fakturan. Med moms: A 6 125 kr + 743,75 kr/mån · B 1 243,75 kr/mån · C 16 125 kr, serviceavtal 368,75 kr/mån. | _25 % moms is added on the invoice. Including moms: …_ |
| Included, heading | Det här ingår i alla tre | _This is included in all three_ |
| Included, list | En färdig hemsida: en lång sida eller upp till 5 sidor · Text på svenska – ni svarar på några korta frågor, vi skriver · Drift, SSL-certifikat och säkerhetskopior · Koppling till er .se-domän, som registreras i ert namn · Bokningsknapp, meny eller prislista, och öppettider · Kontaktformulär, ring-knapp och karta · Vi sätter upp eller ser över er företagsprofil på Google · Grunderna för att synas lokalt på Google. Vi lovar ingen viss placering – det kan ingen göra · Ändringar: ni mejlar eller sms:ar, vi gör ändringen. Upp till 60 minuter per månad ingår · Support på svenska och engelska | _A finished website: one long page or up to 5 pages · Swedish text … · Hosting, SSL certificate and backups · Connection of your .se domain, registered in your name · Booking button, menu or price list, opening hours · Contact form, call button and map · Set-up or review of your Google business profile · The basics for being found locally on Google; we promise no particular ranking, nobody can · Changes by email or text, up to 60 minutes a month · Support in Swedish and English_ |
| Extras, heading | Tillval – bara om ni vill | _Extras – only if you want them_ |
| Extras, list | Fotografering på plats: 1 900 kr · Engelsk version av sidan: 1 900 kr · Extra sida: 900 kr · Företagsmejl: 900 kr + kostnaden för brevlådan · Ändringar utöver de 60 minuterna: 750 kr per timme · Webbutik: egen offert | _On-site photo session · English version · Extra page · Business email, plus the mailbox cost · Changes beyond the 60 minutes, per hour · Webshop: separate quote_ |
| Yearly payment | Betalar ni ett år i förskott får ni två månader utan kostnad. Ni kan ändå säga upp; hela månader som inte har använts betalas tillbaka. | _Pay a year in advance and get two months free. You can still cancel; unused whole months are refunded._ |
| The six terms | The block "Villkoren i klartext", word for word as in section 4.8 | |
| Date | Prislistan gäller från [datum]. | _The price list applies from [date]._ |
| Closing | Frågor om priserna? Ring [telefonnummer] eller mejla [e-postadress]. | _Questions about the prices? Call … or email …_ |

Notes:

- The figures including moms are WSM's own arithmetic at 25 %, the rate stated in offer and
  pricing (unverified against Skatteverket). Showing both — Proposed (new) W-3 — helps the
  customers who cannot deduct moms.
- The yearly-payment line comes from the discount rules in offer and pricing, not from the decision
  log. Leave it out if the founders have not confirmed it.
- **The founding-customer offer (D-18) is not on the site** — Proposed (new) W-2. D-18 places it in
  meetings and written offers, and "the first five get half price" on a public page reads as the
  scarcity trick section 8 forbids.
- Do not write "inga dolda avgifter" (no hidden fees). Show the whole list and let it speak.
- Whether the yearly domain fee is inside the price is not settled (architecture, section 13). The
  page must say which before v1.
- The page prints cleanly on one sheet of A4. Owners print things and show them to someone.

### 4.3 Så funkar det (`/sa-funkar-det/`)

Headline: **Så funkar det** — sub-line: _"Från första förslaget till färdig hemsida – och vad som
händer sedan."_ (_From the first proposal to a finished website – and what happens after._)

| Step | Swedish copy | English gloss |
|---|---|---|
| 1 | **Vi gör ett förslag.** Vi tar fram ett förslag på hur er hemsida kan se ut och skickar det till er. Det kostar ingenting, och ni förbinder er inte till något. | _We make a proposal for what your website could look like and send it to you. It costs nothing and commits you to nothing._ |
| 2 | **Ni tittar i lugn och ro.** Gillar ni det ses vi en kvart, hos er eller på video. Gillar ni det inte räcker det att säga nej. | _You look at it in your own time. If you like it we meet for fifteen minutes, at your place or on video. If you don't, a no is enough._ |
| 3 | **Ni får en skriftlig offert.** Vad som ingår, vad det kostar och villkoren – allt på mejl. Inget gäller förrän ni har svarat ja skriftligt. | _You get a written offer: what is included, what it costs and the terms, by email. Nothing counts until you have answered yes in writing._ |
| 4 | **Vi bygger klart.** Ni svarar på några korta frågor och skickar logotyp och bilder om ni har. Vi skriver texten och bygger sidan. | _We finish the build. You answer a few short questions and send a logo and pictures if you have them. We write the text and build the site._ |
| 5 | **Ni godkänner.** Ni ser den färdiga sidan på en privat länk. Fakturan kommer först när ni har godkänt den. | _You approve. You see the finished site on a private link. The invoice comes only when you have approved it._ |
| 6 | **Sidan läggs ut.** Vi kopplar sidan till er domän, som registreras i ert namn. Vårt mål är fem arbetsdagar från ert ja till färdig sida, om vi får underlaget i tid. | _The site goes live. We connect it to your domain, which is registered in your name. Our aim is five working days from your yes to a finished site, if we get the material in time._ |
| 7 | **Vi sköter den.** Ni mejlar eller sms:ar när något ska ändras, så gör vi det. Upp till 60 minuter per månad ingår. | _We look after it. You email or text when something needs changing and we do it. Up to 60 minutes a month is included._ |

The five-working-day sentence is a stated aim, not a guarantee — Proposed (new) W-7. It comes from
the plan's milestone M3. Remove it if the founders do not want a number in public.

### 4.4 Om oss (`/om-oss/`)

| Part | Swedish copy | English gloss |
|---|---|---|
| Headline | Vi som är WSM | _We who are WSM_ |
| Who | Vi heter [Förnamn Efternamn] och [Förnamn Efternamn]. Vi bor i Tyresö och bygger hemsidor åt företag här och i närheten. En av oss är utvecklare. Vi gör allt själva: hör av oss, träffar er, bygger sidan och sköter den efteråt. | _We are [Name] and [Name]. We live in Tyresö and build websites for businesses here and nearby. One of us is a developer. We do everything ourselves: get in touch, meet you, build the site and look after it afterwards._ |
| Why this way | Många företagare har blivit uppringda av säljare som lovar mycket och binder upp dem i flera år. Vi gör tvärtom. Ni ser förslaget först, priserna står här på sidan, och ni kan säga upp när ni vill. | _Many business owners have been called by sellers who promise a lot and tie them up for years. We do the opposite. You see the proposal first, the prices are here on the site, and you can cancel whenever you like._ |
| We are new | WSM startade [månad och år]. Vi har inga kundexempel att visa än. Därför är exemplen på sidan konceptdesigner för påhittade företag, och det står vid varje exempel. | _WSM started in [month and year]. We have no customer examples to show yet. So the examples on the site are concept designs for invented businesses, and each one says so._ |
| Photographs | One of each founder, and one of both together, taken in Tyresö. Caption: full name and what each does | |
| Company details | **Företagsuppgifter.** [Bolagsnamn] · Org.nr [org.nr] · Godkänd för F-skatt · Momsreg.nr [nummer] · [Gatuadress], [postnummer] Tyresö · [telefonnummer] · [e-postadress] | _Company details: name, organisation number, approved for F-skatt, VAT number, address, phone, email._ |
| Before registration | Bolaget är nytt och håller på att registreras. Organisationsnumret läggs upp här så fort det är klart. Fram till dess får ni gärna träffa oss på plats. | _The company is new and is being registered. The organisation number will be posted here as soon as that is done. Until then you are welcome to meet us in person._ |
| Closing | Vill ni hellre ses? Vi kommer förbi. Ring [telefonnummer]. | _Would you rather meet? We'll come by. Call …_ |

Rules: "Godkänd för F-skatt" and the organisation number appear only when true. Never show a
number that does not exist yet. Which details the law requires a business website to show is for
the [compliance checklist](../company/compliance-checklist.md) (unverified).

### 4.5 Exempel (`/exempel/`)

| Part | Swedish copy | English gloss |
|---|---|---|
| Headline | Exempel | _Examples_ |
| Intro | Vi är nya och har inga kunder att visa upp än. Därför visar vi konceptdesigner: hemsidor som vi har byggt för påhittade företag, så att ni ser hur vi jobbar. När våra första kunder har sagt ja till att visas lägger vi upp dem här. | _We are new and have no customers to show yet. So we show concept designs: websites we have built for invented businesses, so that you can see how we work. When our first customers have agreed to be shown, we will add them here._ |
| Label on every card | Konceptdesign – påhittat företag | _Concept design – invented business_ |
| Card text | What the design shows, in one line. For example: "Frisör: prislista, öppettider och en knapp till bokningen." | _Hair salon: price list, opening hours and a button to the booking page._ |
| Card button | Öppna konceptsidan | _Open the concept site_ |
| Closing | Vill ni se hur er sida skulle kunna se ut? Hör av er, så gör vi ett förslag. Det kostar ingenting. | _Would you like to see what your site could look like? Get in touch and we'll make a proposal. It costs nothing._ |

The rules for concept designs are in section 6.

### 4.6 Vanliga frågor (`/vanliga-fragor/`)

The FAQ answers the fears directly, in the owner's own words. The first answer mirrors script S3.

**About the call**

| Question | Answer | English gloss |
|---|---|---|
| Är det här en bluff? | Nej. Men frågan är rimlig – det finns oseriösa företag som ringer om hemsidor. Så här jobbar vi: Ni bestämmer ingenting i telefon. Ni får allt på mejl – förslaget, priserna och villkoren. Det finns ingen bindningstid. Domänen står i ert namn, inte i vårt. Ingen faktura skickas förrän ni har sett designen och godkänt den skriftligt. | _Is this a scam? No. But the question is reasonable – there are dishonest companies that call about websites. This is how we work: you decide nothing on the phone; you get everything by email; there is no binding period; the domain is in your name, not ours; no invoice is sent until you have seen the design and approved it in writing._ |
| Måste vi bestämma oss direkt? | Nej. Vi ber aldrig om ett ja i telefon, och inget erbjudande går ut i dag. Myndigheternas råd är att aldrig bestämma sig medan säljaren är kvar i luren och att kräva skriftliga villkor. Det tycker vi också. | _Do we have to decide right away? No. We never ask for a yes on the phone, and no offer expires today. The authorities' advice is never to decide while the seller is on the line and to demand written terms. We agree._ |
| Varför kontaktar ni just oss? | Vi letar efter företag i Tyresö med omnejd som saknar hemsida eller har en som är svår att använda i mobilen. Då gör vi ett förslag och hör av oss. Är det inte intressant räcker det att säga nej. | _Why are you contacting us? We look for businesses in and around Tyresö that have no website or one that is hard to use on a phone. Then we make a proposal and get in touch. If it is not of interest, a no is enough._ |
| Var har ni fått våra uppgifter ifrån? | Från [källa]. Vi använder bara uppgifter som företaget självt har gjort offentliga. | _Where did you get our details? From [source]. We use only details the business itself has made public._ |
| Vi vill inte bli kontaktade igen. Hur gör vi? | Säg till, i telefon eller på [e-postadress]. Då stryker vi er från vår lista samma dag och hör inte av oss igen. | _We don't want to be contacted again. Tell us, by phone or at [email]. We take you off our list the same day and do not contact you again._ |

**Price and terms**

| Question | Answer | English gloss |
|---|---|---|
| Vad kostar det? | Ungefär en tusenlapp i månaden första året, exklusive moms. Det finns tre sätt att betala, och alla står på sidan Priser. | _About a thousand kronor a month in the first year, excluding moms. There are three ways to pay; all are on the Prices page._ |
| Tillkommer det något? | Moms på 25 %. Tillval som fotografering eller en engelsk version kostar extra, och priserna står i prislistan. Vill ni ha fler ändringar än de 60 minuter som ingår per månad säger vi vad det kostar innan vi gör något. | _Is anything added? Moms at 25 %. Extras such as a photo session or an English version cost extra, and the prices are in the price list. If you want more changes than the 60 minutes included each month, we tell you the cost before we do anything._ |
| Finns det någon bindningstid? | Nej. Ni kan säga upp när som helst med ett mejl. Tjänsten löper månaden ut – den månad ni redan har betalat. | _Is there a binding period? No. Cancel any time by email. The service runs to the end of the month you have already paid for._ |
| När kommer fakturan? | Först när ni har sett och godkänt den färdiga designen. Månadsavgiften faktureras sedan i förskott. | _When does the invoice come? Only when you have seen and approved the finished design. The monthly fee is then invoiced in advance._ |
| Vad händer om vi inte betalar en faktura? | Då skickar vi först en påminnelse och sedan en skriftlig varning. 30 dagar efter förfallodagen tas sidan tillfälligt ner, och efter 60 dagar stängs den. Domänen och er mejl rör vi aldrig. | _What if we don't pay an invoice? First a reminder, then a written warning. 30 days after the due date the site is taken down temporarily, and after 60 days it is closed. We never touch the domain or your email._ |

**Ownership and leaving**

| Question | Answer | English gloss |
|---|---|---|
| Vem äger domänen? | Ni. Domänen registreras i ert namn. Vi håller aldrig kvar en domän eller en mejladress. | _Who owns the domain? You do. It is registered in your name. We never hold on to a domain or an email address._ |
| Vem äger hemsidan? | Med engångspriset (C) äger ni sidan. Med A eller B äger vi design och kod så länge abonnemanget löper, men ni kan när som helst köpa loss sidan för 12 900 kr minus den startavgift ni har betalat. Efter 24 betalda månader får ni den utan kostnad om ni ber om det. Texter och bilder som ni har lämnat till oss är alltid era. | _Who owns the website? With the one-off price (C) you own it. With A or B we own the design and code while the subscription runs, but you can buy the site out at any time for 12,900 kr minus the start fee you have paid. After 24 paid months you get it free on request. Texts and pictures you have given us are always yours._ |
| Vad händer med sidan om vi säger upp? | Med A eller B stängs sidan när den betalda månaden är slut. Vill ni ta med er sidan kan ni köpa loss den. Med engångspriset (C) är sidan redan er. Domänen är alltid er och ligger kvar i ert namn. | _What happens to the site if we cancel? With A or B the site closes when the paid month ends. If you want to take it with you, you can buy it out. With the one-off price (C) the site is already yours. The domain is always yours and stays in your name._ |
| Ni är ett nytt företag. Vad händer om ni lägger ner? | Domänen står i ert namn, så den påverkas inte. Om vi skulle lägga ner får ni er hemsida som färdiga filer, så att en annan leverantör kan ta över. | _You are a new company. What if you close down? The domain is in your name, so it is not affected. If we were to close, you get your website as finished files so that another supplier can take over._ |

**The website itself**

| Question | Answer | English gloss |
|---|---|---|
| Kan vi ändra på sidan själva? | Nej, och det är meningen att ni ska slippa. Ni mejlar eller sms:ar vad som ska ändras, så gör vi det. Upp till 60 minuter per månad ingår. | _Can we change the site ourselves? No, and the point is that you don't have to. You email or text what should change and we do it. Up to 60 minutes a month is included._ |
| Vi har redan bokning hos Bokadirekt. Måste vi byta? | Nej. Hemsidan får en knapp som går till den bokning ni redan har. Samma sak gäller om ni tar emot beställningar via Foodora eller Wolt. | _We already use Bokadirekt for booking. Do we have to switch? No. The site gets a button that goes to the booking you already have. The same applies if you take orders through Foodora or Wolt._ |
| Lovar ni att vi hamnar högst upp på Google? | Nej. Det kan ingen lova, och den som gör det ska man vara försiktig med. Vi gör grunderna rätt: en snabb sida, rätt företagsuppgifter och en företagsprofil på Google som stämmer. | _Do you promise we'll be at the top of Google? No. Nobody can promise that, and be careful with anyone who does. We get the basics right: a fast site, correct business details and an accurate Google business profile._ |
| Har ni några kunder vi kan prata med? | Inte än. Vi är nya, och det säger vi som det är. Exemplen på sidan är konceptdesigner för påhittade företag. När våra första kunder har sagt ja till att visas lägger vi upp dem här. | _Do you have customers we can talk to? Not yet. We are new, and we say so. The examples on the site are concept designs for invented businesses. When our first customers have agreed to be shown, we will add them here._ |
| Gör ni webbutiker? | Ja, men det är ett eget projekt med en egen offert. En webbutik bygger vi alltid på en färdig butiksplattform. | _Do you build webshops? Yes, but as a separate project with its own quote. We always build a webshop on a ready-made shop platform._ |
| Använder ni AI? | Ja. Vi använder AI-verktyg när vi kodar, och det är en anledning till att vi kan hålla priset nere. En av oss är utvecklare, och en människa går igenom allt innan det läggs ut. Texter och uppgifter stämmer vi alltid av med er. | _Do you use AI? Yes. We use AI tools when we code, which is one reason we can keep the price down. One of us is a developer, and a person checks everything before it goes live. We always confirm texts and facts with you._ |
| Kan vi träffas? | Ja. Vi bor i Tyresö och kommer gärna förbi. | _Can we meet? Yes. We live in Tyresö and are happy to come by._ |
| Använder den här webbplatsen kakor? | Nej, inga kakor för reklam eller spårning. Därför finns det ingen kakruta att klicka bort. | _Does this website use cookies? No, none for advertising or tracking. That is why there is no cookie box to click away._ |

Notes on the FAQ:

- **"Var har ni fått våra uppgifter ifrån?"** cannot be published until the lead list's source is
  documented (open question Q-03). The answer must be true and specific.
- **"Vad händer om ni lägger ner?"** is a new promise — Proposed (new) W-8. It costs little on a
  static stack (architecture, section 9) but it must also be in the customer agreement.
- **"Använder ni AI?"** is Proposed (new) W-9. The founders decide whether to say it; if the
  question is on the page, the answer must be this honest.
- **"Myndigheternas råd"** refers to the advice from PTS and Internetstiftelsen reported in R09
  section 6. Name the two organisations in the answer once the exact pages have been read and can
  be linked.
- The answer on unpaid invoices and the answers on ownership restate D-09 to D-12, which are
  Proposed and waiting for a legal check. Change the FAQ the same day those change.
- Not decided anywhere yet: what happens to the hosting of a plan C site when the 12 included
  months end and the customer does not take the care plan. The FAQ says nothing about it until the
  founders have decided (section 13).
- The MVP carries five of these: the scam question, the binding period, who owns the domain, when
  the invoice comes, and whether there are customers to talk to.

### 4.7 Kontakt (`/kontakt/`)

| Part | Swedish copy | English gloss |
|---|---|---|
| Headline | Kontakt | _Contact_ |
| Sub-line | Ring eller mejla. Vi svarar samma arbetsdag. | _Call or email. We answer the same working day._ |
| Phone | Ring [telefonnummer]. Vardagar [tider]. Det är också från det numret vi ringer. | _Call … Weekdays [hours]. That is also the number we call from._ |
| Email | [e-postadress] | |
| Book a call | **Boka ett samtal på 15 minuter.** Föreslå en tid som passar er, så bekräftar vi på mejl. | _Book a 15-minute call. Suggest a time that suits you and we confirm by email._ |
| Meet | Vi finns i Tyresö och kommer gärna förbi. | _We are in Tyresö and are happy to come by._ |
| Form fields | Ditt namn · Företag · Telefon eller e-post · Vad vill du veta? · **Skicka** | _Your name · Business · Phone or email · What would you like to know? · Send_ |
| Under the form | Vi använder dina uppgifter bara för att svara dig. Läs mer i vår integritetspolicy. | _We use your details only to answer you. Read more in our privacy policy._ |
| Opt-out | **Vill ni inte bli kontaktade av oss?** Skriv det här eller mejla [e-postadress], så stryker vi er från vår lista samma dag. | _Don't want to be contacted by us? Write it here or email …, and we take you off our list the same day._ |
| Company details | The same block as on Om oss | |

The printed number is the number WSM calls from, written the way people type it into a search box.
An owner who searches the number that just called should land here — Proposed (new) W-4.

### 4.8 Villkor (`/villkor/`)

Headline: **Villkor** — intro: _"Här är villkoren i klartext. De fullständiga avtalsvillkoren får
ni tillsammans med offerten, innan ni svarar ja."_ (_Here are the terms in plain language. You get
the full contract terms with the offer, before you answer yes._)

The six terms, word for word as in the written offer (S11). They restate D-08 to D-12:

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

_1. No binding period; cancel any time by email; the service runs to the end of the month already
paid. 2. You see the design before you pay; the start fee or one-off price is invoiced only when
you have approved the design, before the site goes live on your domain; the monthly fee is invoiced
in advance. 3. The domain is always yours, registered in your name; we never hold on to a domain or
an email address. 4. If invoices are not paid we send a reminder, then a written warning; 30 days
after the due date the site is taken down temporarily, and after 60 days it is closed. 5. Leaving
with the site: with the one-off price you own it; with A or B you can buy it out at any time for
12,900 kr minus the start fee you have paid, and after 24 paid months you get it free on request.
6. Always in writing: nothing said on the phone counts until you have the offer by email and have
answered yes in writing._

Below the six points: _"Villkoren gäller från [datum]."_ (_The terms apply from [date]._)

Rules — Proposed (new) W-10:

- The six points are published from the MVP. The full contract terms are published on this page
  only after the legal review of the
  [customer terms outline](../company/customer-terms-outline.md). Until then the intro sentence
  above is the honest position.
- The wording is stored once in the code and used on Hem, Priser, Villkor and in the offer email,
  so the four can never differ.
- When a term changes, the date changes and the earlier version stays reachable from the page.
- On the English page, a line says that the Swedish version applies if the two differ (for the
  legal review to confirm — unverified).

### 4.9 Integritetspolicy (`/integritetspolicy/`)

Short and plain. The legal content comes from the
[compliance checklist](../company/compliance-checklist.md); the points below are the outline, and
what the law requires of each is (unverified).

| Heading | What it says |
|---|---|
| Vilka vi är | Who is responsible for the data: the company, with organisation number and contact details. Who that is before the company is registered must be settled first (unverified) |
| Vilka uppgifter vi har, och varifrån | Messages sent through the form. Contact details of businesses we approach, and where they come from. Details of customers |
| Varför vi har dem | To answer, to make an offer, to deliver and invoice the service |
| Hur länge | A period for each kind, matching the retention rule in the playbook |
| Vilka som hjälper oss | The suppliers that process data for WSM: hosting, email, bookkeeping |
| Era rättigheter | How to see, correct or remove data, and how to stop being contacted: one email is enough |
| Kakor | That the site uses none for advertising or tracking |
| Klagomål | That a complaint can be made to the data protection authority, IMY (unverified) |

Two lines to include in plain words: _"Vi säljer aldrig uppgifter vidare."_ (_We never sell data
on._) and _"Vill ni inte att vi kontaktar er räcker det att säga till."_ (_If you don't want us to
contact you, telling us is enough._)

---

## 5. Trust elements

Each one answers a specific warning owners have heard (D-24; R09 section 6; R08 section B).

| Element | Where | Rule |
|---|---|---|
| The founders' real names | Hem, Om oss, footer, every email | First name and surname, the same as said on the phone |
| The founders' real photographs | Hem (small), Om oss (large) | Real, recent, taken in Tyresö. Never stock, never generated. Both founders agree in writing to their picture being used |
| Tyresö | Headline or sub-line, footer, Om oss, Kontakt | A real postal address in the footer. Which address to publish is a question for the founders (section 13) |
| Organisation number | Footer, Om oss, Kontakt | Shown from the day it exists. Before that, the line in section 4.4. Never invented |
| "Godkänd för F-skatt" | Om oss, footer | Only once it is true |
| Published prices | Priser; summary on Hem | The whole list, including extras (D-19) |
| The six plain-language terms | Villkor, Priser; summary on Hem | Word for word, dated |
| An FAQ that names the fear | Vanliga frågor; five on Hem in the MVP | "Är det här en bluff?" is the first question |
| A number that is answered | Header on every page | The same number WSM calls from |
| An address on WSM's own domain | Kontakt, footer | Never a free-mail address |
| No pressure | "Har vi ringt er?" block; FAQ | Nothing on the site asks for a decision |
| A way to be left alone | Kontakt, FAQ, Integritetspolicy | Same-day removal from the list |
| Honest newness | Om oss, Exempel, FAQ | "Vi är nya" is said once, plainly, without apology |

Later, as they become true: real customer examples with the customer's written consent (D-18); a
link to WSM's own Google reviews; the year the company was registered.

---

## 6. Showing examples before there are customers

WSM has no customers yet. The site shows **concept designs for invented businesses, clearly
labelled**. It never shows invented customers, testimonials, logos, review stars or numbers
(CLAUDE.md rule 6).

Rules — Proposed (new) W-5:

1. **Three concepts, one per starter kit** (D-39): a salon or barber, a restaurant or café, a
   tradesperson. They are built with the real kits, so they are also the kits' test sites.
2. **The label appears in three places:** on the card on Exempel, as a fixed ribbon on every page
   of the concept site, and at the start of its page title. The text is always _"Konceptdesign –
   påhittat företag"_.
3. **The business is invented, and visibly so on inspection.** The name is checked against a web
   search and a company register for the Stockholm area, and the date of the check is noted.
   Whether an invented name can still conflict with a registered company name or trademark is
   (unverified). The street address does not exist. Phone numbers come from the series reserved for
   fiction (unverified — confirm with PTS). Email addresses use a reserved example domain.
4. **Nothing on a concept site claims a history:** no founding year, no awards, no staff names, no
   reviews, no "över 500 nöjda kunder".
5. **Pictures** are WSM's own or licensed for commercial use, with the licence recorded. No
   recognisable person without consent (unverified). No generated picture is presented as a
   photograph of a real place or person.
6. **Booking and ordering buttons lead to a short explanation**, not to a real service: _"På en
   riktig hemsida går den här knappen till er bokning, till exempel hos Bokadirekt."_ (_On a real
   website this button goes to your booking page, for example at Bokadirekt._)
7. **Concept sites are never indexed** and live on addresses such as
   `<namn>.koncept.<wsm-domän>`, with the status `concept` (architecture, section 3).
8. **The words never imply a customer.** Not "våra kunder", "case", "referenser" or "vi har
   hjälpt". Always "konceptdesign" and "så här kan det se ut".
9. **A design made for a prospect is never an example.** Only customers who have agreed in writing
   are shown (D-18, playbook section 3).

When real customers exist, Exempel gets a second group above the concepts, labelled
_"Kundexempel"_ (_Customer examples_), each with a link to the live site and one line on what WSM
did. The concepts stay, still labelled. A result figure is shown only if the customer supplied it
and agreed to it.

---

## 7. Calls to action

| Order | Action | Text | How it works |
|---|---|---|---|
| 1 | Phone | Ring [telefonnummer] | A call link. In the header on every page and in every closing block |
| 2 | Email | Mejla oss | A mail link to the shared mailbox, and the form on Kontakt |
| 3 | A 15-minute call | Boka ett samtal på 15 minuter | MVP and v1: a "suggest a time" field or mail link; WSM confirms by email — Proposed (new) W-6. A scheduling tool is added only if the volume justifies it, and then as a link, not an embedded script. The call follows the meeting agenda S13 |

Supporting links: _"Se priserna"_, _"Se exempel"_, _"Så funkar det"_.

Rules:

- Every page ends with the same closing block: the three actions and the line _"Vi svarar samma
  arbetsdag."_ — Proposed (new) W-11; the founders set the answering hours.
- No pop-up, no chat window, no newsletter sign-up, no form with more than four fields.
- No action asks for a decision. The strongest request on the site is "hör av er".

---

## 8. What must not be on the site

| Never | Why |
|---|---|
| Promises about Google rankings, numbers of new customers or revenue | Nobody can keep them; it is what the warnings describe (playbook, working rule 6) |
| Stock photographs of a "team", or generated faces | The first question is whether WSM is real |
| Countdown timers, "erbjudandet gäller bara i dag", "bara 3 platser kvar" | Invented urgency is the scam pattern (R09 section 6) |
| "Gratis hemsida", "vi behöver referenskunder", "ni har blivit utvalda" | The textbook scam opening (D-18, R09 section 6) |
| Invented customers, testimonials, logos, star ratings, "X nöjda kunder" | Dishonest; the marketing rules on this are (unverified), the principle is not |
| "Vi samarbetar med Google", partner badges, award or security seals WSM has not earned | The same |
| Hidden prices, "kontakta oss för pris", "från"-prices that are not the real price | D-19 |
| Superlatives: "fantastisk", "unik", "marknadens bästa", "vi brinner för" | Scripts rule; owners have heard them all |
| Pop-ups, exit pop-ups, chat robots, auto-playing video or sound | Pressure, and they slow the page |
| Advertising pixels, tag managers, third-party trackers, a cookie banner | Section 9; a site with nothing to consent to needs no banner |
| A design made for a prospect shown as an example | Playbook section 3 |
| An organisation number, F-skatt statement or founding year that is not true yet | Section 5 |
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
| Accessibility | WCAG 2.1 level AA as the working target: contrast, visible focus, labels on every form field, headings in order, text that survives 200 % zoom, call buttons at least 44 pixels high. Whether a law requires it of WSM is (unverified) |
| Cookies | No non-essential cookies and no third-party scripts, so no consent banner (that none is then required is unverified — compliance checklist). No analytics in the MVP; a cookieless counter later, only after that check — Proposed (new) W-12 |
| Fonts and pictures | Self-hosted fonts with å, ä, ö; pictures in modern formats with width and height set; real photographs of the founders, not larger than they need to be |
| Languages | Swedish at the root, English under `/en/` (D-38). Language attribute and alternate-language links on every page; a switch labelled "English" / "Svenska" |
| Forms | The shared forms function; a plain HTML form that works without JavaScript; simple spam checks; nothing stored |
| Search | A title and description per page; a sitemap; indexable from the first day; registered in Search Console at launch. Page titles carry "WSM" and "Tyresö", and Om oss carries both founders' names, so that a search for any of them finds the site |
| Link previews | A title, description and picture for previews, so that a link sent by text or email looks right on a phone |
| Structured data | WSM as a local service business: name, address, phone, area served. No ratings, no reviews |
| Email | Mailboxes on WSM's domain with sender authentication, as the playbook requires |
| One source for prices and terms | Prices, plan names and the six terms are stored once in the code and reused on every page and language — Proposed (new) W-10 |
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
| Date | Live by 22 December 2026, in time for the pilot batch (by 23 December 2026) | By 10 January 2027, before full-pace outreach starts on Monday 11 January 2027 | Phase 3, April–June 2027 |
| Milestone | M0 | M2 | — |
| Pages | `/` in Swedish with sections: headline, "Har vi ringt er?", the three cards, how it works in four steps, the three plans and what is included, the six terms, who we are with photographs, five FAQ answers, contact. Plus `/integritetspolicy/` | All nine pages in Swedish and in English | Pages per trade and per area |
| English | One condensed page at `/en/` — Proposed (new) W-13 | Full mirror | — |
| Examples | None, or one concept if a kit is ready. Never an empty "Exempel" page | Three concept designs, labelled | Real customer examples with consent; case descriptions with real figures |
| Contact | Phone and mail links | Form, "suggest a time" | Scheduling tool if needed |
| Company details | Names, Tyresö, phone, email; the "being registered" line unless the number exists | Organisation number and F-skatt as soon as they exist | — |
| Measurement | None | None, or cookieless after the check | A monthly look at which pages are read |

Pages per trade and per area ("Hemsida för frisör", "Hemsida för hantverkare", "Hemsida för
företag i Haninge") are for inbound search and come last. R08 found six to nine Swedish vendors
with a dedicated page for each of hair, trades and restaurants, so these pages will not rank by
existing. Each must carry something real: a customer example in that trade, prices, and an
explanation of the integrations that matter there. No copies of one text with the town swapped.

---

## 11. Acceptance checklist

### MVP (before the first pilot call)

- [ ] **The 10-second test.** Three people who have never heard of WSM each see the page on a
      phone for 10 seconds. Each can then say who is behind it, roughly what it costs and whether
      there is a binding period. If one cannot, the top of the page is rewritten.
- [ ] Both founders' full names and real photographs are on the page.
- [ ] "Tyresö" is visible without scrolling.
- [ ] The phone number is a call link, is answered, and is the number WSM calls from.
- [ ] The email address is on WSM's own domain and a test message to it arrives.
- [ ] The three plans show exactly the names and prices of D-07, with "exklusive moms".
- [ ] The six terms match the written offer (S11) word for word.
- [ ] No organisation number or F-skatt statement is shown unless it exists.
- [ ] The page contains none of the items in section 8.
- [ ] Mobile Lighthouse is 90 or more in all four categories.
- [ ] The page sets no cookies and loads nothing from a third party.
- [ ] The page is indexable, and the address is in both founders' email signatures.
- [ ] Both founders have read every Swedish sentence aloud and changed what did not sound like them.
- [ ] `/integritetspolicy/` exists and names who is responsible.

### v1 (before Monday 11 January 2027)

- [ ] All nine pages exist in Swedish and English, and each English page says the same as its
      Swedish page.
- [ ] Prices and terms come from one place in the code; changing a price there changes every page.
- [ ] Three concept designs are live, each labelled in three places, none indexable, none with an
      invented review, customer or history.
- [ ] Each invented business name has been checked, with the date noted.
- [ ] The FAQ has the scam question first, and no answer promises what the terms do not.
- [ ] The answer about where contact details come from is true and specific, or the question is
      left out.
- [ ] The contact form delivers a test message, and a message asking to be left alone leads to a
      do-not-contact entry the same day.
- [ ] Priser prints on one A4 sheet.
- [ ] Keyboard-only use, a screen reader on Hem, and 200 % zoom have each been tried once.
- [ ] Every page passes the CI gates in the architecture, section 6.
- [ ] The text of Villkor and Integritetspolicy has been through the same review as the customer
      terms.
- [ ] Someone outside WSM has read the whole site and marked every sentence that sounds like an
      advertisement. Those sentences are rewritten or removed.

---

## 12. New proposals in this document

None of these is in the decision log yet. Each stands as the working default until a founder
confirms or changes it.

| # | Proposal | Section |
|---|---|---|
| W-1 | The nine pages, their Swedish addresses and their English mirrors under `/en/` | 3 |
| W-2 | The founding-customer offer (D-18) is not published on the site | 4.2, 8 |
| W-3 | Prices are shown excluding moms, with the figures including moms beside them | 4.2 |
| W-4 | A "Har vi ringt er?" block on Hem; the number WSM calls from printed on the site; a visible way to be removed from the contact list | 4.1, 4.7 |
| W-5 | Three concept designs for invented businesses, labelled "Konceptdesign – påhittat företag" in three places, never indexed, with checked names and fictional contact details | 6 |
| W-6 | The 15-minute call is booked by suggesting a time; no scheduling tool until volume justifies it | 7 |
| W-7 | "Fem arbetsdagar" is published as an aim, not a guarantee | 4.3 |
| W-8 | A public promise that customers get their site as files if WSM closes down | 4.6 |
| W-9 | An FAQ answer that says openly that WSM codes with AI tools | 4.6 |
| W-10 | The six terms are published from the MVP, dated, stored once in the code; full contract terms are published only after legal review; the Swedish version applies | 4.8, 9 |
| W-11 | "Vi svarar samma arbetsdag" and published answering hours | 4.7, 7 |
| W-12 | No analytics in the MVP; cookieless measurement only after the consent question is answered | 9 |
| W-13 | The MVP includes one condensed English page; the full English mirror comes in v1 | 10 |

---

## 13. Questions for the founders

| # | Question | Needed for |
|---|---|---|
| 1 | Is the name WSM final, and which domain will the site use (Q-05)? | Everything; the MVP date |
| 2 | Will both of you publish your full names and photographs? | The first of the three questions |
| 3 | Which postal address is published: a home address, or another? | Footer, Om oss |
| 4 | Which phone number and mailbox do customers see, and during which hours is the phone answered (Q-11)? | Header, Kontakt |
| 5 | What may the site say about where contact details come from (Q-03)? | The FAQ |
| 6 | Do you want to say in public that you use AI tools (W-9)? | The FAQ |
| 7 | Will you promise the site as files if WSM closes (W-8)? | The FAQ and the customer agreement |
| 8 | Do you want "fem arbetsdagar" in public (W-7)? | Så funkar det |
| 9 | Is the yearly domain fee inside the price, and is the yearly-payment discount confirmed? | Priser |
| 10 | A plan C customer does not take the care plan after the 12 included months. Is the site handed over as files and taken down, or does it stay up? | The FAQ, Priser, the customer agreement |
| 11 | What is the one-sentence story of why you started this, in your own words? | Om oss |
