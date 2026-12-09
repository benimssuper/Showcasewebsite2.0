# The demo-first outbound model: evidence, pipeline and funnel maths

_Research snapshot: December 2026. Sweden-specific._

_Method and limits: 35 web searches (the full allowance), Swedish and English. Page loading is blocked in this environment, so every figure was read from a search-result extract of the cited page. Reddit could not be searched at all (the search tool is refused by reddit.com). Confidence labels: HIGH = authority or vendor's own page about its own product, MEDIUM = reputable independent publication, LOW = vendor blog, forum post or a single self-reported account. This is research, not legal advice. Statements marked "(unverified, from general knowledge)" were not confirmed by a search. The funnel assumptions in section 3 are ours, not measured._

## Key takeaways

- **Nobody publishes a trustworthy close rate for demo-first outreach.** One guide that reviewed the field says the same: none of the guides it read publishes reply or close rates [12]. What exists is a handful of self-reported reply rates that range from 1 reply in 35 e-mails [4] to "25 %" claimed by a founder selling a demo-generator tool [1].
- **The demo wins attention; it does not win the sale.** Every practitioner account found says the same two things: the build is no longer the bottleneck (10-15 minutes with AI [2]), and the close still needs a phone call or meeting with the right, well-chosen business [3][10].
- **The only Swedish first-hand account found is a warning.** A Swede who quit his job in 2026 to sell websites to local businesses reports two paying sites at 600 SEK a month each and concludes that most small businesses he pitched did not need a website [7][8] (LOW, one person).
- **A free sketch is already normal in Sweden, but on request.** Seven Swedish agencies advertise a free sketch or design proposal, one with a live link and one "visible within 72 hours" [34]-[40]. Sending one unasked is the part that is not documented here.
- **Photos are the legal trap.** Swedish case law (PMÖD 2019:27) says Instagram's terms give a third party no right to reuse a photo; the man who put the photo on his website was fined (confirmed in the fact-check) [43]. PRV adds that a photograph is protected even when it is not an original work (*upphovsrättslagen* 49 a §). A logo is a trademark matter (*varumärkeslagen* 1 kap. 10 §) [46]. Names, addresses and opening hours are the safe material.
- **On our numbers the demo ladder in D-20 is right, and "a live demo for everyone" is not.** Building a live demo for every prospect roughly doubles the time per approach; it pays only if it lifts the close rate from 3 % to more than about 5.3 % (our calculation, section 3).
- **Ask-first costs about the same hours per order as the ladder but burns twice as many prospects.** In a pool as small as Tyresö, prospects are the scarce resource, so the ladder fits; in Stockholm, time is the scarce resource and ask-first becomes competitive.

## 1. What people who do this report

### 1.1 First-hand accounts

| Who, where, when | What they did | Numbers reported | Price | Conf. | Src |
|---|---|---|---|---|---|
| Founder of a demo-generator tool (ClaimSite), about March 2026 | Tool pulls photos, reviews and hours from Google Maps for businesses with no site, generates a live demo in about 90 seconds, then cold e-mail with the link | Reply rate "from about 2 % to 25 %". No sample size, no close rate | Not stated | LOW (sells the tool) | [1] |
| Developer (R. Cwynar), 2026 | AI-built static redesign for businesses with outdated sites, hosted free on GitHub Pages; link sent with almost no text; tracking parameter per prospect | 10-15 minutes per redesign; cold e-mail "roughly 5 %"; calls that refer to the redesign do "much better" (no figure); a prospect who opens the redesign five times in two days is treated as warm; "closing still takes a phone call" | Not stated | LOW | [2][3] |
| Solo builder (ViraBuilds), Europe, December 2026 | Free one-page preview first, then an offer; 35 e-mails in batches of 5 a day | 1 bounce, 1 reply (a small beauty business), 33 silent | 25 USD one-off | LOW (honest, tiny sample) | [4][5] |
| 12-year-old solo developer, 2026 | Direct messages offering a site | "Most messages weren't even seen"; one reply, offered a free sample; sale unknown | Not stated | LOW | [6] |
| Swede (Felix), 2026 | Quit his job to sell Framer-built sites to local businesses; first e-mailed 15 businesses asking if a website mattered | 8-10 of 15 said a website was important; two paying sites; later: "most small businesses I pitched didn't need a website"; says of all the people selling websites and AI now, "I'd be skeptical too" | 600 SEK a month per site (moms not stated) | LOW | [7][8] |
| US freelancer guide (CodeStitch), about 2022 | "Thousands" of cold calls across the US, no demo | No calls-per-sale figure in the extract | 0 USD down + 150 USD a month, edits and hosting included | LOW, old | [9] |
| Builder testing a platform's AI site generator for a week, 2026 | Demo sites for real prospects | "Worked on attention and failed on volume"; output not production-ready; "a great demo sent to the wrong business is still ignored" | - | LOW (attribution to this page is our reading of the extract) | [10] |
| Vendor planning figure (Skip the Pitch) | Lead with a live demo | "3-4 replies per 10 personalised demos a week" as a planning estimate, not a result | - | LOW (sells the tool) | [13] |

