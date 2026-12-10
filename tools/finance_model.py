#!/usr/bin/env python3
"""WSM finance model - first 12 months, SEK excl. moms.

Run:  python3 tools/finance_model.py            (prints Markdown tables)

Everything in ASSUMPTIONS is a guess until WSM has its own numbers.
Change the values, re-run, and paste the output into
docs/business/finance-model.md.  Standard library only.
"""

# ----------------------------------------------------------------------------
# Price list v1 (decided 2026-12-09, see docs/decisions.md D-07)
# ----------------------------------------------------------------------------
PLANS = {
    "A": {"name": "Start + månad", "start": 4900, "monthly": 595},
    "B": {"name": "Bara månad", "start": 0, "monthly": 995},
    "C": {"name": "Engångspris", "start": 12900, "monthly": 0},  # incl. 12 months hosting/support
}
CARE_PLAN_AFTER_YEAR_1 = 295  # plan C, from month 13 (outside this 12-month model)

# ----------------------------------------------------------------------------
# Assumptions (NOT researched facts - replace with measured values)
# ----------------------------------------------------------------------------
ASSUMPTIONS = {
    "plan_mix": {"A": 0.60, "B": 0.25, "C": 0.15},  # share of new customers per plan
    "variable_cost_per_site": 40,     # kr/month: domain share, forms/monitoring, invoice fees
    "one_off_cost_per_customer": 300, # kr: domain registration, travel, stock assets
    "fixed_overhead": 3000,           # kr/month: AI tools, bookkeeping, phones, insurance, own site
    "close_rate": 0.03,               # paying customers per personalised approach (untested guess)
    "minutes_per_approach": 40,       # qualify + personalised design + first contact + follow-ups
    "delivery_hours_per_customer": 10,  # meeting, content, build, Google profile, launch
    "support_minutes_per_site": 20,   # per live site per month ("they message us, we do it")
    "founder_hours_per_month": 2 * 140,  # two founders, productive hours
    "approaches_per_week": 31,        # the weekly outreach target (plan.md); spent whether or not anyone buys
}

# ----------------------------------------------------------------------------
# Cash assumptions, December 2026 - June 2027 (added after the red-team review)
# Costs are the items in the "Start budget" table in plan.md. Insurance is left
# out: no insurer publishes a premium (D-46).
# ----------------------------------------------------------------------------
CASH = {
    "months": ["Dec 2026", "Jan 2027", "Feb 2027", "Mar 2027", "Apr 2027", "May 2027", "Jun 2027"],
    # one-off costs by calendar month, lean and full case
    "one_off": {
        "lean": {0: 1800 + 220,           # handelsbolag registration, WSM's domain
                 1: 250 + 1850},          # beneficial-owner filing, Företagarna (legal phone line)
        "full": {0: 1800 + 1500 + 330,    # + partnership agreement document
                 1: 250 + 2500 + 1850},   # + a bank start fee
    },
    # running costs per month: mail and mobile + AI coding subscription, from December
    "running": {"lean": 200 + 220, "full": 330 + 2200},
    "bookkeeping": {"lean": 350, "full": 400},   # from February, the first month an invoice can exist
    "hosting_plan": 55,                          # paid form-handler plan, from the first live site
    # No invoice before F-skatt and the moms number (late January to late February, R13 Q4):
    "first_cash_month": 3,        # index into "months": March 2027
    "payment_lag_months": 1,      # written yes -> build -> approval -> invoice -> 10 days to pay
    "late_share": 0.20,           # share of monthly fees paid a month late (D-45: plan on 15-25 %)
    "founding_customers": 5,      # D-18: half the start fee on plan A, 2 450 kr off plan C, nothing on B
    "founding_discount": {"A": 2450, "B": 0, "C": 2450},
    "refunds": 1,                 # one early customer uses the 14 days (D-40) and is paid back
    "refund_month": 4,            # April 2027
}

SCENARIOS = {
    # new paying customers per month (month 1 = first full month of real outreach)
    "Low":  {"new": [0, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2], "churn": 0.06},
    "Base": {"new": [1, 2, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4], "churn": 0.04},
    "High": {"new": [2, 3, 4, 5, 6, 6, 6, 6, 6, 6, 6, 6], "churn": 0.025},
}


