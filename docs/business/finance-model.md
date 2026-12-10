# Finance model — first 12 months

_Version 1.2, 10 December 2026 (after research runs 1 and 2 and the red-team review). SEK excluding moms. "Profit" means what is left for the two founders
**before** their own social fees and income tax._

The tables below are printed by [`tools/finance_model.py`](../../tools/finance_model.py). To test a
different assumption, change it at the top of that file, run `python3 tools/finance_model.py`, and
paste the output over the generated section of this document.

## What the model says

1. **The 12-month goal (30,000–40,000 kr/month, D-05) is the Base scenario:** 1, 2, 3 and then
   4 new customers a month. That gives about 42 signed customers, 36 live sites and about
   35,000 kr profit in month 12.
2. **More than half of that month-12 profit still comes from start fees on new sales.** Recurring
   income alone is about 21,000 kr/month at that point. If selling stops, income drops to the
   recurring part. Living on recurring income alone at this level takes about 56 live subscription
   sites.
3. **The close rate decides everything.** At 3 % (one customer per 33 personalised approaches),
   4 customers a month needs about 31 approaches a week and uses roughly half of both founders'
   working time. At 1 % the same result is out of reach for two people.
4. **Cash runs out before the first customer pays unless costs are kept lean.** The 12-month
   tables start in January and book a start fee the month a customer signs. In reality money goes
   out from December and no invoice can be sent before F-skatt arrives, so the first cash comes in
   March. The cash table shows the lowest point: about 6,000–7,000 kr below zero in February on the
   cheapest tools, and 17,000–20,000 kr below zero on the full cost level — before insurance and
   any paid legal check. The founders have 5,000–25,000 kr (D-33). On the Low scenario with full
   costs the account is still below zero at the end of June.
5. **Plan B with no binding is the weak spot.** A plan B customer who leaves after 3 months has paid
   2,985 kr for about 32 hours of founder time — about 80 kr an hour after variable costs.
6. **The 3-month checkpoint (D-06) is harder than the scenarios make it look.** Base has 6 signed
   customers after month 3, Low has 2. But the checkpoint counts paying customers — first invoice
   paid by 9 April (working default, Q-36) — and only approaches made up to about 5 March can get
   that far: about 250 of them. At the guessed 3 % that is seven or eight customers; at 2 % it is
   five. Fewer than 5 means the business is on the Low track.
7. **Base is a target, not a forecast.** Its two key inputs are guesses that the research could not
   support: nobody publishes a close rate for this way of selling (R12), and the benchmark for
   subscriptions without a binding period is 5–7 % cancellations a month, not 4 % (R02). The
   sensitivity table below shows what that costs. **Plan personal money on the Low scenario:** about
   20 customers and about 15,000 kr a month in month 12.

## Assumptions

None of these are measured yet. Each one is replaced by WSM's own number as soon as there is one.

