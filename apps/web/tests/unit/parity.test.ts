/**
 * The site says what the documents say, word for word (spec sections 1 and 8).
 * A text is changed in the documents first, then in src/content/copy.ts; if
 * only one of them changes, these tests fail.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  copy,
  planLineText,
  plans,
  priceSentence,
  priceSentenceInclMoms,
  termText,
  terms,
} from '../../src/content/copy';

const repo = fileURLToPath(new URL('../../../../', import.meta.url));
const read = (path: string) => readFileSync(repo + path, 'utf8');

/** Same text, ignoring line breaks, non-breaking spaces and markdown bold. */
const norm = (s: string) =>
  s
    .replace(/\*\*/g, '')
    .replace(/[  ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const spec = norm(read('docs/tech/showcase-site-spec.md'));
const offer = norm(read('docs/business/offer-and-pricing.md'));
const scripts = read('docs/sales/scripts-sv.md');

/** The text block of S11, the written offer, and its lines. */
const s11 = (() => {
  const start = scripts.indexOf('## S11.');
  const end = scripts.indexOf('## S12.');
  expect(start).toBeGreaterThan(-1);
  expect(end).toBeGreaterThan(start);
  return scripts
    .slice(start, end)
    .split('\n')
    .map((line) => norm(line));
})();

describe('the seven terms (S11, "VILLKOREN I KLARTEXT")', () => {
  it('are seven', () => {
    expect(terms).toHaveLength(7);
    const docTerms = s11.filter((l) => /^[1-7]\. /.test(l));
    expect(docTerms).toHaveLength(7);
  });

  terms.forEach((term, i) => {
    it(`term ${i + 1} is word for word`, () => {
      expect(s11).toContain(norm(termText(term, i)));
    });
  });
});

describe('the three price lines (S11, "TRE SÄTT ATT BETALA")', () => {
  plans.forEach((plan) => {
    it(`plan ${plan.letter} is word for word`, () => {
      expect(s11).toContain(norm(planLineText(plan)));
    });
  });

  it('the sub-line about moms matches S11 and the spec', () => {
    expect(s11).toContain('Alla priser är exklusive moms. Priset inklusive 25 % moms står inom parentes.');
    expect(spec).toContain(norm(copy.prices.sub));
  });
});

describe('the price sentence', () => {
  it('is the one said on the phone', () => {
    expect(offer).toContain(norm(priceSentence));
    expect(norm(scripts)).toContain(norm(priceSentence));
  });

  it('incl. moms is the one in spec section 1', () => {
    expect(spec).toContain(norm(priceSentenceInclMoms));
  });
});

describe('website copy in the spec', () => {
  const sameAsSpec = (label: string, text: string) =>
    it(label, () => {
      expect(spec).toContain(norm(text.replace('[Förnamn 2]', '[Förnamn]')));
    });

  sameAsSpec('headline', copy.hero.headline);
  sameAsSpec('sub-line', copy.hero.sub);
  sameAsSpec('what am I tied to', copy.answers.tied.text);
  copy.called.paragraphs.forEach((p, i) => sameAsSpec(`"Har vi ringt er?" paragraph ${i + 1}`, p));
  sameAsSpec('"Har vi ringt er?" how to stop', copy.called.stop);
  sameAsSpec('picture block', `${copy.picture.heading} ${copy.picture.text}`);
  sameAsSpec('Villkor sub-line', copy.terms.sub);
  sameAsSpec('Kontakt sub-line', copy.contact.sub);
  sameAsSpec('the call to action', copy.contact.cta);
  sameAsSpec('status before filing', copy.status['not-filed']);
  sameAsSpec('status after filing', copy.status.filed);
});

describe('what must never be on the site (spec section 7; scripts rule 7)', () => {
  const everything = norm(
    [
      ...Object.values(copy).flatMap((v) => JSON.stringify(v)),
      priceSentence,
      priceSentenceInclMoms,
      ...plans.map(planLineText),
      ...terms.map(termText),
    ].join(' '),
  ).toLowerCase();

  for (const word of ['referenskund', 'utvald', 'gratis', 'kampanj', 'först på google', 'lagen kräver', 'rabatt']) {
    it(`does not say "${word}"`, () => {
      expect(everything).not.toContain(word);
    });
  }

  it('shows no founding-customer price (D-18)', () => {
    expect(everything).not.toContain('2 450');
    expect(everything).not.toContain('10 450');
  });
});
