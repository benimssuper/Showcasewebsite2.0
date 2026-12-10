/**
 * Price list v1 (D-07), excl. moms. The one place in the code where a price
 * is written down; every amount incl. moms is calculated from these.
 *
 * Source: docs/business/offer-and-pricing.md and S11 in docs/sales/scripts-sv.md.
 * Change a price there first, then here; tests/unit/parity.test.ts compares
 * the two.
 */
export const prices = {
  /** A. Start + månad, the lead offer */
  a: { start: 4900, monthly: 595 },
  /** B. Bara månad */
  b: { start: 0, monthly: 995 },
  /** C. Engångspris, with hosting and support for 12 months */
  c: { oneOff: 12900, includedMonths: 12, carePlanMonthly: 295 },
  /**
   * Buy-out on plans A and B, falling month by month (D-12, proposed). On A it
   * starts at the one-off price minus the list start fee; on B at the one-off
   * price.
   */
  buyOut: {
    a: { perMonth: 300 },
    b: { perMonth: 500 },
    freeAfterMonths: 24,
  },
} as const;
