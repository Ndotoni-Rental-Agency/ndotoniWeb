/**
 * The day's exchange rate, published by the backend and shared by both websites, WhatsApp and
 * payments. Rounding must match the backend's utils/guest-price.ts, or guests would see one
 * total and be charged another.
 */
const RATES_URL =
  process.env.NEXT_PUBLIC_EXCHANGE_RATES_URL ||
  'https://d3qiuw9agheakm.cloudfront.net/homepage/beta/exchange-rates.json';

/** Shillings for one unit of each currency. */
export type Rates = Record<string, number>;

/** Null when the file cannot be read; prices then show in the currency they are listed in. */
export async function getDailyRates(): Promise<Rates | null> {
  try {
    const res = await fetch(RATES_URL, { next: { revalidate: 900 }, signal: AbortSignal.timeout(3000) } as RequestInit);
    if (!res.ok) return null;
    const usd = (await res.json())?.toTZS;
    // Only the currencies homes are listed in, so pages stay small.
    const rates = Object.fromEntries(
      ['USD', 'EUR', 'GBP', 'KES'].filter((c) => Number(usd?.[c]) > 0).map((c) => [c, Number(usd[c])]),
    );
    return rates.USD ? rates : null;
  } catch {
    return null;
  }
}

const code = (currency?: string | null) => (!currency ? 'TZS' : currency === '$' ? 'USD' : currency.toUpperCase());

export const isShillings = (currency?: string | null) => code(currency) === 'TZS';

export function roundTZS(amount: number): number {
  return amount > 0 ? Math.max(1000, Math.round(amount / 1000) * 1000) : 0;
}

/** The price in shillings, or null when it cannot be converted. */
export function toShillings(amount: number, currency: string | null | undefined, rates: Rates | null): number | null {
  if (isShillings(currency)) return amount;
  const rate = rates?.[code(currency)];
  return rate ? roundTZS(amount * rate) : null;
}

