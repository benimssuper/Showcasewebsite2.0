import { describe, expect, it } from 'vitest';
import { fullName, missingFacts, phoneHref, validateFacts, type Facts } from '../../src/config/facts';

const complete: Facts = {
  founders: [
    { firstName: 'A', lastName: 'B', photo: 'a.jpg' },
    { firstName: 'C', lastName: 'D', photo: 'c.jpg' },
  ],
  phone: '070-000 00 00',
  email: 'hej@example.se',
  domain: 'example.se',
  postalAddress: ['Gatan 1', '135 00 Tyresö'],
  company: { stage: 'not-filed', registeredName: null, orgNumber: null, vatNumber: null, fSkatt: false },
};

/** A copy of `complete` with one change. */
const without = (change: (f: Facts) => void): Facts => {
  const f = structuredClone(complete);
  change(f);
  return f;
};

describe('missing facts', () => {
  it('none when every fact is filled in', () => {
    expect(missingFacts(complete)).toEqual([]);
  });

  const cases: [string, (f: Facts) => void, string][] = [
    ['first name', (f) => (f.founders[0].firstName = null), '[Förnamn]'],
    ['last name', (f) => (f.founders[0].lastName = null), '[Efternamn]'],
    ['photo', (f) => (f.founders[0].photo = null), '[foto]'],
    ["second founder's first name", (f) => (f.founders[1].firstName = null), '[Förnamn 2]'],
    ["second founder's last name", (f) => (f.founders[1].lastName = null), '[Efternamn 2]'],
    ["second founder's photo", (f) => (f.founders[1].photo = null), '[foto 2]'],
    ['phone number', (f) => (f.phone = null), '[telefonnummer]'],
    ['phone number of spaces only', (f) => (f.phone = '  '), '[telefonnummer]'],
    ['e-mail address', (f) => (f.email = null), '[e-postadress]'],
    ['empty e-mail address', (f) => (f.email = ''), '[e-postadress]'],
    ['domain', (f) => (f.domain = null), '[wsm-domän]'],
    ['postal address', (f) => (f.postalAddress = null), '[postadress]'],
    ['blank postal address', (f) => (f.postalAddress = [' ']), '[postadress]'],
  ];
  for (const [what, change, token] of cases) {
    it(`reports a missing ${what} as ${token}`, () => {
      expect(missingFacts(without(change))).toEqual([token]);
    });
  }

  it('asks for the registered name and number only once the company is registered', () => {
    expect(missingFacts(without((f) => (f.company.stage = 'filed')))).toEqual([]);
    expect(missingFacts(without((f) => (f.company.stage = 'registered')))).toEqual(['[Bolagsnamn]', '[org.nr]']);
  });

  it('prints a full name only when both names are there', () => {
    expect(fullName({ firstName: ' Anna ', lastName: 'Lind', photo: null })).toBe('Anna Lind');
    expect(fullName({ firstName: 'Anna', lastName: ' ', photo: null })).toBeNull();
  });
});

describe('phone links', () => {
  it('turns a Swedish number into a tel: link', () => {
    expect(phoneHref('070-123 45 67')).toBe('tel:+46701234567');
    expect(phoneHref('08-712 34 56')).toBe('tel:+4687123456');
    expect(phoneHref('+46 70 123 45 67')).toBe('tel:+46701234567');
    expect(phoneHref('+46 (0)70-123 45 67')).toBe('tel:+46701234567');
    expect(phoneHref('0046 8 712 34 56')).toBe('tel:+4687123456');
  });

  it('refuses anything that is not a Swedish number', () => {
    for (const bad of ['46701234567', '+460701234567', '070-123', '+44 20 7946 0000', 'ring oss']) {
      expect(() => phoneHref(bad)).toThrow(/Not a Swedish phone number/);
    }
  });
});

describe('fact shapes', () => {
  it('accepts well-formed facts, and missing ones', () => {
    expect(() => validateFacts(complete)).not.toThrow();
    expect(() => validateFacts(without((f) => ((f.phone = null), (f.email = null), (f.domain = null))))).not.toThrow();
  });

  it('stops the build on a fact with the wrong shape', () => {
    expect(() => validateFacts(without((f) => (f.domain = 'https://example.se')))).toThrow(/domain/);
    expect(() => validateFacts(without((f) => (f.domain = 'Example.se')))).toThrow(/domain/);
    expect(() => validateFacts(without((f) => (f.email = 'hej at example.se')))).toThrow(/e-mail/);
    expect(() => validateFacts(without((f) => (f.phone = '0701')))).toThrow(/phone/);
  });
});
