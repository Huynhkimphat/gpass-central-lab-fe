"use client";

import { createContext, type ReactNode, useContext, useMemo } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";
import { createT } from "@/lib/i18n";
import { initDateLocale } from "@/utils/date";

/**
 * Translation function type
 * Supports dot notation and {{variable}} interpolation
 */
type TranslateFn = (key: string, values?: Record<string, unknown>) => string;

interface I18nContextType {
  locale: Locale;
  t: TranslateFn;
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
export function I18nProvider({
  locale,
  messages,
  children,
}: I18nProviderProps) {
  // Initialize date locale
  initDateLocale(locale);

  const value = useMemo<I18nContextType>(
    () => ({
      locale,
      t: createT(messages),
    }),
    [locale, messages],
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
    throw new Error("useTranslation must be used within an I18nProvider");
  }
  return context;
}

// Alias for backward compatibility
export const useI18n = useTranslation;
export const LocaleProvider = I18nProvider;