| Assumption | Value | Where it comes from | Replace with real data after |
|---|---|---|---|
| Close rate (paying customers per personalised approach) | 3 % | Guess. No benchmark exists for this method; the nearest is 2.3 % of cold calls ending in a booked meeting (R12) | 300 approaches |
| Time per approach (qualify, personalised design, call attempts, follow-ups) | 40 minutes | Target, see D-20. It includes the time spent on leads that were never reached (an approach is a business where the owner was reached or a message delivered) | 50 approaches |
| Approaches per week | 31 | The weekly target in [`plan.md`](../../plan.md). The hours are spent whether or not anyone buys, so a month without a sale still shows about 90 hours | Every week |
| Delivery time per customer (meeting, content, build, Google profile, launch) | 10 hours | Target. It will not hold for the first five customers: an untested kit, a first Google profile, a first DNS change (reviewer's estimate 20–30 hours each, unverified) | 5 customers |
| Support time per live site | 20 minutes/month | R02 planning figure; the included allowance is 60 minutes (D-13) | 10 live sites, 2 months |
| Plan mix of new customers | A 60 % · B 25 % · C 15 % | Guess; A is the lead offer | 10 customers |
| Monthly cancellations, plans A and B | 4 % (Low 6 %, High 2.5 %) | Optimistic. R02: 3 % is a reasonable plan after a minimum term, 5–7 % for no-commitment plans, 1.5 % a floor. WSM has no minimum term; the start fee on plan A is the only commitment. See the sensitivity table | 6 months |
| Variable cost per live site | 40 kr/month | R04 (not fact-checked) puts hosting and domain at 19–33 kr a month, nearly all of it the .se fee (223–329 kr a year); the rest is invoicing and payment fees | First invoices from suppliers |
| One-off cost per new customer | 300 kr | Our own estimate for domain registration and travel; no report prices it | 5 customers |
| Fixed costs | 3,000 kr/month | R06 (not fact-checked) prices the tools without AI at about 620–1,710 kr a month in month 1; AI subscriptions add about 440–2,200 kr (R04). The two fit inside 3,000 kr only with the cheaper AI plans | First 2 months of real costs |
| Founder time available | 2 × 140 productive hours/month | 75 % of it counted as available for winning and delivering customers | — |
| Start-up and running costs in the cash table | Lean: about 4,100 kr one-off, then 420–825 kr a month. Full: about 8,200 kr one-off, then 2,530–2,985 kr a month | The items in the start budget in [`plan.md`](../../plan.md) (R10, R13; R04 and R06, not fact-checked). Insurance is left out: no premium is published (D-46) | First supplier invoices |
| When money first comes in | March 2027; after that one month from the written yes to the paid first invoice | No invoice before F-skatt and the moms number, late January to late February (R13 Q4); 10 working days to build and 10 days to pay (D-09) | The first invoice |
| Monthly fees paid a month late | 20 % | D-45 says plan on 15–25 % (R11 §5.4) | 3 months of invoices |
| Founding-customer price and refunds | First 5 customers at the founding price (D-18); one of them uses the 14 days and is paid back (D-40) | Our own assumption | 5 customers |

What is **not** in the model: moms (it passes through), the founders' own tax and social fees, invoices
that are never paid, insurance, income from paid extras (D-15), and care-plan income from plan C customers after their
first year.

---

<!-- GENERATED: output of tools/finance_model.py — do not edit by hand -->

## Funnel and capacity

| Close rate | Approaches per customer | Founder hours per won customer | Approaches per week for 2 / 4 / 6 customers a month | Most customers two founders can win and deliver per month |
|---|---|---|---|---|
| 1% | 100 | 77 | 46 / 92 / 139 | 2.7 |
| 2% | 50 | 43 | 23 / 46 / 69 | 4.8 |
| 3% | 33 | 32 | 15 / 31 / 46 | 6.5 |
| 5% | 20 | 23 | 9 / 18 / 28 | 9.0 |
| 8% | 12 | 18 | 6 / 12 / 17 | 11.5 |

## What one customer is worth

| Plan | Start | Monthly | Customer pays in year 1 | In year 2 | Paid after 3 months if they cancel |
|---|---|---|---|---|---|
| A. Start + månad | 4 900 | 595 | 12 040 | 7 140 | 6 685 |
| B. Bara månad | 0 | 995 | 11 940 | 11 940 | 2 985 |
| C. Engångspris | 12 900 | 0 | 12 900 | 3 540 | 12 900 |

## Net income per customer by how long they stay (after variable costs)

| Plan | Net income if the customer stays 3 / 6 / 12 / 24 months | Per founder-hour (32 h per won customer) at 3 / 6 / 12 / 24 months |
|---|---|---|
| A. Start + månad | 6 265 / 7 930 / 11 260 / 17 920 | 194 / 246 / 349 / 556 kr/h |
| B. Bara månad | 2 565 / 5 430 / 11 160 / 22 620 | 80 / 169 / 346 / 702 kr/h |
| C. Engångspris | 12 480 / 12 360 / 12 120 / 15 180 | 387 / 384 / 376 / 471 kr/h |

## 12-month scenarios

### Low scenario (monthly churn 6.0% on plans A and B)

| Month | New | Signed total | Live sites | Start fees + one-off | Recurring | Costs | Profit | Cumulative | Founder hours spent |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 0.0 | 0 | 0 | 3 000 | -3 000 | -3 000 | 89 of 280 |
| 2 | 1 | 1 | 1.0 | 4 875 | 606 | 3 340 | 2 141 | -859 | 100 of 280 |
| 3 | 1 | 2 | 1.9 | 4 875 | 1 175 | 3 378 | 2 672 | 1 813 | 100 of 280 |
| 4 | 2 | 4 | 3.9 | 9 750 | 2 316 | 3 754 | 8 312 | 10 125 | 111 of 280 |
| 5 | 2 | 6 | 5.7 | 9 750 | 3 389 | 3 826 | 9 312 | 19 438 | 111 of 280 |
| 6 | 2 | 8 | 7.4 | 9 750 | 4 397 | 3 895 | 10 252 | 29 690 | 112 of 280 |
| 7 | 2 | 10 | 9.0 | 9 750 | 5 345 | 3 960 | 11 135 | 40 824 | 112 of 280 |
| 8 | 2 | 12 | 10.5 | 9 750 | 6 235 | 4 022 | 11 963 | 52 788 | 113 of 280 |
| 9 | 2 | 14 | 12.0 | 9 750 | 7 073 | 4 081 | 12 742 | 65 529 | 113 of 280 |
| 10 | 2 | 16 | 13.4 | 9 750 | 7 860 | 4 137 | 13 473 | 79 002 | 114 of 280 |
| 11 | 2 | 18 | 14.8 | 9 750 | 8 600 | 4 191 | 14 159 | 93 161 | 114 of 280 |
| 12 | 2 | 20 | 16.0 | 9 750 | 9 295 | 4 242 | 14 804 | 107 965 | 115 of 280 |

### Base scenario (monthly churn 4.0% on plans A and B)

| Month | New | Signed total | Live sites | Start fees + one-off | Recurring | Costs | Profit | Cumulative | Founder hours spent |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 1.0 | 4 875 | 606 | 3 340 | 2 141 | 2 141 | 100 of 280 |
| 2 | 2 | 3 | 3.0 | 9 750 | 1 793 | 3 719 | 7 824 | 9 965 | 110 of 280 |
| 3 | 3 | 6 | 5.9 | 14 625 | 3 539 | 4 135 | 14 029 | 23 994 | 121 of 280 |
| 4 | 4 | 10 | 9.7 | 19 500 | 5 820 | 4 587 | 20 733 | 44 727 | 133 of 280 |
| 5 | 4 | 14 | 13.3 | 19 500 | 8 010 | 4 734 | 22 777 | 67 504 | 134 of 280 |
| 6 | 4 | 18 | 16.9 | 19 500 | 10 113 | 4 876 | 24 737 | 92 241 | 135 of 280 |
| 7 | 4 | 22 | 20.3 | 19 500 | 12 131 | 5 013 | 26 618 | 118 860 | 136 of 280 |
| 8 | 4 | 26 | 23.6 | 19 500 | 14 069 | 5 146 | 28 423 | 147 283 | 137 of 280 |
| 9 | 4 | 30 | 26.9 | 19 500 | 15 929 | 5 274 | 30 155 | 177 438 | 138 of 280 |
| 10 | 4 | 34 | 30.0 | 19 500 | 17 715 | 5 398 | 31 817 | 209 255 | 139 of 280 |
| 11 | 4 | 38 | 33.0 | 19 500 | 19 429 | 5 519 | 33 411 | 242 666 | 140 of 280 |
| 12 | 4 | 42 | 35.9 | 19 500 | 21 075 | 5 635 | 34 940 | 277 606 | 141 of 280 |

### High scenario (monthly churn 2.5% on plans A and B)

| Month | New | Signed total | Live sites | Start fees + one-off | Recurring | Costs | Profit | Cumulative | Founder hours spent |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 2 | 2 | 2.0 | 9 750 | 1 212 | 3 680 | 7 282 | 7 282 | 110 of 280 |
| 2 | 3 | 5 | 5.0 | 14 625 | 2 998 | 4 098 | 13 525 | 20 807 | 121 of 280 |
| 3 | 4 | 9 | 8.9 | 19 500 | 5 347 | 4 554 | 20 292 | 41 099 | 132 of 280 |
| 4 | 5 | 14 | 13.7 | 24 375 | 8 242 | 5 047 | 27 570 | 68 669 | 166 of 280 |
| 5 | 6 | 20 | 19.4 | 29 250 | 11 670 | 5 575 | 35 345 | 104 014 | 200 of 280 |
| 6 | 6 | 26 | 25.0 | 29 250 | 15 013 | 5 799 | 38 464 | 142 478 | 202 of 280 |
| 7 | 6 | 32 | 30.4 | 29 250 | 18 272 | 6 018 | 41 504 | 183 983 | 203 of 280 |
| 8 | 6 | 38 | 35.8 | 29 250 | 21 450 | 6 232 | 44 468 | 228 450 | 205 of 280 |
| 9 | 6 | 44 | 41.0 | 29 250 | 24 548 | 6 442 | 47 356 | 275 806 | 207 of 280 |
| 10 | 6 | 50 | 46.2 | 29 250 | 27 569 | 6 647 | 50 171 | 325 978 | 209 of 280 |
| 11 | 6 | 56 | 51.2 | 29 250 | 30 514 | 6 849 | 52 915 | 378 893 | 210 of 280 |
| 12 | 6 | 62 | 56.1 | 29 250 | 33 386 | 7 046 | 55 590 | 434 483 | 212 of 280 |

## Summary

| Scenario | Signed by end of month 3 | Signed in 12 months | Live sites, month 12 | Recurring revenue, month 12 | Profit, month 12 | Cumulative profit, 12 months | Lowest cumulative profit (not cash: see the cash table) |
|---|---|---|---|---|---|---|---|
| Low | 2 | 20 | 16.0 | 9 295 | 14 804 | 107 965 | -3 000 |
| Base | 6 | 42 | 35.9 | 21 075 | 34 940 | 277 606 | 2 141 |
| High | 9 | 62 | 56.1 | 33 386 | 55 590 | 434 483 | 7 282 |

## Cash month by month, December 2026 to June 2027

### Cash, Low scenario

| Month | Customers signed | Cash in | Cash out, lean | Cash out, full | Cumulative, lean | Cumulative, full |
|---|---|---|---|---|---|---|
| Dec 2026 | 0 | 0 | 2 440 | 6 160 | -2 440 | -6 160 |
| Jan 2027 | 0 | 0 | 2 520 | 7 130 | -4 960 | -13 290 |
| Feb 2027 | 1 | 0 | 1 070 | 3 230 | -6 030 | -16 520 |
| Mar 2027 | 1 | 3 522 | 1 165 | 3 325 | -3 673 | -16 323 |
| Apr 2027 | 2 | 456 | 1 503 | 3 663 | -4 720 | -19 530 |
| May 2027 | 2 | 8 163 | 1 579 | 3 739 | 1 864 | -15 106 |
| Jun 2027 | 2 | 11 087 | 1 651 | 3 811 | 11 299 | -7 831 |

### Cash, Base scenario

| Month | Customers signed | Cash in | Cash out, lean | Cash out, full | Cumulative, lean | Cumulative, full |
|---|---|---|---|---|---|---|
| Dec 2026 | 0 | 0 | 2 440 | 6 160 | -2 440 | -6 160 |
| Jan 2027 | 1 | 0 | 2 820 | 7 430 | -5 260 | -13 590 |
| Feb 2027 | 2 | 0 | 1 370 | 3 530 | -6 630 | -17 120 |
| Mar 2027 | 3 | 10 547 | 1 844 | 4 004 | 2 073 | -10 577 |
| Apr 2027 | 4 | 10 496 | 2 260 | 4 420 | 10 310 | -4 500 |
| May 2027 | 4 | 24 864 | 2 412 | 4 572 | 32 762 | 15 792 |
| Jun 2027 | 4 | 27 072 | 2 559 | 4 719 | 57 275 | 38 145 |

| Scenario | Lowest cash point, lean costs | Lowest cash point, full costs |
|---|---|---|
| Low | -6 030 kr in Feb 2027 | -19 530 kr in Apr 2027 |
| Base | -6 630 kr in Feb 2027 | -17 120 kr in Feb 2027 |

Founding-customer price: 9 188 kr less in start fees at the plan mix (at most 12 250 kr). One refund: 3 643 kr.

## Sensitivity: what cancellations do to the Base scenario

| Monthly cancellations (plans A and B) | Live sites, month 12 | Recurring revenue, month 12 | Profit, month 12 | Cumulative profit, 12 months |
|---|---|---|---|---|
| 2.5% | 38.0 | 22 595 | 36 375 | 283 488 |
| 4.0% | 35.9 | 21 075 | 34 940 | 277 606 |
| 5.0% | 34.6 | 20 133 | 34 051 | 273 893 |
| 7.0% | 32.1 | 18 405 | 32 420 | 266 933 |
| 10.0% | 29.0 | 16 159 | 30 300 | 257 550 |

## Subscription base needed for a profit target (recurring income only)

| Monthly profit target | Live subscription sites needed | Average monthly fee used |
|---|---|---|
| 20 000 | 34 | 713 |
| 35 000 | 56 | 713 |
| 60 000 | 94 | 713 |

<!-- END GENERATED -->

---

## How to read the tables

- **Funnel and capacity.** "Founder hours per won customer" includes all the approaches that lead
  nowhere. The last column keeps a quarter of working time for admin, tooling and support.
- **Net income per founder-hour.** This is the number to compare with a job. At a 3 % close rate a
  plan A customer who stays a year pays about 350 kr per hour of the work it took to win and
  deliver them; one who stays two years, about 560 kr. Raising the close rate or cutting minutes per
  approach lifts every figure in that table.
- **Sensitivity.** In the first year cancellations move the month-12 profit by a few thousand
  kronor, because start fees from new sales carry most of it; the close rate moves everything.
  Cancellations decide year two, when income is supposed to come from the base.
- **Scenarios.** Month 1 is the first full month of outreach (11 January – 7 February 2027). "Live
  sites" is fractional because cancellations are applied as a percentage. "Founder hours spent" is
  outreach at the weekly target, plus delivery and support.
- **Cash.** The cash table treats model month 1 as January 2027 and moves every payment to when it
  can really arrive. "Lean" is the cheapest tools in the start budget; "full" matches the 3,000 kr a
  month that the scenarios use. The lowest cumulative figure is the money the founders must have
  put in by then.

## From profit to money in the pocket

In a handelsbolag each partner is taxed personally on half the profit, with social fees
(*egenavgifter*, 28.97 % in 2026) and income tax on top (R13 Q7). As a rough guide, 35,000 kr/month
in profit is 17,500 kr each before tax, and noticeably less after — the exact figure depends on
municipality and deductions _(unverified: no report calculates it; use Skatteverket's own tools and
see the [company set-up notes](../company/company-setup-sweden.md))_. Plan living costs on the after-tax
figure, not on the profit line.

## Triggers

| If, after… | …the real number is | Then |
|---|---|---|
| 100 approaches | Reply rate under 5 % | The first message or the design is not landing: change the opener and the mock-up before making more |
| 300 approaches | Close rate under 1.5 % | The model does not work as designed: change target, offer or channel at the checkpoint (D-06). If five customers have paid all the same, the count wins, but the hours per customer are looked at too (Q-36) |
| 300 approaches | Close rate above 5 % | Raise prices for new customers (see the price-change table in [offer and pricing](offer-and-pricing.md)) |
| 10 customers | More than 4 chose plan B | Add a start fee to plan B |
| 10 live sites, 2 months | Support above 40 minutes per site per month | Tighten the change allowance or raise the monthly fee |
| 6 months | Cancellations above 6 % a month | Review the no-binding rule (D-08) with real data |
