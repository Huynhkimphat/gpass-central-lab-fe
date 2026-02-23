'use client';

import { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { DateRange } from 'react-day-picker';
import { useAccountFilter } from '../_hooks/use-account-filter';
import { AccountSearch } from './account-search';
import { DatePickerWithRange } from './date-picker-with-range';
import { AccountFiltersContainer } from './account-filters-container';

// ============================================================================
// Filters Component
// ============================================================================

interface LocalFilters {
  createFrom?: Date;
  createTo?: Date;
}

export function AccountFilters() {
  const { filters, actions } = useAccountFilter();
  const [localFilters, setLocalFilters] = useState<LocalFilters>({});

  useEffect(() => {
    const parseDate = (val: string | undefined): Date | undefined => {
      if (!val) return undefined;
      const parsed = parseInt(val, 10);
      return isNaN(parsed) ? dayjs(val).toDate() : dayjs.unix(parsed).toDate();
    };

    setLocalFilters({
      createFrom: parseDate(filters.createFrom),
      createTo: parseDate(filters.createTo),
    });
  }, [filters.createFrom, filters.createTo]);

  const handleDateRangeChange = (dateRange: DateRange | undefined) => {
    if (!dateRange || !dateRange.from || !dateRange.to) {
      if (!dateRange) {
        actions.updateSearchParams({
          createFrom: null,
          createTo: null,
        });
      }
      return;
    }

    const fromTs = dayjs(dateRange.from).startOf('day').unix().toString();
    const toTs = dayjs(dateRange.to).endOf('day').unix().toString();

    actions.updateSearchParams({
      createFrom: fromTs,
      createTo: toTs,
    });
  };

  return (
    <div className='flex flex-col w-full md:w-auto'>
      <div className='grid md:grid-cols-1 gap-2 md:min-w-[200px]'>
        <DatePickerWithRange
          minDate={localFilters.createFrom}
          maxDate={localFilters.createTo}
          onDateChange={handleDateRangeChange}
        />
      </div>
    </div>
  );
}

export function AccountFiltersDefault() {
  return (
    <AccountFiltersContainer>
      <AccountSearch placeholder='Search by...' className='mr-auto' />
      <AccountFilters />
    </AccountFiltersContainer>
  );
}

export * from './account-search';
export * from './date-picker-with-range';
export * from './account-clear-filters';
export * from './account-refresh-button';
export * from './account-filters-container';
export * from './date-picker-field';
