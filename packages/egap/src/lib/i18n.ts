import { cache } from 'react';

import { getLocale } from '@/lib/cookies';

export const locales = ['en', 'th'] as const;

// ============================================================================
// Configuration
// ============================================================================

// Check if locale is valid
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export const i18n = {
  defaultLocale: 'th',
  locales: ['en', 'th'] as const satisfies string[],
};

export type Locale = (typeof i18n)['locales'][number];

export const defaultLocale: Locale = 'th';

export const localeConfig = {
  en: {
    abbr: 'EN',
    name: 'English',
    iconSrc: '/flag-en.png',
    flag: '🇬🇧',
  },
  th: {
    abbr: 'TH',
    name: 'ภาษาไทย',
    iconSrc: '/flag-th.png',
    flag: '🇹🇭',
  },
} as const;

// ============================================================================
// Dictionary Loading
// ============================================================================

export type Dictionary = typeof import('@/messages/en.json');

const dictionaries = {
  en: () => import('@/messages/en.json').then((m) => m.default),
  th: () => import('@/messages/th.json').then((m) => m.default),
};

const getDictionary = cache(async (locale: Locale) => {
  try {
    return await dictionaries[locale]();
  } catch {
    return await dictionaries.th();
  }
});

/**
 * Get locale and dictionary with translation function
 * Used by both LocaleWrapper (client) and serverTranslation (server)
 */
export const getDictionaryWithLocale = cache(async () => {
  const locale = await getLocale();
  const messages = await getDictionary(locale);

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
export function interpolate(text: string, values: Record<string, unknown>): string {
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
