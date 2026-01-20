import { getLocale } from '@/lib/cookies';
import { Dictionary, Locale } from '@/lib/i18n';

import { I18nProvider } from './locale-context';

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
  dictionaries,
}: {
  children: React.ReactNode;
  dictionaries: Record<Locale, Dictionary>;
}) {
  const locale = await getLocale();
  const messages = dictionaries[locale];

  return (
    <I18nProvider locale={locale} messages={messages}>
      {children}
    </I18nProvider>
  );
}