No account found gives the full chain from prospects contacted to paid orders. "Demo-view rate" was not reported by anyone.

### 1.2 Benchmarks to anchor the guesses

| Metric | Figure | Age | Conf. | Src |
|---|---|---|---|---|
| Cold call that ends in a booked meeting, B2B average | 4.82 % (2024) and 2.3 % (2025), both found in Cognism's own material in the fact-check. 2.7 % (2026) (unverified: not found; Cognism's 2026 report gives answer rates instead). About three attempts to reach a person | 2025-2026 | MEDIUM (vendor report on third-party dial data) | [20] |
| Cold e-mail reply rate, all B2B | 3.43 % average, 5.5 % top quartile, over 10 % "elite" (Instantly); median 0.74 %, top 5 % at 3.85 % (Smartlead, 850 million e-mails); 0.45 % under a strict definition (Belkins) | 2026 reports | MEDIUM (vendors; definitions differ) | [21][22][23] |
| Small campaigns | Under 50 recipients: 5.8 %; over 500: 2.1 % | 2025 data | LOW-MEDIUM (secondary quote of Belkins) | [23] |
| Local small businesses | "3 % may be excellent in enterprise SaaS but mediocre in a local-services campaign" (qualitative) | 2026 | LOW | [26] |
| Web-design outreach | 3-6 % baseline, 8-12 % target | Undated | LOW | [19] |
| Personalised video | 10-16 % reply against a 4.1 % average; 3-8 minutes to record a 45-60 second video; Loom's Intercom case: +19 % replies | 2025-2026 | LOW (vendors) | [17][18] |
| Freelancers' cold e-mail to paying client | About 2 % | 2026 | LOW | [27] |
| Share of replies that come from follow-ups | 42 % (Woodpecker, Instantly) to 58.6 % (Belkins). Sequences of 4-7 steps: 8.3 % reply against 4.1 % with no follow-up. 48 % of senders never follow up | 2025-2026 | MEDIUM | [21][24][25] |

A Swedish sales-blog extract put cold calls that lead to a booked meeting at about 2 %; the page could not be identified from the extract (LOW, unverified).

### 1.3 Failure modes found

| Failure | Evidence | Src |
|---|---|---|
| Silence. The demo is never opened | 33 of 35 no reply; "most messages weren't even seen" | [4][6] |
| Wrong target | Targeting, not the build, is named as the bottleneck; one tool vendor's own check of 460 businesses in 6 towns found only 85 (18 %) with a gap an owner can see | [10][11] |
| Looks like a scam | Guides written for owners describe unsolicited "your website has a problem" e-mails and fake web-designer e-mails as scam patterns | [32][33] |
| AI invents facts | Invented services, fake reviews and wrong opening hours are named as a delivery risk | [14] |
| Spam marking | Demo outreach "at scale with zero personalisation" gets marked as spam fast | [13] |
| Using their name, photos and reviews | One playbook advises against it and recommends a clearly labelled example for a fictional business in the same trade | [15] |
| Spec work as such | Agencies' objections: unpaid concepts cost time taken from paying clients and can be handed to a cheaper supplier to execute; AIGA's old position was never to design on spec | [29][30][31] |
| A tool that built demos first added an ask-first mode | A pull request titled "pitch-first mode (text pitch now, demo build after the owner replies)" | [16] |

Owners calling a demo "creepy", or copyright complaints from owners: **not found**. Two searches returned no such account. That is absence of evidence, not evidence that it does not happen.

### 1.4 Sweden: the free sketch is normal, on request

| Agency | Offer on its own page | Src |
|---|---|---|
| Strand Digital (Göteborg) | Free sketch as a real link to the new start page; no binding | [34] |
| Getonnet | Free tailored design proposal, no obligation; editable files, revision rounds and usage rights are not included in the free step | [35] |
| Infront Webb | Free design sketch of an upgraded version of the owner's site | [36] |
| Vamonos (Stockholm) | Free sketch within three working days after a short call; service from 1,795 kr a month (moms not stated) | [37] |
| Norra Studio (Malmö) | Free sketch and an AI sketch tool; 0 kr until the design is approved | [38] |
| 123webpage | "See it free first, decide later"; new version usually visible within 72 hours; one revision round | [39] |
| Sunbird | Free sketch | [40] |
| Webagent (Norway) | Free clickable sketch in three working days; site finished before first payment | [41] |

All HIGH for "the offer exists", vendor pages, read December 2026. The lesson from Getonnet is worth copying: say in writing that the free proposal carries no usage rights.

## 2. The pipeline

### 2.1 Prospect selection

Scores are our proposal. The signals come from the accounts above [3][10][11] and from R09 and R11.

