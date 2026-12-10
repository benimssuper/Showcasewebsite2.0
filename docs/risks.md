# Risk register

_Status: v4, 10 December 2026, after research runs 1 and 2 and the red-team review. Items marked (unverified) are on the [verification backlog](research/verification-backlog.md)._

## Purpose

The ten risks that matter in WSM's first four months: how each one shows early, and what limits it. There are no tasks and no dates here; they are in [plan.md](../plan.md). This is preparation material, not legal or tax advice.

## Start here

1. Read the ten rows together once. For each limit: is it in place, or still only proposed?
2. Two limits need a founder's answer first: one name on the weekly outreach number (open, Q-02), and each founder's income month written down and shared (open, Q-07).
3. Every Friday, at the review: read the "Early sign" column. The owner of a row says whether its sign has shown. If it has, write it into [progress.md](../progress.md) with what changes.

What to do, and when: [plan.md](../plan.md).

Decided: D-05, D-06 (the rule), D-07, D-08, D-16, D-30, D-31, D-34. Every other decision cited is proposed (Q-01; [decisions](decisions.md)).

## 1. The ten risks

- The list was cut from 26 rows on 10 December 2026 (red-team review). Section 3 says where the others are handled. Row numbers are not reused.
- Owner is a role (D-32): Sales lead, Tech lead or both.
- Rejecting a proposed decision removes the limit in its row.