def hours_per_customer(close_rate=None):
    """Founder hours to win AND deliver one customer, including all the approaches that fail."""
    a = ASSUMPTIONS
    rate = close_rate or a["close_rate"]
    return (1 / rate) * a["minutes_per_approach"] / 60 + a["delivery_hours_per_customer"]


def run(scenario):
    a = ASSUMPTIONS
    mix = a["plan_mix"]
    active = {"A": 0.0, "B": 0.0, "C": 0.0}
    rows, cumulative, total_new = [], 0.0, 0
    for month, new in enumerate(scenario["new"], start=1):
        # churn hits last month's subscription base (plans A and B; C is prepaid for 12 months)
        for p in ("A", "B"):
            active[p] *= 1 - scenario["churn"]
        for p in PLANS:
            active[p] += new * mix[p]
        total_new += new
        start_fees = sum(new * mix[p] * PLANS[p]["start"] for p in PLANS)
        recurring = sum(active[p] * PLANS[p]["monthly"] for p in PLANS)
        live_sites = sum(active.values())
        costs = (a["fixed_overhead"] + live_sites * a["variable_cost_per_site"]
                 + new * a["one_off_cost_per_customer"])
        profit = start_fees + recurring - costs
        cumulative += profit
        # Hours SPENT, sale or no sale: outreach at the weekly target (or what this month's
        # sales need at the assumed close rate, if that is more), delivery, and support.
        # Minutes per approach include the time spent on leads that were never reached.
        approaches = max(a["approaches_per_week"] * 4.33, new / a["close_rate"])
        hours = (approaches * a["minutes_per_approach"] / 60
                 + new * a["delivery_hours_per_customer"]
                 + live_sites * a["support_minutes_per_site"] / 60)
        rows.append({
            "month": month, "new": new, "total_new": total_new, "live": live_sites,
            "start_fees": start_fees, "recurring": recurring, "costs": costs,
            "profit": profit, "cumulative": cumulative, "hours": hours,
        })
    return rows


def kr(x):
    return f"{x:,.0f}".replace(",", " ")


def table(name, scenario):
    rows = run(scenario)
    out = [f"### {name} scenario (monthly churn {scenario['churn']:.1%} on plans A and B)", "",
           "| Month | New | Signed total | Live sites | Start fees + one-off | Recurring | Costs | Profit | Cumulative | Founder hours spent |",
           "|---|---|---|---|---|---|---|---|---|---|"]
    for r in rows:
        out.append(f"| {r['month']} | {r['new']} | {r['total_new']} | {r['live']:.1f} | {kr(r['start_fees'])} | "
                   f"{kr(r['recurring'])} | {kr(r['costs'])} | {kr(r['profit'])} | {kr(r['cumulative'])} | "
                   f"{r['hours']:.0f} of {ASSUMPTIONS['founder_hours_per_month']} |")
    return "\n".join(out), rows


def year_one_value():
    out = ["| Plan | Start | Monthly | Customer pays in year 1 | In year 2 | Paid after 3 months if they cancel |",
           "|---|---|---|---|---|---|"]
    for key, p in PLANS.items():
        y1 = p["start"] + 12 * p["monthly"]
        y2 = 12 * (p["monthly"] or CARE_PLAN_AFTER_YEAR_1)
        m3 = p["start"] + 3 * p["monthly"]
        out.append(f"| {key}. {p['name']} | {kr(p['start'])} | {kr(p['monthly'])} | {kr(y1)} | {kr(y2)} | {kr(m3)} |")
    return "\n".join(out)


def steady_state(target_profit):
    """Live subscription sites needed for a monthly profit target, ignoring new-sale income."""
    a = ASSUMPTIONS
    mix_ab = a["plan_mix"]["A"] + a["plan_mix"]["B"]
    avg_fee = (a["plan_mix"]["A"] * PLANS["A"]["monthly"] + a["plan_mix"]["B"] * PLANS["B"]["monthly"]) / mix_ab
    margin = avg_fee - a["variable_cost_per_site"]
    return (target_profit + a["fixed_overhead"]) / margin, avg_fee