| Signal | Why | Score |
|---|---|---|
| No website on the Google profile, or the "website" is a Facebook, Instagram or booking-platform page | The gap is visible to the owner | +3 |
| Dead, expired or "not secure" site | Same, and urgent | +3 |
| Site not usable on a phone, or clearly old | Visible in a side-by-side screenshot | +2 |
| Google rating 4.5 or higher with 20 or more reviews | The business is alive and cares; reputation is not reflected online | +2 |
| Already on a booking platform (Bokadirekt and similar) | Easy to link; owner already pays for digital tools | +1 |
| Registered in the last 12 months | Needs a site now, but about a quarter of new firms are gone within three years (R09) | +1, start fee required |
| Chain, franchise, or a decent site already | No visible gap | Skip |
| Says they are bound to a directory or agency contract | Cannot switch yet | Park with a date |

Legal form decides the channel, not the score: e-mail only to AB/HB; sole traders by phone (D-25, R11). At an AB or HB, write to the company's general address; whether a named person's work address needs prior consent is unsettled (fact-check, R13).

### 2.2 What may be used in an unsolicited demo

| Material | Position | Safer alternative | Conf. | Src |
|---|---|---|---|---|
| Name, address, phone, opening hours, list of services and prices | Facts; not protected as such (unverified, from general knowledge). A sole trader's name and mobile number are personal data (R11) | Use them; keep the page private; delete on request | LOW | - |
| Photos from their Instagram, Facebook or Google profile | Not allowed without the rights holder's consent. PMÖD 2019:27 (case B 10527-18, 25 October 2019): a man was sentenced to day-fines for publishing another person's photograph on his website, and Instagram's terms gave third parties no right to use it (confirmed in the fact-check). Damages of 1,000 kr as reasonable compensation (unverified: not in the extract read). PRV: a photograph is protected for 50 years even if it is not an original work (*upphovsrättslagen* 49 a §), and a picture of an identifiable person used in advertising also needs that person's consent. The company whose site shows the picture is the one that pays. Maximum penalty for copyright crime is two years (unverified). The rights holder is often a photographer or a customer, not the business | Placeholders marked "*exempelbild*"; licensed stock; a photo of the shop front taken by a founder (unverified that this is free of issues) | HIGH (case), MEDIUM (commentary) | [42][43][44][45] |
| Photos uploaded to Google by customers | Google's terms: content may not be used without the owner's permission; profiles mix owner photos and other people's | Do not use | HIGH | [49][50][51] |
| Logo | Without the holder's permission nobody else may use, in the course of trade, a sign for goods or services that is identical or confusingly similar to the trademark (*varumärkeslagen* 1 kap. 10 §; statute text read in the fact-check). The protection requires registration or that the mark is established on the market. Sanctions in 8 kap. (not read). A logo can also be protected by copyright (not checked). Showing a business its own logo in a private proposal is a small practical risk, but it is not a right | Set the business name in a typeface; ask for the logo file after a yes | MEDIUM (statute text read; how it applies to a private proposal is our judgement) | [46][47][48] |
| Google review texts | Written by the reviewers; same Google rule as above | A placeholder block "*Här visas era Google-omdömen*"; quote nothing | MEDIUM | [51] |
| Invented text | AI-made services, prices or reviews are a named risk | Only facts copied from their public profile, under a visible line "*Utkast - kontrollera uppgifterna*" | LOW | [14] |

Every demo carries a banner: "*Förslag från WSM till [företag]. Inte publicerad. Inte [företag]s officiella webbplats.*" The Marketing Act's rules on misleading consumers were not checked for this case; the banner, noindex and no working forms are our precautions.

### 2.3 Producing the demo: levels, minutes, cost

The efficient design is **one artefact shown in steps**: a starter kit (D-39) plus a small data file per prospect renders a one-page draft; a phone-width screenshot of that draft is level 1; deploying it after a fact check is level 2.

| Level | What the owner gets | Target time | When |
|---|---|---|---|
| L0 | Nothing personal; examples from our portfolio (ask-first) | 0 min | Large pools; later, when a portfolio exists |
| L1 | Phone screenshot of their draft, optionally a 45-second screen video | 10 min (video +5) | Every approach |
| L2 | Live one-page demo on a private link: facts checked, real text, deployed, sent | 45 min | After a reply or a good call; unprompted only for the top-scored tenth |
| L3 | Full site | About 10 hours (finance model) | Only after a written yes |

Others report 90 seconds fully automated [1] and 10-15 minutes AI-assisted [2]; one tester found automated output not production-ready [10]. Our targets are untested.

Cash cost per demo is close to nothing. Cloudflare Pages Free allows 500 builds a month, unlimited preview deployments and 100 custom domains per project (HIGH) [52]. Claude Code is included in a Claude subscription: Pro 20 USD a month, Max 100 USD, top tier 200 USD (its name differs between sources); USD, tax not stated (MEDIUM, third-party guides) [53][54]. At 130 approaches a month, a 100 USD plan is under 1 USD per approach. The real cost is time: at 250 kr an hour, L1 is about 40 kr, L2 about 190 kr and L3 about 2,500 kr.

### 2.4 Presentation