| ID | Risk | Early sign | What limits it | Owner |
|---|---|---|---|---|
| RK-01 | **Owners take the call for a scam.** Phone-sold websites have a bad name (R11 §1), and an owner who looks WSM up during the pilot finds almost nothing (red-team review) | "Är det här en bluff?" (_Is this a scam?_), or a hang-up within 30 seconds, on most calls | The trust kit, the written yes, the 14 days and published prices (D-24, D-40, D-19). A true line about the company's status in every call (S3 in the [scripts](sales/scripts-sv.md)) | Both |
| RK-02 | **Nobody knows whether owners buy this way.** The plan needs 3 % of approaches to become customers. No close rate is published for this method, and the one Swedish first-hand account ended at two customers (R12 §1). Every price and promise is matched by a competitor; what is left is the ready design and two local people ([offer and pricing](business/offer-and-pricing.md)) | Reply rate under 5 % at 100 approaches; close rate under 1.5 % at 300. "I found the same for 500 a month" is the main objection in the log | The experiment on the first 300 approaches (D-44); the checkpoint (D-06); the prepared answer in offer and pricing, never a discount | Sales |
| RK-27 | **Five paying customers by 9 April is far from certain, even if the guessed 3 % is right.** Paying means the first invoice paid and the 14 days not used (working default, Q-36), so only approaches made up to 5 March can count: about 250, which is seven or eight customers at 3 % and five at 2 % (D-06, our arithmetic) | Fewer approaches made than the milestones in the plan; no written yes when the first 100 approaches are done | The rule itself: fewer than five means the offer, the price or the target changes (D-06, decided). More approaches a week with Haninge leads is open (Q-52) | Both |
| RK-03 | **The weekly outreach number is missed.** Two founders who have never sold. "Both do both" (D-31) leaves nobody answering for the number. No call is recorded (D-24), so nobody hears what goes wrong (Q-46). Refusals and no income wear people down | Two weeks running under 31 approaches; a call block moved for build work; a founder stops logging numbers | One name on the number (D-32; open, Q-02). Two call blocks every working day for both founders, and the Friday review ([plan](../plan.md)) | Sales |
| RK-04 | **The Tyresö list runs out before the checkpoint.** An estimated 630 reachable prospects (310–1,100), nearer 200 with the one measured rate found (R14 §8, R12 §1.3). A prospect is used once: one no ends all contact (D-42, D-43) | Fewer than about 400 usable rows when the list is counted; fewer than about 125 uncontacted Tyresö prospects left | The Haninge list is built before full pace starts (D-51) | Sales |
| RK-28 | **The pilot and the experiment burn the small local pool.** Every practice call that ends in a no removes a business for good, and asking first without a picture is modelled at half the orders per prospect (R12 §3) | A best-scored Tyresö lead in the pilot list, or called without the picture; most pilot calls end in a no | The pilot uses companies WSM can afford to lose, not the best-scored. The best-scored Tyresö leads always get the picture; level 0 only in the pilot, on lower-scored leads and on Haninge leads (D-21, D-44) | Sales |
| RK-29 | **Money runs out before the first customer pays.** The start costs add up to roughly 8,000–26,000 kr, against 5,000–25,000 kr available ([plan](../plan.md), start budget; D-33). No invoice can be sent before F-skatt and the moms number (R13 Q4), so the first money comes in about March. The cash table in the [finance model](business/finance-model.md) has its lowest point about 6,000–7,000 kr below zero on the leanest costs and 17,000–20,000 kr below on the full cost level, before insurance. The founders' own money has to cover that. Base is a target: plan personal money on Low (D-05) | A cost above 500 kr that is not in the start budget; the buffer of two months' fixed costs is used ([partnership outline](company/founder-agreement-outline.md), clause 6); a founder's income month comes close with no customer paying | The start costs are cut to the lean level, in the order agreed in advance (open, Q-40). The 500 kr rule (D-33). Each founder's income month written down (open, Q-07) | Both |
| RK-30 | **An order is taken before the company exists.** It would probably bind the two founders personally, on terms no adviser has read (R13 Q18, low to medium confidence; V-004) | An owner in the pilot wants to buy; a founder is about to put a price or a yes in writing | No offer, order or invoice in the pilot: the holding message (S18) and a meeting instead. No written offer until the organisation number exists and an adviser has read the terms (D-21, D-47) | Both |
| RK-08 | **Either partner can be made to pay a whole company debt** (R13 Q4). Insurance is disaster cover: the usual excess is one price base amount per claim (57,300 kr in 2024, current amount unverified; R06 §4) | A customer claims compensation; a loan, lease or unusually large contract comes up | The liability cap in the terms (D-47); the launch rule (D-48); three insurance quotes (D-46); the move to an aktiebolag at the first trigger (D-29). Q-26 is asked again on the checked facts (R13 Q16) | Both |
| RK-31 | **The first builds take 20–30 hours each, not the 10 in the finance model** (reviewer's estimate, unverified): an untested kit, a first Google profile, a first DNS change, and owners who are slow with content | A site not ready 10 working days after the yes; nothing received from the customer five working days after the yes; more than three builds open at once | The target for the first five customers and the 45-minute intake visit; a build that waits for the customer is parked; real hours are logged per site ([delivery SOP](operations/delivery-sop.md), sections 2 and 4) | Tech |

## 2. What the plan bets on, and how the checkpoint is read

Three tables live elsewhere and are not repeated here.

| What | Where |
|---|---|
| The assumptions behind the numbers, none of them measured yet, and when each is replaced by WSM's own number | [Finance model](business/finance-model.md), "Assumptions" |
| The results that change the plan | Finance model, "Triggers"; [offer and pricing](business/offer-and-pricing.md), "What to measure" |
| The checkpoint table: what each result on 9 April leads to | [plan.md](../plan.md), "Checkpoint" |

What the founders should know when they read them:

- **The rule is decided (D-06):** fewer than 5 paying customers means the offer, the price or the target changes — "not just trying harder" (founder interview). The date and the meaning of "paying" are working defaults (Q-36).
- **Read close rate and minutes together.** 60 minutes per approach at 3 % costs the same as 40 minutes at 2 %: about 43 founder hours per customer (our arithmetic from the finance model).
- **One result is not covered by the checkpoint table:** 0–1 customers after fewer than 300 approaches. It says nothing about the offer; it says the outreach number was missed (RK-03).
- **Who decides if the founders disagree** (open, Q-20): the [partnership outline](company/founder-agreement-outline.md), clauses 4 and 9.
- **What can change,** one thing at a time: the target (two or three trades, Q-22; or Haninge, D-51), the offer (a one-page "Mini", or a start fee on plan B), the price (only on evidence from the objection log), the channel (more visits, D-23). The prepared fallback, "found and correct", is in offer and pricing.

**If WSM stops:**

- Plan C customers own their site.
- Plan A and B customers get the site and its files at no cost (proposed, D-11; open, Q-53). An earlier version said every customer keeps what they paid for; without this promise that was not true for plans A and B.
- Domains are already in the customers' names (D-11).
- What the handelsbolag owes stays a joint debt of both founders (R13 Q4).

## 3. Risks left out of the ten

They have not gone away. Each is handled where the work is done.

| Risk | Where it is handled |
|---|---|
| A written message to a sole trader without valid consent; a lead list whose sources cannot be documented | [Compliance checklist](company/compliance-checklist.md), B1 to B7 (D-25, D-42) |
| A photo, a logo or an AI image in a proposal | Compliance checklist, B12 and B13 (D-41) |
| A launch that breaks the customer's e-mail | [Delivery SOP](operations/delivery-sop.md), section 6 (D-48) |
| Late payers; plan B customers who leave early; cancellations above the model | Delivery SOP, section 10; the triggers in the finance model (D-09, D-10, D-45) |
| The founders disagree at the checkpoint | Partnership outline, clauses 4 and 15 (open, Q-20) |
| Scope creep: logins, booking systems, webshops | D-17, D-36, D-37 |
| Bolagsverket refuses the name | [Name check](company/name-check-wsm.md) (D-50) |
| Telephone-sales law changes after the inquiry has reported (R13 Q2) | [plan.md](../plan.md), Phase 2; compliance checklist, B6 |
| A Google profile that takes weeks to verify (unverified, V-019) | Delivery SOP, section 7 (D-14) |
| Caller-ID apps label the new number as a seller (unverified) | The answer rate, logged every week; visits as a second route (D-23) |
| Decisions that rest on reports not yet fact-checked | [Verification backlog](research/verification-backlog.md) |

Platform limits and tool-price changes were dropped. The limits sit far above the first customers
([architecture](tech/architecture.md), appendix), and tool costs are in the cash table.