def break_even_hours():
    a = ASSUMPTIONS
    h = hours_per_customer()
    out = [f"| Plan | Net income if the customer stays 3 / 6 / 12 / 24 months | Per founder-hour ({h:.0f} h per won customer) at 3 / 6 / 12 / 24 months |",
           "|---|---|---|"]
    for key, p in PLANS.items():
        inc, per_h = [], []
        for m in (3, 6, 12, 24):
            if key == "C":
                income = p["start"] + max(0, m - 12) * CARE_PLAN_AFTER_YEAR_1
            else:
                income = p["start"] + m * p["monthly"]
            income -= a["one_off_cost_per_customer"] + m * a["variable_cost_per_site"]
            inc.append(kr(income))
            per_h.append(kr(income / h))
        out.append(f"| {key}. {p['name']} | {' / '.join(inc)} | {' / '.join(per_h)} kr/h |")
    return "\n".join(out)


def sensitivity():
    """Base scenario's new-customer path under different monthly cancellation rates."""
    out = ["| Monthly cancellations (plans A and B) | Live sites, month 12 | Recurring revenue, month 12 | Profit, month 12 | Cumulative profit, 12 months |",
           "|---|---|---|---|---|"]
    for churn in (0.025, 0.04, 0.05, 0.07, 0.10):
        rows = run({"new": SCENARIOS["Base"]["new"], "churn": churn})
        last = rows[-1]
        out.append(f"| {churn:.1%} | {last['live']:.1f} | {kr(last['recurring'])} | {kr(last['profit'])} | {kr(last['cumulative'])} |")
    return "\n".join(out)


def funnel():
    a = ASSUMPTIONS
    out = ["| Close rate | Approaches per customer | Founder hours per won customer | Approaches per week for 2 / 4 / 6 customers a month | Most customers two founders can win and deliver per month |",
           "|---|---|---|---|---|"]
    for rate in (0.01, 0.02, 0.03, 0.05, 0.08):
        per = 1 / rate
        h = hours_per_customer(rate)
        weekly = " / ".join(f"{n * per / 4.33:.0f}" for n in (2, 4, 6))
        cap = a["founder_hours_per_month"] * 0.75 / h   # keep 25% for admin, tooling, support
        out.append(f"| {rate:.0%} | {per:.0f} | {h:.0f} | {weekly} | {cap:.1f} |")
    return "\n".join(out)


def founding_discount_total(scenario):
    """Expected discount by model month for the first five customers (D-18), at the plan mix."""
    a, c = ASSUMPTIONS, CASH
    per_customer = sum(a["plan_mix"][p] * c["founding_discount"][p] for p in PLANS)
    left, out = c["founding_customers"], []
    for new in scenario["new"]:
        n = min(left, new)
        left -= n
        out.append(n * per_customer)
    return out


def expected_first_invoice_founding():
    """What one founding customer pays on the first invoice, at the plan mix (D-09, D-18)."""
    a, c = ASSUMPTIONS, CASH
    return sum(a["plan_mix"][p] * (PLANS[p]["start"] - c["founding_discount"][p] + PLANS[p]["monthly"])
               for p in PLANS)


