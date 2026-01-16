import { getDictionaryWithLocale } from "@/lib/i18n";
import { I18nProvider } from "./locale-context";

/**
 * Server Component wrapper that initializes the i18n system
 *
 * This component:
 * 1. Fetches the current locale from cookies (server-side)
 * 2. Loads the dictionary for that locale
 * 3. Passes both to the I18nProvider for client components
 *
 * @example
 * // In app/layout.tsx
 * <LocaleWrapper>
 *   {children}
 * </LocaleWrapper>
 */
export default async function LocaleWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale, messages } = await getDictionaryWithLocale();

  return (
    <I18nProvider locale={locale} messages={messages}>
      {children}
    </I18nProvider>
  );
}
