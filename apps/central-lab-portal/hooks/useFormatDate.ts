'use client';

import { useTranslation } from '@/providers/locale-context';
import { DateTime } from '@/utils/date';
import {
  formatGregorianDate,
  formatGregorianDateTime,
  formatThaiDate,
  formatThaiDateTime,
} from '@/utils/date';

interface UseFormatDateOptions {
  locale?: 'en' | 'th';
}

const useFormatDate = (options?: UseFormatDateOptions) => {
  const { locale } = useTranslation();
  let optionsLocale = locale;

  if (options?.locale) {
    optionsLocale = options.locale;
  }
  const formatDate = (date: DateTime, format?: string) => {
    if (typeof date === 'number' && date < 0) {
      return '--';
    }
    if (optionsLocale === 'th') {
      return formatThaiDate(date, format);
    }
    return formatGregorianDate(date, format);
  };

  const formatDateTime = (date: DateTime, format?: string) => {
    if (typeof date === 'number' && date < 0) {
      return '--';
    }
    if (optionsLocale === 'th') {
      return formatThaiDateTime(date, format);
    }
    return formatGregorianDateTime(date, format);
  };

  return {
    formatDate,
    formatDateTime,
  };
};

export default useFormatDate;