def cash_table(name, scenario):
    """Money in and out by calendar month. Model month 1 is treated as January 2027."""
    a, c = ASSUMPTIONS, CASH
    rows = run(scenario)
    discount = founding_discount_total(scenario)
    lag, first = c["payment_lag_months"], c["first_cash_month"]

    def model(t):          # calendar index -> model-month row (None before January)
        return rows[t - 1] if 1 <= t <= len(rows) else None

    def recurring_due(t):  # monthly fees of the sites that are live in calendar month t
        r = model(t - lag)
        return r["recurring"] if (r and t >= first) else 0.0

    out = [f"### Cash, {name} scenario", "",
           "| Month | Customers signed | Cash in | Cash out, lean | Cash out, full | Cumulative, lean | Cumulative, full |",
           "|---|---|---|---|---|---|---|"]
    cum = {"lean": 0.0, "full": 0.0}
    low = {"lean": (0.0, ""), "full": (0.0, "")}
    for t, label in enumerate(c["months"]):
        signed = model(t)["new"] if model(t) else 0
        cash_in = 0.0
        if t >= first:
            # start fees: everyone signed before invoicing was possible pays in the first cash month
            signed_months = range(1, t - lag + 1) if t == first else [t - lag]
            for m in signed_months:
                if 1 <= m <= len(rows):
                    cash_in += rows[m - 1]["start_fees"] - discount[m - 1]
            cash_in += (1 - c["late_share"]) * recurring_due(t) + c["late_share"] * recurring_due(t - 1)
        if t == c["refund_month"] and sum(r["new"] for r in rows[:max(0, t - lag)]) >= c["refunds"]:
            cash_in -= c["refunds"] * expected_first_invoice_founding()
        live = model(t - lag)["live"] if (model(t - lag) and t >= first) else 0.0
        per_customer = signed * a["one_off_cost_per_customer"] + live * a["variable_cost_per_site"]
        cells = {}
        for case in ("lean", "full"):
            cost = (c["one_off"][case].get(t, 0) + c["running"][case]
                    + (c["bookkeeping"][case] if t >= 2 else 0)
                    + (c["hosting_plan"] if live > 0 else 0) + per_customer)
            cum[case] += cash_in - cost
            if cum[case] < low[case][0]:
                low[case] = (cum[case], label)
            cells[case] = cost
        out.append(f"| {label} | {signed} | {kr(cash_in)} | {kr(cells['lean'])} | {kr(cells['full'])} | "
                   f"{kr(cum['lean'])} | {kr(cum['full'])} |")
    return "\n".join(out), low


if __name__ == "__main__":
    print("## Funnel and capacity\n")
    print(funnel())
    print("\n## What one customer is worth\n")
    print(year_one_value())
    print("\n## Net income per customer by how long they stay (after variable costs)\n")
    print(break_even_hours())
    print("\n## 12-month scenarios\n")
    summary = []
    for name, sc in SCENARIOS.items():
        text, rows = table(name, sc)
        print(text + "\n")
        last = rows[-1]
        m3 = rows[2]
        summary.append((name, m3["total_new"], last["total_new"], last["live"], last["recurring"],
                        last["profit"], last["cumulative"],
                        min(r["cumulative"] for r in rows)))
    print("## Summary\n")
    print("| Scenario | Signed by end of month 3 | Signed in 12 months | Live sites, month 12 | Recurring revenue, month 12 | Profit, month 12 | Cumulative profit, 12 months | Lowest cumulative profit (not cash: see the cash table) |")
    print("|---|---|---|---|---|---|---|---|")
    for s in summary:
        print(f"| {s[0]} | {s[1]} | {s[2]} | {s[3]:.1f} | {kr(s[4])} | {kr(s[5])} | {kr(s[6])} | {kr(s[7])} |")
    print("\n## Cash month by month, December 2026 to June 2027\n")
    lows = []
    for name in ("Low", "Base"):
        text, low = cash_table(name, SCENARIOS[name])
        print(text + "\n")
        lows.append((name, low))
    print("| Scenario | Lowest cash point, lean costs | Lowest cash point, full costs |")
    print("|---|---|---|")
    for name, low in lows:
        print(f"| {name} | {kr(low['lean'][0])} kr in {low['lean'][1]} | {kr(low['full'][0])} kr in {low['full'][1]} |")
    print(f"\nFounding-customer price: {kr(sum(founding_discount_total(SCENARIOS['Base'])))} kr less in start fees "
          f"at the plan mix (at most {kr(CASH['founding_customers'] * 2450)} kr). "
          f"One refund: {kr(expected_first_invoice_founding())} kr.")
    print("\n## Sensitivity: what cancellations do to the Base scenario\n")
    print(sensitivity())
    print("\n## Subscription base needed for a profit target (recurring income only)\n")
    print("| Monthly profit target | Live subscription sites needed | Average monthly fee used |")
    print("|---|---|---|")
    for target in (20000, 35000, 60000):
        n, fee = steady_state(target)
        print(f"| {kr(target)} | {n:.0f} | {kr(fee)} |")
