/**
 * The facts about WSM that the founders fill in. Nothing here may be guessed
 * or invented (CLAUDE.md rule 4). Until a value is set, the page shows the
 * same placeholder the documents use, for example [telefonnummer], marked as
 * missing. A page with a missing fact is not indexed, and
 * `pnpm release-check` fails, so it cannot be published by mistake.
 *
 * Open questions behind these fields: Q-11 (phone number and e-mail),
 * Q-43 (postal address), Q-05 and Q-28 (registered name).
 * What may be shown and when: docs/tech/showcase-site-spec.md, sections 4 and 9.
 */

export type CompanyStage =
  /** Before the application to Bolagsverket is filed. */
  | 'not-filed'
  /** Filed, and only then. */
  | 'filed'
  /** The organisation number exists. */
  | 'registered';

export interface Founder {
  /** As said on the phone. */
  firstName: string | null;
  lastName: string | null;
  /**
   * File name of a real photo in src/assets/founders/, for example
   * 'fornamn.jpg'. Never a stock or AI-generated picture (spec section 4).
   */
  photo: string | null;
}

export interface Facts {
  /** Both founders, in the order the headline names them. */
  founders: [Founder, Founder];
  /**
   * The number WSM calls from, written as it should be read, for example
   * '070-123 45 67'. It is printed as text in the header (spec section 4).
   */
  phone: string | null;
  /** The shared mailbox on WSM's own domain (Q-11). */
  email: string | null;
  /** WSM's own domain without https://, for example 'example.se'. */
  domain: string | null;
  /** Postal address lines (Q-43). The law requires one on the site (R13 Q11). */
  postalAddress: string[] | null;
  company: {
    stage: CompanyStage;
    /** The registered name, once it exists (D-50). */
    registeredName: string | null;
    /** Only once it exists (spec section 4). */
    orgNumber: string | null;
    /** Only once it exists. */
    vatNumber: string | null;
    /** True only once Skatteverket has approved F-skatt. */
    fSkatt: boolean;
  };
}

export const facts: Facts = {
  founders: [
    { firstName: null, lastName: null, photo: null },
    { firstName: null, lastName: null, photo: null },
  ],
  phone: null,
  email: null,
  domain: null,
  postalAddress: null,
  company: {
    stage: 'not-filed',
    registeredName: null,
    orgNumber: null,
    vatNumber: null,
    fSkatt: false,
  },
};

/** A filled-in value, trimmed; null when it is empty or only spaces. */
export function filled(value: string | null | undefined): string | null {
  const v = value?.trim();
  return v ? v : null;
}

/** "Förnamn Efternamn", or null until both names are filled in. */
export function fullName(founder: Founder): string | null {
  const first = filled(founder.firstName);
  const last = filled(founder.lastName);
  return first && last ? `${first} ${last}` : null;
}

/** The facts that are still missing, by the placeholder the documents use. */
export function missingFacts(f: Facts = facts): string[] {
  const missing: string[] = [];
  f.founders.forEach((founder, i) => {
    const n = i === 0 ? '' : ' 2';
    if (!filled(founder.firstName)) missing.push(`[Förnamn${n}]`);
    if (!filled(founder.lastName)) missing.push(`[Efternamn${n}]`);
    if (!filled(founder.photo)) missing.push(`[foto${n}]`);
  });
  if (!filled(f.phone)) missing.push('[telefonnummer]');
  if (!filled(f.email)) missing.push('[e-postadress]');
  if (!filled(f.domain)) missing.push('[wsm-domän]');
  if (!f.postalAddress?.some((line) => filled(line))) missing.push('[postadress]');
  if (f.company.stage === 'registered') {
    if (!filled(f.company.registeredName)) missing.push('[Bolagsnamn]');
    if (!filled(f.company.orgNumber)) missing.push('[org.nr]');
  }
  return missing;
}

/**
 * "tel:+46701234567" from "070-123 45 67", "+46 (0)70-123 45 67" or
 * "0046 70 123 45 67". Throws on anything that is not a Swedish number, so a
 * typo fails the build instead of publishing a link that rings nobody.
 */
export function phoneHref(display: string): string {
  const digits = display.replace(/\(0\)/g, '').replace(/[^\d+]/g, '');
  const international = digits.startsWith('+')
    ? digits
    : digits.startsWith('00')
      ? `+${digits.slice(2)}`
      : digits.startsWith('0')
        ? `+46${digits.slice(1)}`
        : null;
  if (!international || !/^\+46[1-9]\d{6,9}$/.test(international)) {
    throw new Error(`Not a Swedish phone number: "${display}" (src/config/facts.ts)`);
  }
  return `tel:${international}`;
}

/**
 * Throws when a filled-in fact has the wrong shape. Called when the page is
 * built, so that a mistake stops the build instead of going live.
 */
export function validateFacts(f: Facts = facts): void {
  const problems: string[] = [];
  const phone = filled(f.phone);
  if (phone) {
    try {
      phoneHref(phone);
    } catch (e) {
      problems.push((e as Error).message);
    }
  }
  const email = filled(f.email);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    problems.push(`email: "${f.email}" is not an e-mail address`);
  }
  const domain = filled(f.domain);
  if (domain && !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain)) {
    problems.push(`domain: "${f.domain}" should be written like example.se: lower case, no https://, no slash`);
  }
  if (problems.length) {
    throw new Error(`Facts to correct in src/config/facts.ts:\n- ${problems.join('\n- ')}`);
  }
}