1. **First message:** one phone screenshot, two sentences, real name, town, price range, and "*säg nej så tar vi bort det*". To an AB by e-mail with an opt-out address (R11). To a sole trader: phone first, ask "may I text or e-mail you the picture?", log the yes.
2. **Private link:** random path on our own domain, `noindex`, not in any sitemap, banner as above, forms and booking buttons disabled, expiry after 21 days with a friendly "this proposal has expired" page. Whether Cloudflare adds noindex to preview addresses or lets previews be locked on the free plan: **not found**.
3. **Open tracking** per link is what practitioners use to rank leads [2][3]. Do it from server logs without cookies. The consent rule in LEK 9 kap. 28 § is about storing or reading information on the visitor's device, and PTS treats statistics cookies as needing consent (checked in the fact-check). Counting requests in server logs stores nothing on the device, so it should fall outside that rule (our reading, not confirmed by an authority). Knowing that a named sole trader opened a link is still personal data, so say so in the privacy notice.
4. **Walkthrough video** (45-60 seconds, 3-8 minutes to make [17]) only for owners who opened the link or asked a question.
5. **Before/after:** their current page and the draft side by side on a phone. For owners with no site: their Google profile next to the draft.
6. **One-page offer (*offert*):** the three prices excl. and incl. moms, what is included, no binding, who owns what, next step. Always sent after a call (D-24).

### 2.5 Follow-up cadence and CRM stages

Follow-ups produce 42-59 % of replies and 3-5 steps is the recommended length [24][25]. One vendor's data suggests a fourth follow-up raises spam complaints [67] (LOW).

| Day | Touch |
|---|---|
| 0 | Call (or e-mail to an AB) + L1 image |
| 2 | Second call attempt; three attempts are normal before a connection [20] |
| 5-7 | L2 link or video to those who showed interest; short reminder to the rest |
| 14 | Last message: "the proposal is removed on Friday; say the word if you want to keep it" |
| +6 months | One new attempt if nothing was refused |

Any "no" ends it; an objection to direct marketing is absolute for sole traders (R11).

CRM stages: *Ny* → *Kvalificerad* (score, legal form, channel) → *L1 skickad* → *Kontakt* → *L2 visad* (opened yes/no, count) → *Möte* → *Offert* → *Ja skriftligt* → *Betald* → *Live* · *Förlorad* (reason) · *Parkerad* (date).

### 2.6 From yes to live in days

| Day | Step |
|---|---|
| 0 | Written yes by e-mail to the offer and terms. Intake: ten questions and photo upload from the phone, 15 minutes, on a call if needed |
| 1-3 | L3 built from the L2 draft; owner approves; invoice per D-09 |
| 3-5 | Domain connected; site live; Google profile linked |

**Do not break their e-mail.**

- If the owner has a domain with working e-mail: change only the website records (A/CNAME) at the current DNS host. Leave name servers, registrar and MX alone.
- If name servers must move: a name-server change points to a new, empty zone and copies nothing. Recreate MX, SPF, DKIM, DMARC and verification records first, compare old and new, and switch at a quiet time such as an evening; allow up to 48 hours [60][61][62] (MEDIUM/LOW).
- A registrar transfer is never needed for launch. For .se the holder asks the current registrar for an authorisation code, which must be handed over within five working days; the losing registrar may not charge for the change, the new one may [59] (HIGH; the same rule is in the current terms, dated 15 January 2026, read in the fact-check; if the registrar does not hand the code over in time, Internetstiftelsen can issue it). Whether name servers stay unchanged in a transfer: **not found**.
- The domain stays in the customer's name (D-11). Send a test e-mail before and after every DNS change.

### 2.7 Metrics and kill criteria

Track per week and per level: approaches, calls answered, replies, L2 links opened and reopened, conversations, offers, orders, minutes per L1 and L2, days from yes to live, reasons lost, and complaints.

| After | If | Then |
|---|---|---|
| 100 approaches | Reply or conversation rate under 5 % | Change opener and mock-up (same trigger as the finance model) |
| 50 L1 against 50 L0 in the pilot | L1 gives fewer than 1.5 times the conversations | Drop the mock-up for cold approaches; keep demos for interested owners |
| 20 L2 demos | Average above 60 minutes | Fix the kit before building more |
| 20 L2 demos sent | Fewer than half opened | Send screenshots and video instead of links |
| 20 L2 demos opened | Fewer than 3 orders | Qualification is wrong, not the demo |
| Any 100 approaches | 2 or more owners upset about how their details were used | Stop using that kind of material |
| 300 approaches | Orders under 1.5 % | Change target, offer or channel at the checkpoint (D-06) |

## 3. Funnel maths

All rates are **our assumptions**. Anchors: cold-call-to-meeting 2.3 % in 2025 (a 2.7 % figure for 2026 could not be confirmed) [20]; small targeted e-mail campaigns about 6 % [23]; demo-first self-reports from 3 % to 25 % [1][4]. Time: L1 approach 30 minutes including qualifying and follow-ups; L2 45 minutes; a meeting 60 minutes; delivery 10 hours (finance model). Cash per order: 300 kr one-off plus 40 kr a month.

**Per 100 prospects contacted**

