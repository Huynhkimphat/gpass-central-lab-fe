'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

import { type Locale, localeConfig } from '@/lib/i18n';
import { setLocaleCookie } from '@/lib/utils/cookie';

interface LocaleSwitcherProps {
  locale: Locale;
}

export function LocaleSwitcher({ locale }: LocaleSwitcherProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleLocaleChange = useCallback(
    async (newLocale: Locale) => {
      await setLocaleCookie(newLocale);

      const params = new URLSearchParams(searchParams.toString());
      params.set('lang', newLocale);

      window.location.href = `${pathname}?${params.toString()}`;
    },
    [pathname, searchParams]
  );

  const nextLocale: Locale = locale === 'en' ? 'th' : 'en';
  const nextConfig = localeConfig[nextLocale];

  return (
    <button
      id='locale-switcher-btn'
      onClick={() => handleLocaleChange(nextLocale)}
      title={`Switch to ${nextConfig.name}`}
      className='flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 shadow-sm transition-all hover:border-green-500 hover:bg-green-50 hover:text-green-700 active:scale-95'
    >
      <span className='text-base leading-none'>{nextConfig.flag}</span>
      <span>{nextConfig.abbr}</span>
    </button>
  );
}
