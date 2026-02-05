'use client';

import { Route } from 'next';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { IconX } from '@tabler/icons-react';
import { endOfDay, format, parse, startOfDay, subDays } from 'date-fns';
import { DateRange } from 'react-day-picker';

import { Button } from '@/components/ui/button';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { useTranslation } from '@/providers/locale-context';

/**
 * Parse date string (yyyy-MM-dd) to Date object
 */
function parseDate(dateString: string | null): Date | undefined {
  if (!dateString) return undefined;
  try {
    return parse(dateString, 'yyyy-MM-dd', new Date());
  } catch {
    return undefined;
  }
}

/**
 * Format Date to yyyy-MM-dd string
 */
function formatDate(date: Date): string {
  return format(date, 'yyyy-MM-dd');
}

/**
 * Convert Date to Unix timestamp (seconds)
 */
function toUnixTimestamp(date: Date): number {
  return Math.floor(date.getTime() / 1000);
}

export function DateRangeFilter() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { locale } = useTranslation();

  const fromDateParam = searchParams.get('fromDate');
  const toDateParam = searchParams.get('toDate');

  const defaultFromDate = fromDateParam
    ? parseDate(fromDateParam)
    : startOfDay(subDays(new Date(), 30));
  const defaultToDate = toDateParam ? parseDate(toDateParam) : endOfDay(new Date());

  const [date, setDate] = useState<DateRange | undefined>({
    from: defaultFromDate,
    to: defaultToDate,
  });

  useEffect(() => {
    const newDate = {
      from: fromDateParam ? parseDate(fromDateParam) : startOfDay(subDays(new Date(), 30)),
      to: toDateParam ? parseDate(toDateParam) : endOfDay(new Date()),
    };
    setDate(newDate);
  }, [fromDateParam, toDateParam]);

  const updateSearchParams = (dateRange: DateRange | undefined) => {
    if (!dateRange?.from || !dateRange?.to) return;

    const params = new URLSearchParams(searchParams.toString());
    // Store as yyyy-MM-dd format in URL (fromDate, toDate)
    params.set('fromDate', formatDate(dateRange.from));
    params.set('toDate', formatDate(dateRange.to));
    router.push(`${pathname}?${params.toString()}` as Route);
  };

  const handleClear = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('fromDate');
    params.delete('toDate');
    router.push(`${pathname}?${params.toString()}` as Route);
  };

  return (
    <div className='flex items-center gap-2'>
      <DateRangePicker
        date={date}
        onDateChange={updateSearchParams}
        numberOfMonths={2}
        align='start'
        placeholder='Select date range'
        size='sm'
        locale={locale}
      />
      {(fromDateParam || toDateParam) && (
        <Button variant='ghost' size='sm' onClick={handleClear}>
          <IconX className='size-4' />
        </Button>
      )}
    </div>
  );
}

/**
 * Hook to get date range filter params formatted for API calls
 * Converts URL params (fromDate, toDate in yyyy-MM-dd) to API params (from_date, to_date as Unix timestamps)
 *
 * @example
 * const apiParams = useDateRangeFilterParams();
 * // URL has: ?fromDate=2024-01-01&toDate=2024-01-31
 * // Returns: { from_date: 1704067200, to_date: 1706745599 }
 */
export function useDateRangeFilterParams() {
  const searchParams = useSearchParams();

  const fromDateStr = searchParams.get('fromDate');
  const toDateStr = searchParams.get('toDate');

  const fromDate = fromDateStr ? parseDate(fromDateStr) : undefined;
  const toDate = toDateStr ? parseDate(toDateStr) : undefined;

  return {
    from_date: fromDate ? toUnixTimestamp(startOfDay(fromDate)) : undefined,
    to_date: toDate ? toUnixTimestamp(endOfDay(toDate)) : undefined,
  };
}
