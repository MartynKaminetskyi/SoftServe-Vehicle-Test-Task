import { describe, expect, it } from 'vitest';
import { parsePriceInput } from './priceValidation';

describe('parsePriceInput', () => {
  it('parses empty input as null', () => {
    expect(parsePriceInput('   ')).toEqual({
      ok: true,
      value: null,
      error: null,
    });
  });

  it('parses valid numeric value', () => {
    expect(parsePriceInput('12345.67')).toEqual({
      ok: true,
      value: 12345.67,
      error: null,
    });
  });

  it('returns validation error for negative values', () => {
    expect(parsePriceInput('-1')).toEqual({
      ok: false,
      value: null,
      error: 'Price cannot be negative.',
    });
  });

  it('returns validation error for too many decimal places', () => {
    expect(parsePriceInput('12.345')).toEqual({
      ok: false,
      value: null,
      error: 'Price can have up to 2 decimal places.',
    });
  });
});