| Mode | Scenario | Replies | Conversations | Orders | Sales hours | Hours per order incl. delivery | Prospects per order |
|---|---|---|---|---|---|---|---|
| **Ladder** (L1 to all, L2 on reply) | Low | 8 | 4 | 1 | 60 | 70 | 100 |
| | Base | 15 | 8 | 3 | 69 | 33 | 33 |
| | High | 25 | 14 | 5 | 83 | 27 | 20 |
| **L2 for everyone** (65 min per approach) | Low | 8 | 4 | 1 | 112 | 122 | 100 |
| | Base | 18 | 9 | 3.5 | 117 | 44 | 29 |
| | High | 30 | 16 | 6 | 124 | 31 | 17 |
| **Ask-first** (L0, 15 min; L2 on reply) | Low | 3 | 2 | 0.5 | 29 | 69 | 200 |
| | Base | 6 | 4 | 1.5 | 34 | 32 | 67 |
| | High | 10 | 7 | 3 | 40 | 23 | 33 |

**Break-even: what one order must bring in during its first year (kr excl. moms)**

| Hours per order | Founder time valued at 150 kr/h | 250 kr/h | 400 kr/h |
|---|---|---|---|
| 70 (ladder, low) | 11,300 | 18,300 | 28,800 |
| 33 (ladder, base) | 5,700 | 9,100 | 14,000 |
| 27 (ladder, high) | 4,800 | 7,400 | 11,400 |
| 44 (L2 for everyone, base) | 7,300 | 11,700 | 18,200 |

Plan A brings 12,040 kr in year 1 (D-07). In the base case that is about 340 kr per founder-hour; in the low case about 160 kr. A plan B customer who leaves after three months pays 2,985 kr, about 80 kr an hour in the base case. Support time (about 4 hours a year per site) is not included.

**Reading it**

- L2 for everyone matches the ladder only if it lifts orders from 3 % to about 5.3 %. No source shows a lift of that size for a live link over a picture.
- Ask-first and the ladder cost the same hours per order in the base case (32 against 33), but ask-first uses 67 prospects per order against 33. At 6 orders a month that is about 400 prospects a month against 200.
- Ask-first assumes a portfolio. WSM has none, so in the first months the L1 image is the portfolio.

| Use demo-first (ladder) when | Use ask-first when |
|---|---|
| The pool is small and local (Tyresö) | The pool is large (Stockholm) and time is short |
| The gap is visible: no site, dead site, not mobile | The current site is merely average |
| The trade has a starter kit, so L1 takes 10 minutes | The trade is new to us and a demo would take an hour |
| The owner can be e-mailed or texted an image lawfully | A sole trader who has not agreed to receive anything in writing |
| No portfolio example exists in that trade | Three live examples in that trade exist |

## 4. The showcase website in an outbound model

The site is where an owner checks us after the call. In one survey of 100 B2B marketing heads every respondent visited the vendor's site before buying [65] (LOW, different segment). Gartner (2025) reports that 69 % of B2B buyers found inconsistencies between a seller's website and what its sellers said [66] (MEDIUM; attribution to this release is our reading). What we say on the phone and what the site says must match word for word.

| Must have | Why | Src |
|---|---|---|
| Company name, postal address, e-mail, and where applicable organisation number and VAT number | *Lag (2002:562) om elektronisk handel* 8 § requires it of anyone providing online services, together with the competent licensing authority where there is one. The section was re-worded by SFS 2025:989, in force 1 January 2026, as part of the public-service reform; the list of details is as stated here (fact-check) | HIGH [55][56][57][58] |
| The two founders with faces, names, town, direct phone numbers | The opposite of an anonymous call centre | R11 |
| Fixed prices excl. and incl. moms, and the terms in plain Swedish | D-19; hidden prices are what phone sellers do | R08 |
| "*Har du fått ett förslag från oss?*" page | Linked from every demo banner: why we made it, where the details came from, how to have it deleted | Our proposal |
| How it works in three steps | Proposal → approval → live in days | - |
| FAQ on scam fears | No binding, who owns the domain, what happens if I stop paying, do I decide on the phone (no), where did you get my number | R11 |
| Examples by trade | Until there are customers: concept sites for fictional businesses, labelled as examples [15]. Then live customer sites with permission (D-18) | LOW |
| Reviews | Google reviews of WSM from founding customers | D-18 |
| Booking link for a 15-minute call | The only call to action; it is not a shop | - |
| Swedish first, English second | D-38 | - |

**Later, for inbound:** one page per trade and per town, but only where there is something real to show there. Google's spam policy defines doorway abuse as pages made to rank for similar queries that lead users to less useful intermediate pages [63][64] (HIGH). A town page that still reads correctly with the town name swapped is the warning sign (SEO commentary, LOW).

## Not researched (search allowance ran out)

- Reddit, Flashback and YouTube creators' own numbers (Reddit is closed to the search tool).
- Any Swedish account of sending an unrequested demo, and any owner's reaction to one.
- Whether a logo is also protected by copyright, and the Marketing Act's view of a demo that resembles a business's own site.
- GDPR for per-prospect open tracking, and an authority's view on tracking without cookies. (The cookie rule itself was checked in the fact-check.)
- Noindex and access control for Cloudflare preview addresses; prices of video tools; the USD/SEK rate.
- Whether consent given on a call covers a following e-mail or SMS to a sole trader.

