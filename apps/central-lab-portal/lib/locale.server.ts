'server-only';

// import { headers } from 'next/headers';
import enMessages from '../messages/en.json';
import thMessages from '../messages/th.json';
import { getLocale } from './cookies';
import { createT } from './i18n';

export type Locale = 'en' | 'th';

export type Dictionary = typeof enMessages;

const dictionaries: Record<Locale, any> = {
  en: enMessages,
  th: thMessages,
};

export async function getCurrentLocale(): Promise<Locale> {
  // const headersList = await headers();
  // const locale = (headersList.get('x-locale') || 'en') as Locale;

  return await getLocale();
}

export async function getDictionary(locale: Locale) {
  return dictionaries[locale];
}

export async function getLocaleAndDictionary() {
  const locale = await getCurrentLocale();
  const dictionary = await getDictionary(locale);
  return { locale, dictionary };
}

export async function serverTranslation() {
  const { locale, dictionary } = await getLocaleAndDictionary();

  return {
    locale,
    dictionary,
    t: createT(dictionary),
  };
}
