// export type ParseResult = { ok: boolean; value?: number | null; error?: string };
export type ParseResult =
  | { ok: true; value: number | null; error: null }
  | { ok: false; value: null; error: string };

const PRICE_MAX_VALUE = 1_000_000_000;

export const parsePriceInput = (value: string): ParseResult => {
  const trimmedValue = value.trim();

  if (trimmedValue.length === 0) {
    return { ok: true, value: null, error: null };
  }

  const parsedPrice = Number(trimmedValue);

  if (!Number.isFinite(parsedPrice)) {
    return { ok: false, value: null, error: 'Enter a valid numeric price.' };
  }

  if (parsedPrice < 0) {
    return { ok: false, value: null, error: 'Price cannot be negative.' };
  }

  if (parsedPrice > PRICE_MAX_VALUE) {
    return {
      ok: false,
      value: null,
      error: `Price cannot exceed ${PRICE_MAX_VALUE}.`,
    };
  }

  const hasTooManyDecimalPlaces = !Number.isInteger(parsedPrice * 100);
  if (hasTooManyDecimalPlaces) {
    return {
      ok: false,
      value: null,
      error: 'Price can have up to 2 decimal places.',
    };
  }

  return { ok: true, value: parsedPrice, error: null };
};
