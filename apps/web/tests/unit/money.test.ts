import { describe, expect, it } from 'vitest';
import { formatAmount, inclMoms, kr, kronor } from '../../src/lib/money';

const plain = (s: string) => s.replace(/ /g, ' ');

describe('money', () => {
  it('adds 25 % moms, rounded to whole öre', () => {
    expect(inclMoms(4900)).toBe(6125);
    expect(inclMoms(595)).toBe(743.75);
    expect(inclMoms(995)).toBe(1243.75);
    expect(inclMoms(12900)).toBe(16125);
    expect(inclMoms(295)).toBe(368.75);
    expect(inclMoms(2450)).toBe(3062.5);
  });

  it('writes amounts the Swedish way', () => {
    expect(plain(formatAmount(995))).toBe('995');
    expect(plain(formatAmount(4900))).toBe('4 900');
    expect(plain(formatAmount(12900))).toBe('12 900');
    expect(plain(formatAmount(743.75))).toBe('743,75');
    expect(plain(formatAmount(1243.75))).toBe('1 243,75');
    expect(plain(formatAmount(3062.5))).toBe('3 062,50');
    expect(plain(kr(16125))).toBe('16 125 kr');
    expect(plain(kronor(4900))).toBe('4 900 kronor');
  });

  it('never breaks an amount across lines', () => {
    expect(kr(1243.75)).toBe('1 243,75 kr');
  });

  it('refuses what is not a price', () => {
    expect(() => formatAmount(-1)).toThrow();
    expect(() => formatAmount(Number.NaN)).toThrow();
  });
});
