import React from 'react';

import { getLocaleAndDictionary } from '@/lib/locale.server';

import { LocaleProvider } from './locale-context';

export default async function LocaleWrapper({ children }: { children: React.ReactNode }) {
  const { locale, dictionary } = await getLocaleAndDictionary();

  return (
    <LocaleProvider locale={locale} dictionary={dictionary}>
      {children}
    </LocaleProvider>
  );
}
