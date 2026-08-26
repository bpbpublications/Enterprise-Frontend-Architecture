/**
 * Date/time formatting helpers. Bank statements and transaction feeds need
 * consistent, unambiguous date formatting - "03/04/2026" means different
 * days in the US vs. everywhere else, which is exactly the kind of thing
 * that should not be left to each component to decide for itself.
 */

export function formatTransactionDate(isoDate: string, locale = 'en-US'): string {
  const date = new Date(isoDate);

  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  }).format(date);
}

export function formatTransactionDateTime(isoDate: string, locale = 'en-US'): string {
  const date = new Date(isoDate);

  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

/** "2 minutes ago" style label for the live transaction feed (Chapter 7). */
export function formatRelativeTime(isoDate: string, now: Date = new Date()): string {
  const diffMs = now.getTime() - new Date(isoDate).getTime();
  const diffSeconds = Math.round(diffMs / 1000);

  if (diffSeconds < 60) return 'just now';

  const diffMinutes = Math.round(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'} ago`;

  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;

  const diffDays = Math.round(diffHours / 24);
  return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
}
