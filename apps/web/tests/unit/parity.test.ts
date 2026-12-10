/**
 * The site says what the documents say, word for word (spec sections 1 and 8).
 * A text is changed in the documents first, then in src/content/copy.ts; if
 * only one of them changes, these tests fail. Blocks are compared whole, so a
 * sentence added, dropped or cut short on either side fails too.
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
  termsChanged,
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

const specRaw = read('docs/tech/showcase-site-spec.md');
const offer = norm(read('docs/business/offer-and-pricing.md'));
const scripts = read('docs/sales/scripts-sv.md');

/** The one capture of `pattern` in `text`; fails if there is none. */
const capture = (text: string, pattern: RegExp) => {
  const m = text.match(pattern);
  expect(m, `not found in the document: ${pattern}`).not.toBeNull();
  return norm(m![1]);
};

/** The paragraphs of the first "> " quote after `marker` in the spec. */
const quoteAfter = (marker: string) => {
  const lines = specRaw.split('\n');
  let i = lines.findIndex((l) => l.includes(marker));
  expect(i, `marker not in the spec: ${marker}`).toBeGreaterThan(-1);
  while (i < lines.length && !lines[i].startsWith('>')) i++;
  const quote: string[] = [];
  for (; i < lines.length && lines[i].startsWith('>'); i++) quote.push(lines[i].replace(/^>\s?/, ''));
  return quote
    .join('\n')
    .split(/\n\s*\n/)
    .map(norm)
    .filter(Boolean);
};

/** The lines of S11, the written offer. */
const s11 = (() => {
  const start = scripts.indexOf('## S11.');
  const end = scripts.indexOf('## S12.');
  expect(start).toBeGreaterThan(-1);
  expect(end).toBeGreaterThan(start);
  return scripts.slice(start, end).split('\n').map(norm);
})();

/** The lines of one block of the S11 text, from its heading to the next empty line. */
const s11Block = (heading: string) => {
  const from = s11.indexOf(heading);
  expect(from, `S11 has no heading ${heading}`).toBeGreaterThan(-1);
  const to = s11.indexOf('', from);
  return s11.slice(from + 1, to);
};

describe('the seven terms (S11, "VILLKOREN I KLARTEXT")', () => {
  it('are the seven of S11, word for word and in order', () => {
    expect(terms.map((t, i) => norm(termText(t, i)))).toEqual(s11Block('VILLKOREN I KLARTEXT'));
  });

  it('carry the date S11 records', () => {
    const recorded = capture(scripts, /The seven terms were last changed on (\d{1,2} [A-Z][a-z]+ \d{4})/);
    expect(termsChanged).toBe(recorded.toLowerCase());
  });
});

describe('the three price lines (S11, "TRE SÄTT ATT BETALA")', () => {
  it('are the three of S11, word for word and in order', () => {
    const block = s11Block('TRE SÄTT ATT BETALA').filter((l) => /^[ABC]\. /.test(l));
    expect(plans.map((p) => norm(planLineText(p)))).toEqual(block);
  });

  it('S11 still states the moms rule; the Priser sub-line is the spec\'s', () => {
    expect(s11Block('TRE SÄTT ATT BETALA')[0]).toBe(
      'Alla priser är exklusive moms. Priset inklusive 25 % moms står inom parentes.',
    );
    expect(capture(specRaw, /\*\*Priser\.\*\* "(.+?)" _/)).toBe(norm(copy.prices.sub));
  });
});

describe('the price sentence', () => {
  it('is the one said on the phone', () => {
    expect(offer).toContain(norm(priceSentence));
    expect(norm(scripts)).toContain(norm(priceSentence));
  });

  it('is the one in spec section 1, with the amounts incl. moms', () => {
    expect(capture(specRaw, /\| What does it cost\? \| (.+?) _/)).toBe(norm(`${priceSentence} ${priceSentenceInclMoms}`));
  });
});

describe('website copy in the spec', () => {
  it('headline and sub-line of Hem', () => {
    const hem = capture(specRaw, /\*\*Hem\.\*\* "(.+?)" _/);
    expect(hem).toBe(norm(`${copy.hero.headline.replace('[Förnamn 2]', '[Förnamn]')} ${copy.hero.sub}`));
  });

  it('what am I tied to (section 1)', () => {
    expect(capture(specRaw, /\| What am I tied to\? \| (.+?) _/)).toBe(norm(copy.answers.tied.text));
  });

  it('"Har vi ringt er?", whole', () => {
    expect(quoteAfter('**"Har vi ringt er?"** on Hem')).toEqual(
      [`${copy.called.heading} ${copy.called.paragraphs[0]}`, copy.called.paragraphs[1], copy.called.stop].map(norm),
    );
  });

  it('the picture block', () => {
    expect(capture(specRaw, /the block carries what D-41 asks of that page: "([^"]+)"/)).toBe(
      norm(`${copy.picture.heading} ${copy.picture.text}`),
    );
  });

  it('the Villkor and Kontakt sub-lines', () => {
    expect(capture(specRaw, /\*\*Villkor\.\*\* "(.+?)" _/)).toBe(norm(copy.terms.sub));
    expect(capture(specRaw, /\*\*Kontakt\.\*\* "(.+?)" _/)).toBe(norm(copy.contact.sub));
  });

  it('the call to action', () => {
    expect(capture(specRaw, /One call to action on every page: "(.+?)"/)).toBe(norm(copy.contact.cta));
  });

  it('the status lines (spec section 4)', () => {
    expect(quoteAfter('Before the application is filed:')).toEqual([norm(copy.status['not-filed'])]);
    expect(quoteAfter('Once it is filed, and only then:')).toEqual([norm(copy.status.filed)]);
  });
});

describe('the texts only the site has (spec section 9 table)', () => {
  /** The Swedish column of the row whose first cell is `where`. */
  const row = (where: string) => capture(specRaw, new RegExp(`^\\| ${where} \\| (.+?) \\| _`, 'm'));

  it('are the ones in the table', () => {
    expect(row('Page title')).toBe(copy.meta.title);
    expect(row('Description in search results')).toBe(copy.meta.description);
    expect(row('Before the number in the header')).toBe(copy.header.phoneLabel);
    expect(row('Headings of the two answers')).toBe(`${copy.answers.cost.question} · ${copy.answers.tied.question}`);
    expect(row('Links under them')).toBe(`${copy.answers.cost.link} · ${copy.answers.tied.link}`);
    expect(row('Under the terms')).toBe(`${copy.terms.changed} [datum]`);
    expect(row('Contact labels')).toBe(`${copy.contact.phoneLabel} · ${copy.contact.emailLabel}`);
    expect(row('Read by screen readers only')).toBe(
      `${copy.header.brandLabel} · ${copy.answers.label} · ${copy.photo.missing}`,
    );
  });
});

describe('the status lines are the scripts\' [status] and [signatur] sentences', () => {
  const status = scripts.split('\n').find((l) => l.startsWith('- `[status]`'))!;
  const signatur = scripts.split('\n').find((l) => l.startsWith('- `[signatur]`'))!;
  const noOffers = capture(signatur, /and "([^"]+)"/);

  it('before filing', () => {
    const line = capture(status, /Before the application is filed: "([^"]+)"/);
    expect(norm(copy.status['not-filed'])).toBe(`${line} ${noOffers}`);
  });

  it('once filed', () => {
    const line = capture(status, /Once it is filed, and only then: "([^"]+)"/);
    expect(norm(copy.status.filed)).toBe(`${line} ${noOffers}`);
  });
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
