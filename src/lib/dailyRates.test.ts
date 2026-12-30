import { describe, expect, it } from 'vitest';
import { toShillings } from './dailyRates';

describe('toShillings', () => {
  const rates = { USD: 2800.66 };
  it('rounds dollar prices to the nearest 1,000', () => {
    expect(toShillings(1000, 'USD', rates)).toBe(2801000);
    expect(toShillings(45, '$', rates)).toBe(126000);
  });
  it('leaves shilling prices alone', () => {
    expect(toShillings(450500, 'TZS', null)).toBe(450500);
    expect(toShillings(450500, undefined, rates)).toBe(450500);
  });
  it('gives nothing when there is no rate, so the listed price is shown', () => {
    expect(toShillings(1000, 'USD', null)).toBeNull();
    expect(toShillings(1000, 'AED', rates)).toBeNull();
  });
});
