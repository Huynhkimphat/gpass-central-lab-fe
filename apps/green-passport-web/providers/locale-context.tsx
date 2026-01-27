'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import {
  type ReactNode,
  createContext,
  startTransition,
  useCallback,
  useContext,
  useMemo,
} from 'react';

import type { Dictionary, Locale } from '@/lib/i18n';
import { createT } from '@/lib/i18n';
import { setLocaleCookie } from '@/lib/utils/cookie';
import { initDateLocale } from '@/lib/utils/date';

/**
 * Translation function type
 * Supports dot notation and {{variable}} interpolation
 */
type TranslateFn = (key: string, values?: Record<string, unknown>) => string;

interface I18nContextType {
  messages: Dictionary;
  locale: Locale;
  t: TranslateFn;
  changeLocale: (locale: Locale, isWA?: boolean) => Promise<void>;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

interface I18nProviderProps {
  locale: Locale;
  messages: Dictionary;
  children: ReactNode;
}

/**
 * I18n Provider for client components
 *
 * @example
 * // In layout
 * <I18nProvider locale={locale} messages={messages}>
 *   {children}
 * </I18nProvider>
 */
export function I18nProvider({ locale, messages, children }: I18nProviderProps) {
  const pathName = usePathname();
  const searchParams = useSearchParams();

  const urlEmbedded = searchParams.get('embedded');
  // Initialize date locale
  initDateLocale(locale);

  const changeLocale = useCallback(
    async (newLocale: Locale) => {
      await setLocaleCookie(newLocale);

      if (urlEmbedded) {
        startTransition(() => {
          const newSearchParams = new URLSearchParams(searchParams.toString());
          newSearchParams.delete('lang');
          newSearchParams.delete('embedded');

          const newUrl = newSearchParams.toString()
            ? `${pathName}?${newSearchParams.toString()}`
            : pathName;

          window.history.replaceState({}, '', newUrl);
        });
      }
      window.location.reload();
    },
    [pathName, searchParams, urlEmbedded]
  );

  const value = useMemo<I18nContextType>(
    () => ({
      messages,
      locale,
      t: createT(messages),
      changeLocale,
    }),
    [locale, messages, changeLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/**
 * Hook to access translations in client components
 *
 * Returns the same API as serverTranslation() for consistency:
 * - locale: current locale ("en" | "th")
 * - t: translation function with dot notation and interpolation
 *
 * @example
 * const { locale, t } = useTranslation();
 *
 * // Simple translation
 * t("app.title") // "Central Lab Portal"
 *
 * // Nested dot notation
 * t("login.sign-in-button") // "Sign In"
 *
 * // With interpolation
 * t("greeting.hello", { name: "John" }) // "Hello John!"
 */
export function useTranslation() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}

// Alias for backward compatibility
export const useI18n = useTranslation;
export const LocaleProvider = I18nProvider;
