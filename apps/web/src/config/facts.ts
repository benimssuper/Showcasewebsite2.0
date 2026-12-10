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
  /** The date the seven terms were last changed in docs/sales/scripts-sv.md (S11). */
  termsChanged: string;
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
  termsChanged: '10 december 2026',
};

/** The facts that are still missing, by the placeholder the documents use. */
export function missingFacts(f: Facts = facts): string[] {
  const missing: string[] = [];
  f.founders.forEach((founder, i) => {
    const n = i === 0 ? '' : ' 2';
    if (!founder.firstName) missing.push(`[Förnamn${n}]`);
    if (!founder.lastName) missing.push(`[Efternamn${n}]`);
    if (!founder.photo) missing.push(`[foto${n}]`);
  });
  if (!f.phone) missing.push('[telefonnummer]');
  if (!f.email) missing.push('[e-postadress]');
  if (!f.domain) missing.push('[wsm-domän]');
  if (!f.postalAddress?.length) missing.push('[postadress]');
  if (f.company.stage === 'registered') {
    if (!f.company.registeredName) missing.push('[Bolagsnamn]');
    if (!f.company.orgNumber) missing.push('[org.nr]');
  }
  return missing;
}

/** "+46701234567" from "070-123 45 67", for tel: links. */
export function phoneHref(display: string): string {
  const digits = display.replace(/[^\d+]/g, '');
  const international = digits.startsWith('+')
    ? digits
    : digits.startsWith('00')
      ? `+${digits.slice(2)}`
      : `+46${digits.replace(/^0/, '')}`;
  return `tel:${international}`;
}
