#!/usr/bin/env python3
"""WSM finance model - first 12 months, SEK excl. moms.

Run:  python3 tools/finance_model.py            (prints Markdown tables)

Everything in ASSUMPTIONS is a guess until WSM has its own numbers.
Change the values, re-run, and paste the output into
docs/business/finance-model.md.  Standard library only.
"""

# ----------------------------------------------------------------------------
# Price list v1 (decided 2026-12-09, see docs/decisions.md D-05)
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
        hours = (new * hours_per_customer()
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
           "| Month | New | Signed total | Live sites | Start fees + one-off | Recurring | Costs | Profit | Cumulative | Founder hours used |",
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
    print("| Scenario | Signed by end of month 3 | Signed in 12 months | Live sites, month 12 | Recurring revenue, month 12 | Profit, month 12 | Cumulative profit, 12 months | Lowest cumulative point |")
    print("|---|---|---|---|---|---|---|---|")
    for s in summary:
        print(f"| {s[0]} | {s[1]} | {s[2]} | {s[3]:.1f} | {kr(s[4])} | {kr(s[5])} | {kr(s[6])} | {kr(s[7])} |")
    print("\n## Sensitivity: what cancellations do to the Base scenario\n")
    print(sensitivity())
    print("\n## Subscription base needed for a profit target (recurring income only)\n")
    print("| Monthly profit target | Live subscription sites needed | Average monthly fee used |")
    print("|---|---|---|")
    for target in (20000, 35000, 60000):
        n, fee = steady_state(target)
        print(f"| {kr(target)} | {n:.0f} | {kr(fee)} |")