## What this means for us

1. **Confirm D-20 as written.** L1 for every approach, L2 only after interest or for the top tenth, L3 after a written yes.
2. **Build the kit so L1 is a screenshot of an L2 draft.** One data file per prospect, three starter kits (D-39). Measure minutes from day one; the model breaks above 40 minutes per approach.
3. **No photos, logos or review texts from their profiles.** Name in type, placeholders marked as examples, facts only, a draft banner on every page. Copy Getonnet's line that the free proposal carries no usage rights.
4. **Phone first, picture second.** The call earns permission to send; the picture proves the call was not a scam; the link comes when they ask.
5. **Run the pilot as an experiment:** 50 approaches with L1 against 50 without. This is the number nobody publishes, and it costs one week.
6. **Four touches in 14 days, then stop.** Expire and delete demos after 21 days.
7. **Launch rule: never touch name servers or MX unless the customer asks.** Website records only.
8. **Showcase site before the first call:** identity, prices, faces, the "you got a proposal from us" page and a booking link. Concept examples labelled as such until founding customers exist.
9. **Treat the Swedish solo account as the default outcome to beat.** Two customers at 600 kr a month is what happens without qualification and without a phone call.

## Open questions for the founders

1. What is in the lead list per row: legal form, Google rating, website address? Without these the scoring in 2.1 has to be done by hand.
2. How many scored prospects are there in Tyresö and the neighbouring municipalities? At 33 prospects per order the pool decides how long the local phase lasts.
3. Who builds L1 images and who calls, or does each founder do both for their own prospects?
4. Are you comfortable calling first and sending the picture only after a yes, also to limited companies?
5. Which domain will host the private proposal links, and will WSM's own site be live before 23 December?
6. Do you want a lawyer to check section 2.2 before the pilot, or start with the no-photos rule and check later?
7. What hourly value should the business beat: 150, 250 or 400 kr? It sets the lowest close rate you accept.

## Sources

