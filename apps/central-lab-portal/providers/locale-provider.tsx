// 'use client';

// import {
//   type ReactNode,
//   createContext,
//   useCallback,
//   useContext,
//   useEffect,
//   useMemo,
//   useState,
// } from 'react';

// import { NEXT_LOCALE } from '@/lib/constants';
// import type { Dictionary, Locale } from '@/lib/i18n';
// import { createT, i18n } from '@/lib/i18n';
// import { initDateLocale } from '@/utils/date';

// // ============================================================================
// // Types
// // ============================================================================

// type TranslateFn = (key: string, values?: Record<string, unknown>) => string;

// interface LocaleContextType {
//   locale: Locale;
//   setLocale: (locale: Locale) => void;
//   t: TranslateFn;
//   isChangingLocale: boolean;
// }

// interface LocaleProviderProps {
//   children: ReactNode;
//   dictionaries: Record<Locale, Dictionary>;
//   defaultLocale?: Locale;
// }

// // ============================================================================
// // Cookie Utilities (Client-Side)
// // ============================================================================

// function getLocaleCookie(): Locale {
//   if (typeof document === 'undefined') return i18n.defaultLocale as Locale;

//   const cookies = document.cookie.split(';');
//   for (const cookie of cookies) {
//     const [name, value] = cookie.trim().split('=');
//     if (name === NEXT_LOCALE) {
//       const locale = value as Locale;
//       if (i18n.locales.includes(locale)) {
//         return locale;
//       }
//     }
//   }
//   return i18n.defaultLocale as Locale;
// }

// function setLocaleCookie(locale: Locale): void {
//   if (typeof document === 'undefined') return;

//   // Set cookie with 1 year expiry
//   const maxAge = 60 * 60 * 24 * 365;
//   document.cookie = `${NEXT_LOCALE}=${locale};path=/;max-age=${maxAge};samesite=lax`;
// }

// // ============================================================================
// // Context
// // ============================================================================

// const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

// // ============================================================================
// // Provider
// // ============================================================================

// /**
//  * LocaleProvider - Client Component that manages locale state
//  *
//  * Receives all preloaded dictionaries and selects the appropriate one
//  * based on the locale cookie. Locale changes are instant without page reload.
//  *
//  * @example
//  * // In root layout
//  * const dictionaries = getAllDictionaries();
//  * <LocaleProvider dictionaries={dictionaries}>
//  *   {children}
//  * </LocaleProvider>
//  */
// export function LocaleProvider({
//   children,
//   dictionaries,
//   defaultLocale = i18n.defaultLocale as Locale,
// }: LocaleProviderProps) {
//   // Initialize with default, then read cookie on client
//   const [locale, setLocaleState] = useState<Locale>(defaultLocale);
//   const [isChangingLocale, setIsChangingLocale] = useState(false);
//   const [isHydrated, setIsHydrated] = useState(false);

//   // Read locale from cookie after hydration
//   useEffect(() => {
//     const cookieLocale = getLocaleCookie();
//     setLocaleState(cookieLocale);
//     initDateLocale(cookieLocale);
//     setIsHydrated(true);
//   }, []);

//   // Initialize date locale when locale changes (after initial hydration)
//   useEffect(() => {
//     if (isHydrated) {
//       initDateLocale(locale);
//     }
//   }, [locale, isHydrated]);

//   // Handle locale change
//   const handleSetLocale = useCallback(
//     (newLocale: Locale) => {
//       if (newLocale === locale) return;

//       setIsChangingLocale(true);
//       setLocaleCookie(newLocale);
//       setLocaleState(newLocale);

//       // Small delay for transition effect
//       setTimeout(() => {
//         setIsChangingLocale(false);
//       }, 100);
//     },
//     [locale]
//   );

//   // Memoize context value
//   const value = useMemo<LocaleContextType>(() => {
//     const currentDictionary = dictionaries[locale] ?? dictionaries[defaultLocale];
//     return {
//       locale,
//       setLocale: handleSetLocale,
//       t: createT(currentDictionary),
//       isChangingLocale,
//     };
//   }, [locale, dictionaries, defaultLocale, isChangingLocale, handleSetLocale]);

//   return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
// }

// // ============================================================================
// // Hooks
// // ============================================================================

// /**
//  * Hook to access locale and translations in client components
//  *
//  * @example
//  * const { locale, t, setLocale, isChangingLocale } = useLocale();
//  *
//  * // Simple translation
//  * t("app.title") // "Central Lab Portal"
//  *
//  * // Nested dot notation
//  * t("login.sign-in-button") // "Sign In"
//  *
//  * // With interpolation
//  * t("greeting.hello", { name: "John" }) // "Hello John!"
//  *
//  * // Change locale (instant, no reload)
//  * setLocale("th")
//  */
// export function useLocale() {
//   const context = useContext(LocaleContext);
//   if (context === undefined) {
//     throw new Error('useLocale must be used within a LocaleProvider');
//   }
//   return context;
// }

// /**
//  * Hook to access translations (alias for useLocale)
//  * Provides backward compatibility with existing code
//  */
// export function useTranslation() {
//   return useLocale();
// }

// // Aliases for backward compatibility
// export const useI18n = useTranslation;
