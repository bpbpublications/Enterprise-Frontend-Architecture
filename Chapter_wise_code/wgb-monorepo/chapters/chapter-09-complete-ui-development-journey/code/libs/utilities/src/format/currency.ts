/**
 * Currency formatting for WGB's multi-region rollout.
 *
 * Chapter 9 talks about regional builds having their own currency/date display
 * preferences without duplicating code - this is the one place that logic lives.
 * Every app (customer-portal, employee-dashboard, marketing-site) imports from
 * here instead of calling `Intl.NumberFormat` directly, so a new region only
 * ever needs an entry added to `REGION_LOCALE_MAP`.
 */

export type WgbRegion = 'us' | 'eu' | 'apac';

const REGION_LOCALE_MAP: Record<WgbRegion, { locale: string; currency: string }> = {
  us: { locale: 'en-US', currency: 'USD' },
  eu: { locale: 'en-IE', currency: 'EUR' },
  apac: { locale: 'en-SG', currency: 'SGD' },
};

/**
 * Formats a minor-unit integer amount (cents) as a localized currency string.
 * Amounts are always stored/transmitted as integer minor units to avoid
 * floating point rounding issues on money - this mirrors how the BFF stores
 * transaction amounts in Chapter 7.
 */
export function formatCurrency(amountInMinorUnits: number, region: WgbRegion = 'us'): string {
  const { locale, currency } = REGION_LOCALE_MAP[region];

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    currencySign: 'standard',
  }).format(amountInMinorUnits / 100);
}

/**
 * A debit shows as a negative amount in raw data but WGB's design system
 * wants it prefixed rather than a bare "-" (see Chapter 7's WebSocket demo:
 * `{ amount: -250, type: 'debit' }`). This keeps that display rule in one place.
 */
export function formatTransactionAmount(
  amountInMinorUnits: number,
  type: 'debit' | 'credit',
  region: WgbRegion = 'us',
): string {
  const formatted = formatCurrency(Math.abs(amountInMinorUnits), region);
  return type === 'debit' ? `-${formatted}` : `+${formatted}`;
}
