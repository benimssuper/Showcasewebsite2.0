/**
 * Every Swedish sentence on the one-page site, stored once (spec section 8).
 *
 * Where the words come from, and where to change them first:
 * - docs/tech/showcase-site-spec.md: headline, "Har vi ringt er?", the
 *   picture block, the section headings and sub-lines, the status lines, and
 *   (section 9, in a table) the texts that only the site has.
 * - docs/sales/scripts-sv.md, S11: the three price lines and the seven terms.
 * - docs/business/offer-and-pricing.md: the price sentence.
 *
 * tests/unit/parity.test.ts compares these texts with the documents, so a
 * change here that is not made there first fails the tests.
 *
 * Placeholders are written exactly as in the documents: [Förnamn],
 * [Förnamn 2], [telefonnummer], [e-postadress]. The page fills them in from
 * src/config/facts.ts.
 */
import { prices } from './prices';
import { inclMoms, kr, kronor } from '../lib/money';

/** A piece of running text, or an amount excl. moms that is printed as "4 900 kr (6 125 kr)". */
export type Part = string | { excl: number };

/** Plain text of a run of parts, as the documents write it. */
export function partsText(parts: readonly Part[]): string {
  return parts
    .map((p) => (typeof p === 'string' ? p : `${kr(p.excl)} (${kr(inclMoms(p.excl))})`))
    .join('')
    .replace(/\u00a0/g, ' ');
}

const { a, b, c } = prices;

/**
 * The price sentence, word for word as said on the phone (offer and pricing;
 * spec section 1), in runs so that the page can set the amounts in bold.
 */
export const priceSentenceRuns: readonly (string | { amount: string })[] = [
  'Antingen ',
  { amount: kronor(b.monthly) },
  ' i månaden utan startavgift, eller ',
  { amount: kronor(a.start) },
  ' i start och ',
  { amount: kronor(a.monthly) },
  ' i månaden. Allt exklusive moms. Det finns också ett engångspris.',
];

/** The price sentence as plain text. */
export const priceSentence = priceSentenceRuns
  .map((r) => (typeof r === 'string' ? r : r.amount))
  .join('');

/** The same, incl. moms (spec section 1; D-49). */
export const priceSentenceInclMoms =
  `Med moms: ${kronor(inclMoms(b.monthly))} i månaden, ` +
  `eller ${kronor(inclMoms(a.start))} i start och ${kronor(inclMoms(a.monthly))} i månaden.`;

export interface Plan {
  letter: 'A' | 'B' | 'C';
  name: string;
  /** Printed after the name, in brackets, as in S11. */
  note?: string;
  parts: readonly Part[];
}

/** The three price lines, word for word from S11 ("TRE SÄTT ATT BETALA"). */
export const plans: readonly Plan[] = [
  {
    letter: 'A',
    name: 'Start + månad',
    note: 'vårt förslag',
    parts: [{ excl: a.start }, ' i startavgift och ', { excl: a.monthly }, ' per månad.'],
  },
  {
    letter: 'B',
    name: 'Bara månad',
    parts: [{ excl: b.monthly }, ' per månad, ingen startavgift.'],
  },
  {
    letter: 'C',
    name: 'Engångspris',
    parts: [
      { excl: c.oneOff },
      `, med drift och support i ${c.includedMonths} månader. Därefter serviceavtal för `,
      { excl: c.carePlanMonthly },
      ' per månad om ni vill.',
    ],
  },
];

/** "A. Start + månad (vårt förslag): 4 900 kr (6 125 kr) i startavgift …" */
export function planLineText(plan: Plan): string {
  const note = plan.note ? ` (${plan.note})` : '';
  return `${plan.letter}. ${plan.name}${note}: ${partsText(plan.parts)}`;
}

export interface Term {
  /** Set in bold; the term reads `${lead} ${rest}`. */
  lead: string;
  rest: readonly Part[];
}

const buyOutBaseA = c.oneOff - a.start; // 12 900 minus the list start fee (D-12)

