import { describe, expect, it } from 'vitest';
import { facts, missingFacts, phoneHref, type Facts } from '../../src/config/facts';

describe('facts', () => {
  it('invents nothing: every unanswered fact is reported as missing', () => {
    // Until the founders answer Q-11 and Q-43, the page is a draft.
    if (missingFacts(facts).length === 0) return;
    expect(missingFacts(facts)).toContain('[telefonnummer]');
  });

  it('is complete when every fact is filled in', () => {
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
      termsChanged: '10 december 2026',
    };
    expect(missingFacts(complete)).toEqual([]);
    expect(missingFacts({ ...complete, company: { ...complete.company, stage: 'registered' } })).toEqual([
      '[Bolagsnamn]',
      '[org.nr]',
    ]);
  });

  it('turns a Swedish number into a tel: link', () => {
    expect(phoneHref('070-123 45 67')).toBe('tel:+46701234567');
    expect(phoneHref('08-712 34 56')).toBe('tel:+4687123456');
    expect(phoneHref('+46 70 123 45 67')).toBe('tel:+46701234567');
  });
});