1. https://www.indiehackers.com/post/i-built-a-tool-that-generates-a-live-website-for-a-local-business-before-you-contact-them-qoZTIOY6f8DC83FRfxmP - Tool founder's claim of 2 % to 25 % replies; 90-second demos.
2. https://dev.to/ryancwynar/spec-work-at-scale-using-ai-to-redesign-small-business-websites-before-they-ask-4on - 10-15 minutes per AI redesign; about 5 % on cold e-mail; tracking links.
3. https://dev.to/ryancwynar/show-dont-tell-why-i-build-redesigns-before-reaching-out-1829 - Outdated-site targeting; repeat opens as lead score; closing needs a call.
4. https://dev.to/virabuilds/i-emailed-35-small-businesses-offering-25-websites-heres-what-happened-4828 - 35 e-mails, 1 reply, 33 silent.
5. https://dev.to/virabuilds/how-i-find-small-businesses-that-need-a-website-and-offer-them-a-free-preview-first-5ahk - Free-preview-first method.
6. https://dev.to/koda2026/i-tried-selling-a-website-to-a-local-business-at-12-heres-what-happened-56h2 - Most messages unseen; one reply.
7. https://byfelix.substack.com/p/i-quit-my-job-to-sell-websites-to - Swedish first-hand account; two sites at 600 SEK a month.
8. https://byfelix.substack.com/p/do-you-really-need-a-website-in-202627 - Same author: most small businesses pitched did not need a site.
9. https://codestitch.app/complete-guide-to-freelancing/ - US guide; 0 down and 150 USD a month; thousands of cold calls.
10. https://lachlancb.me/effortless-sales-weapon-demo-sites/ - One-week demo-site test: attention yes, volume no (attribution uncertain).
11. https://ironstonedesign.com/blog/does-selling-websites-to-local-businesses-work/ - Vendor verdict; 85 of 460 businesses with a visible gap.
12. https://leadreef.ai/blog/how-to-sell-websites-to-local-businesses - Notes that no guide publishes reply or close rates.
13. https://skipthepitch.app/resources/demo-first-web-design-outreach - Vendor guide; planning estimate; spam warning.
14. https://skipthepitch.app/resources/sell-ai-websites-to-local-businesses - AI-invented facts as a delivery risk.
15. https://we.inc/blog/how-to-sell-websites-to-local-businesses - Advises a labelled fictional example instead of the owner's name and photos.
16. https://github.com/Revora3030/customer-forge/pull/344 - "Pitch-first mode" added to a demo-first tool.
17. https://firstsales.io/blog/video-cold-email-loom - Video reply rates and minutes per video.
18. https://www.loom.com/customers/intercom - Loom case study, +19 % replies.
19. https://firstsales.io/sales-guide/web-design-demo-best-practices/ - Web-design response-rate table.
20. https://www.cognism.com/blog/cold-calling-success-rates - Cold-call success 2024-2026 (see also https://cognism.com/cold-calling-report-2025).
21. https://instantly.ai/cold-email-benchmark-report-2026 - Reply-rate averages; 58/42 first e-mail and follow-ups.
22. https://www.smartlead.ai/benchmarks - Median and top-percentile reply rates, 850 million e-mails.
23. https://belkins.io/blog/cold-email-response-rates - 0.45 % strict reply rate; campaign-size effect.
24. https://belkins.io/blog/sales-follow-up-statistics - Follow-ups give 58.6 % of replies; 3-5 steps.
25. https://woodpecker.co/blog/cold-email-statistics/ - 42 % of replies from follow-ups; sequence lengths.
26. https://mailshake.com/blog/cold-email-benchmarks-2026/ - Local-services context for reply rates.
27. https://damongo.com/cold-email-outreach-for-freelancers-the-complete-guide-to-booking-clients-via-cold-email-in-2026/ - Freelancer cold e-mail conversion of about 2 % (attribution probable).
28. https://dev.to/nikhil_gupta_c55a17d81e36/how-i-got-my-first-10-freelance-web-dev-clients-no-cold-emails-no-ads-18oh - First clients from local, targeted contact (background).
29. https://viget.com/articles/why-we-dont-do-spec-work - Agency case against spec work.
30. https://zeldman.com/2007/08/14/dont-design-on-spec/ - AIGA position, 2007.
31. https://www.paperstreet.com/blog/working-on-spec-vs-portfolio/ - Opportunity cost of spec work.
32. https://thriving-therapist.com/tutorials/i-received-an-email-saying-my-website-has-a-problem-is-it-real/ - Owner-facing guide on unsolicited website e-mails.
33. https://honestwebdesigns.com/articles/web-designer-impersonation-scam/ - Web-designer impersonation scam.
34. https://stranddigital.se/ - Free sketch as a live link.
35. https://getonnet.se/hemsida-foretag/ - Free design proposal; no usage rights in the free step.
36. https://infrontwebb.se/ - Free design sketch.
37. https://vamonos.se/ - Free sketch in three working days; from 1,795 kr a month.
38. https://norrastudio.se/skissa - AI sketch tool; 0 kr until approval (see also https://norrastudio.se/webbdesign-malmo).
39. https://123webpage.se/ - "See it free first"; visible within 72 hours.
40. https://sunbird.se/webbyra/ - Free sketch.
41. https://webagent.no/en/gratis-skisse - Norwegian free clickable sketch.
42. https://www.foretagarna.se/juridisk-faq/immaterialratt/far-jag-anvanda-en-bild-jag-hittat-pa-internet-pa-min-hemsida/ - Företagarna on using images found online.
43. https://lagen.nu/dom/pmod/2019:27 - PMÖD 2019:27, Instagram photo reused.
44. https://www.domstol.se/globalassets/filer/domstol/patentochmarknadsoverdomstolen/avgoranden/2019/b-10527-18.pdf - The judgment.
45. https://bildombudsmannen.se/sv/fraga-bildmannen?items_per_page=50&page=8 - Who pays when a site shows a protected image.
46. https://lawline.se/answers/far-man-anvanda-sig-av-ett-foretags-logga - Using a company's logo.
47. https://lawline.se/answers/anvanda-logotypernamn-i-marknadsforing - Logos and names in marketing.
48. https://lagen.nu/2010:1877/konsolidering/2021:561 - *Varumärkeslagen*, an older consolidated version.
49. https://support.google.com/business/answer/9292476 - Google Business Profile additional terms.
50. https://support.google.com/business/answer/7213077 - Business Profile photo policy.
51. https://policies.google.com/terms/archive/20171025-20200331 - Google terms (archived version) on using content.
52. https://developers.cloudflare.com/pages/platform/limits - Cloudflare Pages limits.
53. https://support.claude.com/en/articles/11049741 - Anthropic help article returned for the plan query.
54. https://www.superblocks.com/blog/claude-code-pricing - Third-party summary of Claude plan prices.
55. https://data.riksdagen.se/dokument/sfs-2002-562.html - *Lag (2002:562) om elektronisk handel*.
56. https://svenskforfattningssamling.se/sites/default/files/sfs/2025-10/SFS2025-989.pdf - Amendment of October 2025.
57. https://europa.eu/youreurope/business/running-business/digitalising/setting-up-business-website/index_sv.htm - EU guidance on business websites.
58. https://goeteborgs-stad.mynewsdesk.com/pressreleases/webbfoeretagens-kontaktuppgifter-foeljer-lagen-men-de-kan-vara-svaara-att-hitta-3131296.pdf - Consumer advice on required contact details.
59. https://internetstiftelsen.se/app/uploads/2024/05/se-registreringsvillkor-2024-06-03.pdf - .se registration terms.
60. https://knowledge.workspace.google.com/admin/domains/avoid-issues-when-changing-mx-records?hl=sv - Google on changing MX records.
61. https://www.namesilo.com/questions/data/i-changed-nameservers-and-only-email-broke-which-records-should-i-compare-with-my-previous-dns-setup.md - Name-server change does not copy the zone.
62. https://www.spaceship.com/bg/knowledgebase/connect-domain-custom-nameservers/ - Up to 48 hours of transition.
63. https://developers.google.com/search/docs/essentials/spam-policies - Google spam policies, doorway abuse.
64. https://developers.google.com/search/blog/2015/03/an-update-on-doorway-pages - Google on doorway pages, 2015.
65. https://wynter.com/post/why-your-website-is-the-dealbreaker - Survey of 100 B2B marketing heads.
66. https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-sales-survey-finds-61-percent-of-b2b-buyers-prefer-a-rep-free-buying-experience - Gartner sales survey, June 2025.
67. https://snov.io/blog/cold-email-statistics/ - Cold e-mail statistics; fourth follow-up and spam complaints.

