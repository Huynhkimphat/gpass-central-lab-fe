import { endOfDay, format, fromUnixTime, parse, startOfDay } from 'date-fns';
import { enUS, th } from 'date-fns/locale';

import { type Locale } from '@/lib/i18n';

export type DateTime = string | number | Date;

// Default date formats
export const GREGORIAN_DATE_FORMAT = 'dd/MM/yyyy';
const GREGORIAN_DATE_TIME_FORMAT = 'dd/MM/yyyy HH:mm';

// Locale mapping
const localeMap = {
  th: th,
  en: enUS,
};

let currentLocale: Locale = 'th';

/**
 * Initialize locale for date formatting
 */
export const initDateLocale = (locale: Locale) => {
  currentLocale = locale;
};

/**
 * Convert various date formats to Date object
 */
export const toDate = (date: DateTime): Date | null => {
  if (!date) return null;
  if (date instanceof Date) {
    return isNaN(date.getTime()) ? null : date;
  }
  if (typeof date === 'number') {
    // Unix timestamp (seconds)
    return fromUnixTime(date);
  }
  // String date
  const d = new Date(date);
  return isNaN(d.getTime()) ? null : d;
};

/**
 * Set time to start of day (00:00:00.000)
 */
export const toStartDateTime = (date: Date | DateTime): Date | null => {
  const d = toDate(date);
  if (!d) return null;
  return startOfDay(d);
};

/**
 * Set time to end of day (23:59:59.999)
 */
export const toEndDateTime = (date: Date | DateTime): Date | null => {
  const d = toDate(date);
  if (!d) return null;
  return endOfDay(d);
};

/**
 * Format date in Gregorian calendar
 */
export const formatGregorianDate = (
  date: DateTime,
  formatStr: string = GREGORIAN_DATE_FORMAT
): string => {
  const dateObj = toDate(date);
  if (!dateObj) return '--';
  const targetLocale = currentLocale as keyof typeof localeMap;
  return format(dateObj, formatStr, { locale: localeMap[targetLocale] || th });
};

/**
 * Format date and time in Gregorian calendar
 */
export const formatGregorianDateTime = (
  date: DateTime,
  formatStr: string = GREGORIAN_DATE_TIME_FORMAT
): string => {
  const dateObj = toDate(date);
  if (!dateObj) return '--';
  const targetLocale = currentLocale as keyof typeof localeMap;
  return format(dateObj, formatStr, { locale: localeMap[targetLocale] || th });
};

/**
 * Convert Gregorian year to Buddhist Era year
 */
const toBuddhistYear = (date: Date): number => {
  return date.getFullYear() + 543;
};

/**
 * Format date in Thai Buddhist calendar (B.E.)
 * Format: dd/MM/yyyy+543
 */
export const formatThaiDate = (
  thDate: DateTime,
  formatStr: string = GREGORIAN_DATE_FORMAT
): string => {
  const dateObj = toDate(thDate);
  if (!dateObj) return '--';

  const formattedDate = format(dateObj, formatStr, { locale: th });

  // Replace year with Buddhist Era year
  const buddhistYear = toBuddhistYear(dateObj);
  const gregorianYear = dateObj.getFullYear();

  return formattedDate.replace(gregorianYear.toString(), buddhistYear.toString());
};

/**
 * Format date and time in Thai Buddhist calendar (B.E.)
 */
export const formatThaiDateTime = (
  thDate: DateTime,
  formatStr: string = GREGORIAN_DATE_TIME_FORMAT
): string => {
  const dateObj = toDate(thDate);
  if (!dateObj) return '--';

  const formattedDateTime = format(dateObj, formatStr, { locale: th });

  // Replace year with Buddhist Era year
  const buddhistYear = toBuddhistYear(dateObj);
  const gregorianYear = dateObj.getFullYear();

  return formattedDateTime.replace(gregorianYear.toString(), buddhistYear.toString());
};

/**
 * Parse date string to Date object
 */
export const parseDate = (
  dateString: string,
  formatStr: string = GREGORIAN_DATE_FORMAT,
  locale?: Locale
): Date => {
  const targetLocale = locale || currentLocale;
  const localeObj = localeMap[targetLocale as keyof typeof localeMap] || th;

  return parse(dateString, formatStr, new Date(), {
    locale: localeObj,
  });
};

// Re-export date-fns functions for convenience
export { format, parse, startOfDay, endOfDay, fromUnixTime };
export type { Locale as DateFnsLocale } from 'date-fns';
