import { describe, expect, it } from 'vitest';
import { keepTogether } from '../../src/lib/typography';

describe('keepTogether', () => {
  it('keeps a number with the word or per cent sign after it', () => {
    expect(keepTogether('i 14 dagar')).toBe('i 14 dagar');
    expect(keepTogether('inklusive 25 % moms')).toBe('inklusive 25 % moms');
    expect(keepTogether('på 15 minuter')).toBe('på 15 minuter');
    expect(keepTogether('10 december 2026')).toBe('10 december 2026');
  });

  it('leaves other spaces alone', () => {
    expect(keepTogether('Vi ringer från')).toBe('Vi ringer från');
    expect(keepTogether('070-123 45 67')).toBe('070-123 45 67');
    expect(keepTogether('alternativ A ')).toBe('alternativ A ');
  });
});
