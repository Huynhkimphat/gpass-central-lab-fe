import { cache } from 'react';
import {getLocale} from "@/lib/cookies";
import {getDictionary} from "@/lib/i18n-dictionaries";

// ============================================================================
// Configuration
// ============================================================================

export const i18n = {
  defaultLocale: 'th',
  locales: ['en', 'th'] as const satisfies string[],
};

export type Locale = (typeof i18n)['locales'][number];

export const localeConfig = {
  en: { name: 'English', flag: '🇬🇧' },
  th: { name: 'ไทย', flag: '🇹🇭' },
} as const;

// ============================================================================
// Dictionary Type
// ============================================================================

export type Dictionary = typeof import('../messages/en.json');

// ============================================================================
// Preloaded Dictionaries (Static Import - Recommended)
// ============================================================================

export {
  getDictionary,
  getAllDictionaries,
  preloadedDictionaries,
} from './i18n-dictionaries';

// ============================================================================
// Dynamic Dictionary Loading (Deprecated - kept for backward compatibility)
// ============================================================================

/**
 * @deprecated Use getDictionary() from i18n-dictionaries.ts for cacheable operations
 */
const dictionaries = {
  en: () => import('../messages/en.json').then((m) => m.default),
  th: () => import('../messages/th.json').then((m) => m.default),
};
export const getDictionaryAsync = cache(async (locale: Locale) => {
  try {
    return await dictionaries[locale]();
  } catch {
    return await dictionaries.th();
  }
});


export const serverTranslation = cache(async () => {
  const locale = await getLocale();
  const messages = getDictionary(locale);

  return {
    locale,
    messages,
    t: createT(messages),
  };
});



// ============================================================================
// Translation Function
// ============================================================================

/**
 * Interpolate {{variable}} in translation strings
 */
function interpolate(text: string, values: Record<string, unknown>): string {
  return text.replace(/\{\{(\w+)\}\}/g, (_, key) =>
    values[key] !== undefined ? String(values[key]) : `{{${key}}}`
  );
}

/**
 * Get nested value by dot notation path
 */
function getByPath(obj: unknown, path: string): unknown {
  return path.split('.').reduce((curr, key) => {
    if (curr && typeof curr === 'object' && key in curr) {
      return (curr as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

/**
 * Create translation function with dot notation and interpolation support
 *
 * @example
 * const t = createT(messages);
 * t("app.title")                        // "Central Lab Portal"
 * t("greeting.hello", { name: "John" }) // "Hello John!"
 */
export function createT(messages: Dictionary) {
  return function t(key: string, values?: Record<string, unknown>): string {
    const value = getByPath(messages, key);
    if (typeof value === 'string') {
      return values ? interpolate(value, values) : value;
    }
    return key;
  };
}
