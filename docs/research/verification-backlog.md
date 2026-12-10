# Verification backlog

_Updated 10 December 2026 after research runs 1 and 2 and the red-team review. Unless a row's status says otherwise, nothing on this list has been checked against a source._

- **What is here:** every statement marked "(unverified)" in the documents, every gap the reports name, and the points the editors reported, merged.
- **Priority:** High = a wrong answer could cause legal trouble or a wrong company, price or technical decision in the first month. Medium = settle before the first customer or invoice. Low = small, or already designed around.
- **Closing a row:** check the source, correct every document listed, move the row to "Answered so far". "Lawyer" includes Företagarna's legal phone line.

## High

|ID|Open point|Where it appears|Why it matters|Who can answer|Status|
|---|---|---|---|---|---|
|V-001|Is a sole trader's spoken yes on a call valid prior consent (*marknadsföringslagen* 19 §) for the e-mail or SMS that follows, and a logged note enough proof?|D-25; playbook §3; scripts S5|Every picture sent|Lawyer; research|Open. Searched 10 December, not found (R13 Q19). Until settled the owner sends the first message (D-25)|
|V-002|Does the telephone-sales inquiry reporting on 15 January 2027 touch calls to businesses or sole traders?|Plan; playbook §12; R13|Calling is the lawful first touch|Research, after 15 January|Open|
|V-003|Where does a lawful phone number for a sole trader come from? Where can one registered only with Skatteverket be shown to be active? May the scraped list be kept if its sources cannot be documented? No IMY guidance or directory terms were found|D-26, D-42; Q-03; playbook §2; R11|Whether the list may be used|Research; the founders' record|Open|
|V-004|Who is bound by a written yes given before the handelsbolag is registered? Does the order-confirmation wording stop anything binding before it?|Company set-up §5; SOP §3|The pilot runs before registration|Lawyer|Partly answered: probably the founders personally (R13 Q18, low to medium). No order is taken before registration (D-21). The wording question stays with the lawyer|
|V-005|Do the seven terms hold as worded in Swedish (start fee owed from approval, no refund after the 14 days)? Does a signed transfer lapse on refund? How is moms on a refund reported?|Scripts S11; terms outline §2, §5|Printed in every offer|Lawyer; accountant|Open|
|V-006|Is suspending a site for non-payment safe when it rests on the terms alone, and what notice is needed? No statute or case was found|D-10; terms outline clause 6; R13 Q10|A wrongly closed site|Lawyer|Open|
|V-007|Does a liability cap of fees paid in the last 12 months hold under 36 § *avtalslagen*? Typical caps were not researched|D-47; terms outline clause 15; R10|Everyday protection in a handelsbolag|Lawyer; research|Open|
|V-008|Does a bare-domain redirect at Loopia or another Swedish DNS host answer on https, and need a paid product? What is the rule when a host cannot redirect?|D-48; architecture §6; SOP §6|The launch path|WSM's test before the first launch (plan.md); supplier (Loopia)|Open|
|V-009|What does Cloudflare Turnstile store on or read from a device? Do a count-only analytics script, or embedded maps and video, fall under LEK 9 kap. 28 §?|Compliance A3–A5; architecture §7; R13|Whether a consent banner is needed|Research|Open|
|V-010|Where do Cloudflare, the form e-mail sender and WSM's spreadsheet, CRM and mailbox tools process data? What does a transfer outside the EU/EEA require?|Compliance A7, B11; terms outline clause 14; architecture §7|Every data-processing agreement|Research (vendor terms)|Open|
|V-011|What must a privacy notice contain (GDPR article 13)? Is saying the source on a call enough for article 14? Is WSM a processor for form data?|Compliance A6, B4; site spec §3|Before the first call and form|Research (IMY); lawyer|Open|
|V-012|Terms R04 read only in part: Cloudflare's agency agreement ("white label" clause) and general agreement (card data on free services); whether Claude Pro or Max, under consumer terms, may be used for a company's paid work|D-34, D-35; architecture §12|Hosting and the largest fixed cost|Research: read each in full|Open|
|V-013|May an aktiebolag's 25,000 kr share capital be spent on running costs? Does registering around 30 December create a first financial year of a few days in 2026?|D-29; Q-26; company set-up §3, §5|Company form; extra accounts|Start-up adviser; the e-service|Answered in part (R13 Q16, Q17, medium; no independent fact-check yet): the capital may be spent, with duties once equity is under half of it; the first financial year may run to 31 December 2027. Confirm in the e-service when filing|
|V-014|CSN's 2027 income limit and its treatment of an HB partner's untaken profit; Arbetsförmedlingen and a-kassa rules (not re-checked); side-job limits for an employed founder|Company set-up §2; Q-08; R10 §6|Registering first can forfeit support|Each authority, in writing|Open|
|V-015|The 3 % close rate and 4 % monthly cancellations have no source. Also unknown: how many owners answer an unknown mobile, whether caller-ID apps label it a seller, how owners react to an unrequested design|D-05; finance model; risks|The plan's income|Only WSM's own first approaches|Open|
|V-016|Does Tyresö hold about 630 reachable prospects (four assumed rates) or nearer 200 (one vendor's check of 460 businesses)?|D-01, D-51; R14|When Haninge is needed|WSM's own list count|Open|
|V-017|Insurance: the premium; the excess (one price base amount: 57,300 kr in 2024, current amount not checked); whether partners are covered personally; data breaches; image copyright|D-46; risks RK-08; R06|Whether to buy cover|Supplier (three insurers)|Open|
|V-018|Do Spiris and Fortnox do recurring invoices in advance and handle a handelsbolag, year-end included?|D-45; SOP §10; R06|Monthly invoicing|Supplier (trials)|Open|
|V-019|How is a Google Business Profile claimed, verified and shared with an outside manager, and how long does it take?|D-14; SOP §7; risks §3|In every offer|Research (Google); WSM's own first profile (plan.md)|Open|
|V-020|Is "WSM", or the longer name, free as a company name, .se domain and trademark, and not close to a name on Svensk Handel's warning list?|D-27, D-50; name check|Filing can fail|Research, by hand|Open|

## Medium

|ID|Open point|Where it appears|Why it matters|Who can answer|Status|
|---|---|---|---|---|---|
|V-021|The 60 kr reminder fee (förordning 1981:1057 was not read): is it validly agreed by standing in offer and terms, is moms added, from which day does interest run? Also the 2027 late-interest rate|D-10; terms outline clause 6; scripts S11|In every offer|Research; lawyer|Open|
|V-022|Are direct messages, and SMS to a company, treated like e-mail? Does a named employee's work address need consent? Does any rule restrict an unannounced sales visit?|D-23, D-25; playbook §3; R11 §2.1|Unlawful marketing if wrong|Research; lawyer|Open|
|V-023|Competitor prices (595 kr; 995 kr; 12,900 kr; 5,000 kr + 500 kr; Eniro's 1,059 kr) come from search extracts, R07's without a fact-check; so do lead-site fees and delivery-app commissions|D-07; offer; playbook §1|Quoted to owners|Research: re-read each page|Open|
|V-024|Does nobody else in Sweden, or locally, contact businesses with the design already made? R07 ran one search, R14 none|Offer; playbook §1|The main claimed difference|Research; the founders|Open|
|V-025|How do copyright and trademark law apply to a proposal shown only to the business itself? Is a logo also a copyright work?|D-41; Q-33; R13 Q15|The strict rule may be wrong|Lawyer|Open|
|V-026|Bank: opening time (one site says 5–15 banking days), a start fee of up to 2,500 kr, whether each bank takes a handelsbolag, direct-debit fees. All from comparison sites|D-29; plan; R06|Delays the first invoice|Supplier (two banks)|Open|
|V-027|Preliminary tax due the 12th (17th in January and August); quarterly moms dates and choice of period; due dates for the HB's year-end and tax form; an AB's yearly annual report|Company set-up §3, §7|Late fees|Research|Open|
|V-028|After-tax income on 7,500 and 17,500 kr a month; the 35 % tax drawing; the 22.5 % effective social fee; the 2027 *egenavgifter* rate. All our arithmetic|Company set-up §8; founder agreement clause 6; finance model|Living costs|Research (Skatteverket's calculator)|Open|
|V-029|Does a registered joint signing right hold against an outsider? May an HB's profit split differ from ownership, and how is it then taxed?|Founder agreement clauses 5, 10; company set-up §5|Two clauses|Lawyer; accountant|Open|
|V-030|May a sole trader leave the organisation number (a personal identity number) out of the footer (*e-handelslagen* 8 §)? Does a box or c/o address meet the address rule?|Compliance A1; Q-43|Every footer|Research; lawyer|Open|
|V-031|Retention: may a do-not-contact list be kept without limit? Are 12 months (uncontacted leads) and 90 days (a closed site's copy) right? How long must offers and invoices be kept?|Compliance B10; SOP §11; Q-48|Told to each person|Research (IMY, Bokföringsnämnden)|Open|
|V-032|Content rules from R03 and R07, not fact-checked: allergens for web orders; a dental price list on the web; ROT 30 % and RUT 50 % in 2027; price-information rules; AI Act article 50 and *marknadsföringslagen* 10 § on AI images|Compliance A9–A16; architecture §4|Shown on customers' sites|Research|Open|
|V-033|Does AI-assisted code change the wording of the written transfer of rights? May WSM say "you own the site" when shared blocks are only licensed?|D-47; terms outline clause 7|Plan C and buy-outs|Lawyer|Open|
|V-034|Platform limits from R04: do uploads from GitHub Actions count against 500 builds; can the 100-project limit be raised; 200 Turnstile hostnames; UptimeRobot's commercial-use terms; the beta status of Cloudflare's e-mail service|D-35; architecture §2, appendix|Design limits|Research|Open|
|V-035|Registrars: Inleed 223 kr and Hostup 211 kr (low confidence; 211 kr is below the documents' 223–329 kr range); Loopia's reseller prices; whether Cloudflare sells .se; the .se rules for changing holder; which registrar, and how WSM pays the yearly fee for a domain in the customer's own account|D-14; SOP §6; architecture §6; R13|The cost per site; every new domain|Supplier (Loopia); research; the founders|Open|
|V-036|Tool prices from R04 and R06 behind the 3,000 kr fixed costs; the assumed 11 kr per USD; Företagarna's 1,850 kr (moms; one membership or two)|Finance model; plan|A tight start budget|Supplier price pages|Open|
|V-037|Smaller points in the terms: "best effort" as a standard; silence as acceptance of a price change; ending on bankruptcy; authority to act in a customer's accounts; moving agreements to the future AB by notice|Terms outline clauses 11–18|Read with V-005|Lawyer|Open|
|V-048|Do WSM's cold e-mails arrive? A new domain that sends attachments is said to land in junk (reviewer's experience, no source)|Playbook §3; compliance B8b|The reply rate cannot be read otherwise|WSM's own test: the first twenty e-mails|Open|
|V-049|Funnel stages with no figure: yes to send, meeting or offer, paid invoice. Is a yes to send often a polite brush-off, and are three orders from eight conversations too high (reviewer's judgement)? The playbook maps R12's "replies" and "conversations" onto WSM's stages|Playbook §8|Weekly targets|Only WSM's pilot and first approaches|Open|
|V-050|Do the first five builds take 20–30 hours each, against 10 in the model (reviewer's estimate)? Is ready within 10 working days of the yes realistic?|Finance model; SOP §2; risks RK-31|Hours and the delivery target|WSM's own time log|Open|
|V-051|With a first financial year that runs to 31 December 2027, what do the partners' 2026 and 2027 tax returns contain?|Company set-up §5|Each partner's tax|Research (Skatteverket); accountant|Open|
|V-052|How must the promise to hand over the site if WSM stops be worded to hold if WSM is wound up or goes bankrupt?|D-11; terms outline clause 18; scripts S3j, S11|Said on the phone, printed in every offer|Lawyer|Open|
|V-053|Is Cloudflare's Email Address Obfuscation on by default for a new zone, does it rewrite `mailto:` links on a Pages site served on a custom domain, and does switching it off on the zone stop it? Search extracts of Cloudflare's own documentation say yes to the first two|Architecture §9 (by hand, before launch); `apps/web/scripts/release-check.mjs --url`|With the sites' CSP the rewrite cannot be undone: every e-mail address on the page, including the call to action and the e-mail opt-out, would read "[email protected]"|Supplier documentation (developers.cloudflare.com, Scrape Shield); WSM's own check after the first deploy (`release-check --url`)|Open. The live check fails if the rewrite is there, so a wrong answer is caught, not shipped|

## Low

|ID|Open point|Where it appears|Why it matters|Who can answer|Status|
|---|---|---|---|---|---|
|V-038|HB fee about 1,800 kr and AB fee about 2,400 kr (Bolagsverket's table not read); F-skatt time; the four-week beneficial-owner deadline|D-29; plan; R13|The e-service shows the fee|Research|Open|
|V-039|Does a discount tied to a Google review, or asking only satisfied customers, break Google's review rules?|D-18; compliance B18; scripts S19|Already a request to every customer|Research (Google's policy)|Open|
|V-040|Can a customer whose own sales are moms-exempt (healthcare, dental care) deduct moms? Are organisation number, "Godkänd för F-skatt", bankgiro and due date required on an invoice?|D-49; offer; company set-up §6; terms outline §3|Small either way|Research (Skatteverket)|Open|
|V-041|After a buy-out, what must the remaining partner do, and how is the sum taxed? How is the HB closed after the move to an AB? Do arbitration parties pay the arbitrators?|Founder agreement clauses 11, 15; company set-up §4|Only at an exit|Lawyer; accountant|Open|
|V-042|Does a voicemail count as one of the four contacts in D-43? The playbook's own reading|Playbook §6; scripts S4|Contact frequency|The founders|Open|
|V-043|Not measured: best hours to call per trade, 40 minutes per approach, 10 delivery hours, 20 support minutes per site, 15–25 % of invoices late|Playbook §5; finance model|Replaced by WSM's log|Only WSM's own approaches|Open|
|V-044|Payment costs: direct debit about 2 kr, card about 18 kr (Stripe's surcharge was not on the Swedish page); how a credit check on a sole trader works|D-45; SOP §10|Small for now|Supplier (the bank)|Open|
|V-045|Technical points: Astro 7's language routing and images; cookies set by booking widgets; a name-server move taking up to 48 hours; a leftover DNS record being claimable; font, icon and stock-image licences|Architecture §2, §6, §8; compliance A17|Settled in the build|Research; WSM's own tests|Open|
|V-046|Does NyföretagarCentrum still take bookings from Tyresö founders? Företagarna Tyresö's fee; Haninge's company count (7,500–9,000)|Company set-up §9; D-51; R14|Advice; the second area|Supplier (by phone)|Open|
|V-047|Left over in R10–R13: NIX rule 6.3's wording; online booking as an "e-commerce service"; the new accessibility agency; PMÖD 2019:27's details; law sections marked \*; the B2B phone-sales code; the 3:12 amounts; the 180, 170 and 380 kr fees; outreach benchmarks|R13; D-24; compliance A14|No decision changes|Research|Open|

## Answered so far

|Question|Answer|Citation|
|---|---|---|
|Cold e-mail|A company's general address: allowed. A sole trader: only after consent. Each e-mail shows that it is marketing, the sender and an opt-out address|R13 Q1|
|Cold calls|Allowed, also to a sole trader's mobile, until the person says no. NIX does not cover a call aimed at an active firm|R13 Q2|
|GDPR and the lead list|Legitimate interest after a documented balancing test; say who calls and the source; stop at the first objection|R13 Q3|
|Handelsbolag|About 1,800 kr plus 250 kr; 12 working days, not 1–2 weeks; F-skatt 2–6 weeks more; unlimited joint liability|R13 Q4|
|Aktiebolag|25,000 kr share capital; about 2,400 kr; 10 working days|R13 Q5|
|Moms|Exempt up to 120,000 kr a year; 25 %; no deduction without registration|R13 Q6|
|Tax in an HB|Each partner is taxed on their share, with 28.97 % social fees in 2026; the HB pays none|R13 Q7|
|Invoicing before registration|Not in the HB's name. An invoicing company can, for about 4–6 %|R13 Q8|
|Oral yes; right of withdrawal|An oral yes binds. No business buyer may withdraw; R11's 14-day claim was wrong|R13 Q9|
|Late payment|Reference rate plus 8 points; 450 kr; Kronofogden 300 kr. No statute on suspension|R13 Q10|
|Website identity details|Name, address, e-mail and, where they exist, organisation number, VAT number and licensing authority|R13 Q11|
|Cookies|Consent before anything not strictly necessary is stored or read; analytics cookies need it|R13 Q12|
|Accessibility law|In force since 28 June 2025; micro-enterprises' services exempt; brochure sites not covered|R13 Q13|
|.se domains|The business is always the holder; a transfer code is due within five working days|R13 Q14|
|Unrequested proposals|No photos without permission; a logo is a trademark; name, address and opening hours are facts|R13 Q15|
|"Two price bands are nearly empty"|Refuted: at least eight one-off prices at 10,000–20,000 kr and six monthly prices at 600–800 kr|R08 Verification log|
|"Only 4 % say too expensive"|That was 2016. In 2019: 18 %, and 46 % said nobody had time|R09 Verification log|
|"Haninge has about 7,500 companies"|Not found again; use 7,500–9,000|R14 Verification log|
|Bare domain on Cloudflare, DNS elsewhere|Not possible; only a subdomain such as www|R04 §1.3, not fact-checked|

## Research still to run

1. Fact-check of R03, R04, R06 and R07 (and R01, R02) (V-023, V-032, V-034, V-035, V-036).
2. Lawful sources of phone numbers for sole traders, and whether the scraped list may be kept (V-003).
3. The bare-domain launch path (V-008).
4. The Google Business Profile process and lead time (V-019).
5. Reviews and discounts (V-039).
6. Typical liability caps (V-007).
7. After 15 January 2027: what the telephone-sales inquiry proposed (V-002).