Internal: [decisions](../decisions.md) · [finance model](../business/finance-model.md) · R08, R09, R11 in this folder.

## Verification log

_Fact-check run on 9 December 2026 by a separate agent: 55 web searches (the whole allowance), read from search extracts only, because pages could not be loaded. Each claim was looked up independently at the authority or in the law text, then compared with this report. Verdicts: confirmed, corrected (the report was changed), refuted, unverifiable. The full answers to the fifteen core questions are in [13-sweden-verified-facts.md](13-sweden-verified-facts.md)._

| # | Claim in this report | Verdict | What the source says | Source |
|---|---|---|---|---|
| 1 | PMÖD 2019:27: Instagram's terms give a third party no right to reuse a photo | confirmed | Case B 10527-18, 25 October 2019: day-fines for publishing a photograph on a website without the rights holder's permission; neither the earlier nor the later Instagram terms gave third parties a right to use it | https://lagen.nu/dom/pmod/2019:27 and https://www.domstol.se/globalassets/filer/domstol/patentochmarknadsoverdomstolen/avgoranden/2019/b-10527-18.pdf |
| 2 | "Damages were set at 1,000 kr"; "maximum penalty for copyright crime is two years" | unverifiable | Neither figure appeared in the extracts read. Both are now tagged "(unverified)" | - |
| 3 | Photos may not be used without the rights holder's consent | confirmed | PRV: you usually may not use someone else's picture without permission; a photographic picture is protected for 50 years under *upphovsrättslagen* 49 a § even if it is not an original work; a picture of an identifiable person in advertising needs that person's consent | https://www.prv.se/sv/upphovsratt/for-anvandare/upphovsratt-pa-bilder/ |
| 4 | A logo is a trademark matter under *varumärkeslagen* 1 kap. 10 § ("statute text not read") | confirmed, statute read | 1 kap. 10 §: the exclusive right means that nobody other than the holder may, without permission, use in the course of trade a sign for goods or services under the conditions listed; the protection requires registration or establishment on the market | https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/varumarkeslag-20101877_sfs-2010-1877/ |
| 5 | Cold calls that end in a booked meeting: 4.82 % (2024), 2.3 % (2025), 2.7 % (2026) | 2024 and 2025 confirmed; 2026 unverifiable | Cognism's 2025 report and blog give 4.82 % and 2.3 %. No 2.7 % figure was found; the 2026 "State of Outbound" report gives answer rates | https://cognism.com/cold-calling-report-2025 and https://www.cognism.com/blog/cold-calling-success-rates |
| 6 | .se: authorisation code within five working days; the losing registrar may not charge ("terms dated June 2024; check the current version") | confirmed, version updated | The registration terms dated 15 January 2026 contain the same rule, and let Internetstiftelsen issue the code if the registrar does not | https://internetstiftelsen.se/app/uploads/2025/12/se-registreringsvillkor-2026-01-15-sv-clean.pdf |
| 7 | The domain stays in the customer's name | confirmed | Internetstiftelsen's guide: the business itself must always stand as holder, also when someone else registers the name for it | https://internetstiftelsen.se/app/uploads/2021/01/domannamn.pdf |
| 8 | *E-handelslagen* 8 § requires name, address, e-mail and, where applicable, organisation and VAT number; "amended by SFS 2025:989; the change was not read" | confirmed, gap filled | 8 § as stated, plus the competent licensing authority where there is one. SFS 2025:989 re-worded 8 § from 1 January 2026 in connection with the public-service reform (prop. 2024/25:166) | https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-2002562-om-elektronisk-handel-och-andra_sfs-2002-562/ and https://svenskforfattningssamling.se/sites/default/files/sfs/2025-10/SFS2025-989.pdf |
| 9 | "Swedish cookie rules were not checked" for open tracking | gap partly filled | LEK 9 kap. 28 § covers storing or reading information on the device; PTS treats statistics cookies as needing consent. No authority statement on server-log tracking was found | https://pts.se/internet-och-telefoni/kakor-cookies/ |
| 10 | E-mail only to AB/HB; sole traders by phone first | confirmed | *Marknadsföringslagen* 19-21 §§ and prop. 2003/04:43 p. 13 (see R11's log). Named employee addresses are unsettled | https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/marknadsforingslag-2008486_sfs-2008-486/ |

Not checked in the fact-check (still as written above): every first-hand account and reply-rate benchmark other than Cognism's, the Swedish agencies' free-sketch offers, Cloudflare and Claude prices and limits, Google's terms, the DNS advice, the Gartner and Wynter survey figures, and all of the funnel arithmetic, which is this report's own assumption.