/** The seven terms, word for word from S11 ("VILLKOREN I KLARTEXT"). */
export const terms: readonly Term[] = [
  {
    lead: 'Ingen bindningstid.',
    rest: ['Ni säger upp när som helst med ett mejl. Tjänsten gäller den betalda månaden ut.'],
  },
  {
    lead: 'Ni ser designen innan ni betalar.',
    rest: [
      'Den första fakturan skickas när ni har godkänt designen, med 10 dagars betalningstid, och sidan läggs ut på er domän när fakturan är betald. I alternativ A innehåller den startavgiften och den första månaden. Månadsavgiften faktureras i förskott. Är den första fakturan inte betald 30 dagar efter fakturadatum avslutar vi beställningen.',
    ],
  },
  {
    lead: 'Domänen är alltid er.',
    rest: ['Den registreras i ert namn. Vi håller aldrig kvar en domän eller en mejladress.'],
  },
  {
    lead: 'Om fakturor inte betalas',
    rest: [
      'skickar vi en påminnelse och sedan en skriftlig varning. 30 dagar efter förfallodagen tas sidan tillfälligt ner, och efter 60 dagar stängs den.',
    ],
  },
  {
    lead: 'Om ni vill ta med er sidan.',
    rest: [
      'Med engångspriset (C) äger ni sidan. Med A eller B kan ni när som helst köpa loss den, till ett pris som sjunker varje månad: i alternativ A ',
      { excl: buyOutBaseA },
      ' minus ',
      { excl: prices.buyOut.a.perMonth },
      ' för varje betald månad, i alternativ B ',
      { excl: c.oneOff },
      ' minus ',
      { excl: prices.buyOut.b.perMonth },
      ` för varje betald månad. Efter ${prices.buyOut.freeAfterMonths} betalda månader får ni den utan kostnad om ni ber om det. Efter ett utköp betalar ni serviceavtalet på `,
      { excl: c.carePlanMonthly },
      ' per månad för drift och ändringar, eller flyttar sidan. Om WSM upphör med tjänsten får ni sidan och filerna utan kostnad.',
    ],
  },
  {
    lead: 'Alltid skriftligt.',
    rest: [
      'Inget som sägs i telefon gäller förrän ni har fått erbjudandet på mejl och svarat ja skriftligt.',
    ],
  },
  {
    lead: '14 dagar att ångra sig.',
    rest: [
      'Som ny kund kan ni ångra er till och med 14 dagar efter att sidan har lagts ut på er domän och få tillbaka allt ni har betalat. Innan den första fakturan är betald kan ni avbryta beställningen utan kostnad.',
    ],
  },
];

/**
 * The day the seven terms last changed, as the note under S11 in
 * docs/sales/scripts-sv.md records it. Printed under the terms.
 */
export const termsChanged = '10 december 2026';

/** "1. Ingen bindningstid. Ni säger upp …" as S11 writes it. */
export function termText(term: Term, index: number): string {
  return `${index + 1}. ${term.lead} ${partsText(term.rest)}`;
}

