/**
 * A deliberately small, dependency-free i18n layer - not a replacement for
 * i18next/ngx-translate in a real multi-language rollout, but enough to
 * show the architecture Chapter 6 argues for: UI strings never hardcoded
 * inline in a component, always looked up by key, with a defined fallback
 * behavior when a translation is missing.
 */

export type Locale = 'en' | 'de';

export const DEFAULT_LOCALE: Locale = 'en';

const dictionary = {
  en: {
    'nav.dashboard': 'Dashboard',
    'nav.transactions': 'Transactions',
    'nav.transfer': 'Transfer money',
    'nav.offers': 'Offers',
    'transfer.title': 'Transfer money',
    'transfer.fromAccount': 'From account',
    'transfer.toAccount': 'Recipient account number',
    'transfer.amount': 'Amount',
    'transfer.submit': 'Send transfer',
    'transfer.success': 'Transfer submitted.',
  },
  de: {
    'nav.dashboard': 'Übersicht',
    'nav.transactions': 'Transaktionen',
    'nav.transfer': 'Geld überweisen',
    'nav.offers': 'Angebote',
    'transfer.title': 'Geld überweisen',
    'transfer.fromAccount': 'Von Konto',
    'transfer.toAccount': 'Empfänger-Kontonummer',
    'transfer.amount': 'Betrag',
    'transfer.submit': 'Überweisung senden',
    'transfer.success': 'Überweisung wurde gesendet.',
  },
} satisfies Record<Locale, Record<string, string>>;

export type TranslationKey = keyof (typeof dictionary)['en'];

/**
 * Falls back to English rather than the raw key - a missing German string
 * should degrade to a readable sentence, not "transfer.submit" on screen.
 */
export function translate(key: TranslationKey, locale: Locale = DEFAULT_LOCALE): string {
  return dictionary[locale]?.[key] ?? dictionary[DEFAULT_LOCALE][key] ?? key;
}
