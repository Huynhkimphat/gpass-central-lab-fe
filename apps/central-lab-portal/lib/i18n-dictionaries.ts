/**
 * Preloaded Dictionaries Module
 *
 * This module statically imports ALL locale dictionaries at build time.
 * This enables the root layout to be fully cacheable since no async
 * operations are needed to load translations.
 *
 * Usage:
 * - Use getDictionary(locale) for a specific locale
 * - Use getAllDictionaries() for client-side hydration
 */
import type { Dictionary, Locale } from './i18n';

import enMessages from '../messages/en.json';
import thMessages from '../messages/th.json';

/**
 * Type-safe dictionary map with all locales
 * Imported statically at build time for cacheability
 */
export const preloadedDictionaries: Record<Locale, Dictionary> = {
  en: enMessages as Dictionary,
  th: thMessages as Dictionary,
};

/**
 * Get dictionary for a specific locale (synchronous, cacheable)
 * Falls back to Thai if locale not found
 */
export function getDictionary(locale: Locale): Dictionary {
  return preloadedDictionaries[locale] ?? preloadedDictionaries.th;
}

/**
 * Get all dictionaries (for client-side hydration)
 * Used by LocaleProvider to enable instant locale switching
 */
export function getAllDictionaries(): Record<Locale, Dictionary> {
  return preloadedDictionaries;
}
