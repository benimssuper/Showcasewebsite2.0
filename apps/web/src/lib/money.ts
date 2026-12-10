/**
 * Money in Swedish format, from one source of prices (spec section 8).
 *
 * The site writes amounts the Swedish way: a space between thousands and a
 * comma before öre ("1 243,75 kr"). The spaces are non-breaking so that an
 * amount never wraps across two lines.
 */

/** Swedish moms on WSM's services, 25 % (D-49, R13 Q6). */
export const MOMS_RATE = 0.25;

const NBSP = ' ';

/** Price incl. moms, rounded to whole öre. */
export function inclMoms(exclMoms: number): number {
  return Math.round(exclMoms * (1 + MOMS_RATE) * 100) / 100;
}

/**
 * "4 900", "743,75", "1 243,75", "3 062,50". Whole kronor have no decimals;
 * any other amount has exactly two.
 */
export function formatAmount(amount: number): string {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error(`Not a price: ${amount}`);
  }
  const whole = Number.isInteger(amount);
  const [kronor, ore] = amount.toFixed(whole ? 0 : 2).split('.');
  const grouped = kronor.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return ore ? `${grouped},${ore}` : grouped;
}

/** "4 900 kr" */
export function kr(amount: number): string {
  return `${formatAmount(amount)}${NBSP}kr`;
}

/** "4 900 kronor", as said on the phone and written in the price sentence. */
export function kronor(amount: number): string {
  return `${formatAmount(amount)}${NBSP}kronor`;
}