export const copy = {
  meta: {
    title: 'WSM – hemsidor åt företag i Tyresö',
    description:
      'Vi är två personer i Tyresö som bygger hemsidor åt lokala företag. Här står vilka vi är, vad det kostar och vad ni binder er till.',
  },

  header: {
    /** Shown before the number, so the number reads as WSM's own. */
    phoneLabel: 'Vi ringer från',
    /** Accessible name of the WSM link at the top. */
    brandLabel: 'WSM, till början av sidan',
  },

  /** Spec section 3, Hem: headline and sub-line. */
  hero: {
    headline: 'Vi är [Förnamn] och [Förnamn 2]. Vi bygger hemsidor åt företag här i Tyresö.',
    sub: 'Ni får se ett förslag för just ert företag innan ni bestämmer något. Gillar ni det sköter vi allt: text, domän och ändringar, och vi hjälper er med Google-profilen.',
  },

  /**
   * Cards 2 and 3 of spec section 1, directly under the photos, so that an
   * owner on a phone has all three answers within one scroll.
   */
  answers: {
    /** Accessible name of the band that holds the two answers. */
    label: 'Pris och villkor i korthet',
    cost: {
      question: 'Vad kostar det?',
      link: 'Alla tre sätten att betala',
    },
    tied: {
      question: 'Vad binder jag mig till?',
      text: 'Ingen bindningstid. Domänen står i ert namn. Ni kan ångra er i 14 dagar efter att sidan har lagts ut och få tillbaka allt ni har betalat.',
      link: 'Villkoren i klartext',
    },
  },

  /** Spec section 3, "Har vi ringt er?", word for word. It states the cap in D-43. */
  called: {
    heading: 'Har vi ringt er?',
    paragraphs: [
      'Vi ringer från [telefonnummer]. Det var ett säljsamtal, och det sa vi direkt. Du bestämmer ingenting i telefon. Allt får du skriftligt. Vi spelar aldrig in samtal.',
      'Under 14 dagar hör vi av oss högst fyra gånger, med samtal eller meddelanden. Vi ringer högst sex gånger, aldrig mer än ett obesvarat samtal om dagen, och lämnar högst ett röstmeddelande. Sedan slutar vi. Säger ni ”inte nu” hör vi av oss en gång till efter sex månader. Har ni bett om en offert eller bokat ett möte bestämmer vi tillsammans när vi hörs. Ett nej räcker: då hör vi inte av oss igen, i någon kanal.',
    ],
    stop: 'Vill ni inte att vi hör av oss? Ring eller sms:a [telefonnummer] eller mejla [e-postadress], så slutar vi samma dag.',
  },

  /** Spec section 3: the block D-41 asks for, until /forslag/ exists. */
  picture: {
    heading: 'Har du fått en bild från oss?',
    text: 'Den är vårt förslag på hur er hemsida kan se ut. Vi har gjort den för att vi vill sälja en hemsida till er. Var uppgifterna kommer ifrån står i meddelandet du fick. Säg till, så tar vi bort bilden samma dag.',
  },

  /** Spec section 3, Priser. */
  prices: {
    heading: 'Priser',
    sub: 'Samma hemsida, tre sätt att betala. Varje pris står exklusive moms och, inom parentes, inklusive 25 % moms.',
  },

  /** Spec section 3, Villkor. */
  terms: {
    heading: 'Villkor',
    sub: 'Villkoren i klartext. De fullständiga avtalsvillkoren får ni med offerten, innan ni svarar ja.',
    changed: 'Senast ändrade',
  },

  /** Spec section 3, Kontakt, and the one call to action. */
  contact: {
    heading: 'Kontakt',
    sub: 'Ring, mejla eller boka ett samtal. Vi svarar samma arbetsdag och kommer gärna förbi.',
    cta: 'Boka ett samtal på 15 minuter',
    phoneLabel: 'Telefon',
    emailLabel: 'E-post',
  },

  /** Spec section 4: the status line, which is always true. */
  status: {
    'not-filed':
      'Vi håller på att starta bolaget. Det är inte registrerat än. Vi skickar inga erbjudanden eller fakturor innan bolaget är registrerat.',
    filed:
      'Bolaget registreras just nu hos Bolagsverket. Vi skickar inga erbjudanden eller fakturor innan bolaget är registrerat.',
  },

  footer: {
    orgNumber: 'Org.nr',
    vatNumber: 'Momsreg.nr',
    fSkatt: 'Godkänd för F-skatt',
  },

  photo: {
    /**
     * Label of the empty frame shown until a founder's photo exists. A real
     * photo has empty alt text, because the full name is printed under it.
     */
    missing: 'Foto saknas',
  },
} as const;

/** Shown where a founder's full name will stand, until it is filled in. */
export function nameToken(index: number): string {
  return index === 0 ? '[Förnamn Efternamn]' : '[Förnamn Efternamn 2]';
}
