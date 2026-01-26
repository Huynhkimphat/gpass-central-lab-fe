'use client';

import { startTransition, useEffect, useState } from 'react';

import {
  IconCalendar,
  IconFilter,
  IconLoader2,
  IconRefresh,
  IconSearch,
  IconX,
} from '@tabler/icons-react';
import { format, parse } from 'date-fns';
import { useDebouncedCallback } from 'use-debounce';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useNavigation } from '@/hooks/use-navigation';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/providers/locale-context';

import { AppStatusConfig, AppTypeConfig } from '../config';
import { usePortalFilter } from '../hooks/use-portal-filter';

// ============================================================================
// Search Input Component
// ============================================================================

interface SearchProps {
  placeholder?: string;
  className?: string;
}

export function PortalSearch({ placeholder = 'Search...', className }: SearchProps) {
  const { isPending, filters, actions } = usePortalFilter();

  const debouncedSearch = useDebouncedCallback((value: string) => {
    actions.updateSearchParams({ q: value || null });
  }, 200);

  return (
    <div className={cn('relative w-64', className)}>
      {isPending ? (
        <IconLoader2 className='absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground animate-spin' />
      ) : (
        <IconSearch className='absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
      )}
      <Input
        defaultValue={filters.q ?? ''}
        onChange={(e) => debouncedSearch(e.target.value)}
        placeholder={placeholder}
        className='h-9 pl-9'
      />
    </div>
  );
}

// ============================================================================
// Filter Popover Component - uses URL as single source of truth
// ============================================================================

interface FilterPopoverProps {
  className?: string;
}

interface LocalFilters {
  fromDate?: Date;
  toDate?: Date;
  type?: string;
  status?: string;
}

export function PortalFilterPopover({ className }: FilterPopoverProps) {
  const { isPending, filters, activeFilterCount, actions } = usePortalFilter();
  const { t } = useTranslation();

  const [isOpen, setIsOpen] = useState(false);

  const [localFilters, setLocalFilters] = useState<LocalFilters>({});

  useEffect(() => {
    if (isOpen) {
      setLocalFilters({
        fromDate: filters.fromDate
          ? parse(filters.fromDate, 'yyyy-MM-dd', new Date())
          : undefined,
        toDate: filters.toDate
          ? parse(filters.toDate, 'yyyy-MM-dd', new Date())
          : undefined,
        type: filters.type,
        status: filters.status,
      });
    }
  }, [isOpen, filters.fromDate, filters.toDate, filters.type, filters.status]);

  const handleLocalFilterChange = (
    key: keyof LocalFilters,
    value: Date | string | null | undefined
  ) => {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: value === 'all' || value === null ? undefined : value,
    }));
  };

  const handleApply = () => {
    actions.updateSearchParams({
      fromDate: localFilters.fromDate
        ? format(localFilters.fromDate, 'yyyy-MM-dd')
        : null,
      toDate: localFilters.toDate ? format(localFilters.toDate, 'yyyy-MM-dd') : null,
      type: localFilters.type || null,
      status: localFilters.status || null,
    });
    setIsOpen(false);
  };

  const handleReset = () => {
    setLocalFilters({
      fromDate: undefined,
      toDate: undefined,
      type: undefined,
      status: undefined,
    });
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger
        render={
          <Button
            variant='outline'
            disabled={isPending}
            className={cn('gap-2', className)}
          />
        }
      >
        <IconFilter className='size-4' />
        <span>{t('common.filters')}</span>
        {activeFilterCount > 0 && (
          <Badge variant='secondary' className='size-5 p-0 justify-center'>
            {activeFilterCount}
          </Badge>
        )}
      </PopoverTrigger>
      <PopoverContent className='w-80' align='end'>
        <div className='space-y-4'>
          {/* <div className='font-medium'>Filter Options</div> */}

          {/* Date Range */}
          <div className='space-y-2'>
            <Label className='text-sm text-muted-foreground'>
              {t('common.date_range')}
            </Label>
            <div className='grid grid-cols-2 gap-2'>
              <DatePickerField
                date={localFilters.fromDate}
                onDateChange={(date) => handleLocalFilterChange('fromDate', date)}
                placeholder='From date'
                maxDate={localFilters.toDate}
              />
              <DatePickerField
                date={localFilters.toDate}
                onDateChange={(date) => handleLocalFilterChange('toDate', date)}
                placeholder='To date'
                minDate={localFilters.fromDate}
              />
            </div>
          </div>

          {/* Type Filter */}
          <div className='space-y-2'>
            <Label className='text-sm text-muted-foreground'>{t('common.type')}</Label>
            <Select
              value={AppTypeConfig[localFilters.type] ?? t('common.all')}
              onValueChange={(value) => handleLocalFilterChange('type', value)}
            >
              <SelectTrigger className='w-full'>
                <SelectValue placeholder='Select type' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>{t('features.application.all_type')}</SelectItem>
                {Object.entries(AppTypeConfig).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status Filter */}
          <div className='space-y-2'>
            <Label className='text-sm text-muted-foreground'>{t('common.status')}</Label>
            <Select
              value={AppStatusConfig[localFilters.status] ?? t('common.all')}
              onValueChange={(value) => handleLocalFilterChange('status', value)}
            >
              <SelectTrigger className='w-full'>
                <SelectValue placeholder='Select status' />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>
                  {t('features.application.all_status')}
                </SelectItem>
                {Object.entries(AppStatusConfig).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Action Buttons */}
          <div className='flex justify-between pt-2'>
            <Button variant='ghost' size='sm' onClick={handleReset}>
              Reset
            </Button>
            <Button size='sm' onClick={handleApply}>
              Apply Filters
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export function ApplicationFilters() {
  const { filters, actions } = useApplicationFilter();
  const { t } = useTranslation();

  const [localFilters, setLocalFilters] = useState<LocalFilters>({});

  useEffect(() => {
    setLocalFilters({
      fromDate: filters.fromDate
        ? parse(filters.fromDate, 'yyyy-MM-dd', new Date())
        : undefined,
      toDate: filters.toDate
        ? parse(filters.toDate, 'yyyy-MM-dd', new Date())
        : undefined,
      type: filters.type,
      status: filters.status,
    });
  }, []);

  const handleLocalFilterChange = (
    key: keyof LocalFilters,
    value: Date | string | null | undefined
  ) => {
    actions.handleFiltersChange({
      fromDate: localFilters.fromDate
        ? format(localFilters.fromDate, 'yyyy-MM-dd')
        : undefined,
      toDate: localFilters.toDate ? format(localFilters.toDate, 'yyyy-MM-dd') : undefined,
      type: localFilters.type || undefined,
      status: localFilters.status || undefined,
    });

    startTransition(() => {
      setLocalFilters((prev) => ({
        ...prev,
        [key]: value === 'all' || value === null ? undefined : value,
      }));
    });
  };

  return (
    <div className='flex'>
      {/* <div className='font-medium'>Filter Options</div> */}

      {/* Date Range */}

      {/* Type Filter */}
      <div className='flex items-center space-x-2'>
        {/* <div className='space-y-2'>
          <div className='grid grid-cols-2 gap-2'>
            <DatePickerField
              date={localFilters.fromDate}
              onDateChange={(date) => handleLocalFilterChange('fromDate', date)}
              placeholder='From date'
              maxDate={localFilters.toDate}
            />
            <DatePickerField
              date={localFilters.toDate}
              onDateChange={(date) => handleLocalFilterChange('toDate', date)}
              placeholder='To date'
              minDate={localFilters.fromDate}
            />
          </div>
        </div> */}
        <div className='grid grid-cols-2 gap-2 min-w-[300px]'>
          <DatePickerField
            date={localFilters.fromDate}
            onDateChange={(date) => handleLocalFilterChange('fromDate', date)}
            placeholder='From date'
            maxDate={localFilters.toDate}
          />
          <DatePickerField
            date={localFilters.toDate}
            onDateChange={(date) => handleLocalFilterChange('toDate', date)}
            placeholder='To date'
            minDate={localFilters.fromDate}
          />
        </div>
        <Select
          value={AppTypeConfig[localFilters.type] ?? t('features.application.all_type')}
          onValueChange={(value) => handleLocalFilterChange('type', value)}
        >
          <SelectTrigger className='min-w-[200px]'>
            <SelectValue placeholder='Select type' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>{t('features.application.all_type')}</SelectItem>
            {Object.entries(AppTypeConfig).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          multiple
          value={
            AppStatusConfig[localFilters.status] ?? t('features.application.all_status')
          }
          onValueChange={(value) => handleLocalFilterChange('status', value)}
        >
          <SelectTrigger className='min-w-[200px]'>
            <SelectValue placeholder='Select status' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>{t('features.application.all_status')}</SelectItem>
            {Object.entries(AppStatusConfig).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

// ============================================================================
// Date Picker Field
// ============================================================================

interface DatePickerFieldProps {
  date?: Date;
  onDateChange: (date: Date | undefined) => void;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
}

function DatePickerField({
  date,
  onDateChange,
  placeholder = 'Pick date',
  minDate,
  maxDate,
}: DatePickerFieldProps) {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant='outline'
            className={cn(
              'w-full justify-start text-left font-normal',
              !date && 'text-muted-foreground'
            )}
          />
        }
      >
        <IconCalendar className='mr-2 size-4' />
        {date ? format(date, 'MMM dd yyyy') : <span>{placeholder}</span>}
      </PopoverTrigger>
      <PopoverContent className='w-auto p-0' align='start'>
        <Calendar
          mode='single'
          selected={date}
          onSelect={onDateChange}
          disabled={(day) => {
            if (minDate && day < minDate) return true;
            if (maxDate && day > maxDate) return true;
            return false;
          }}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  );
}

// ============================================================================
// Clear Button
// ============================================================================

interface ClearProps {
  className?: string;
}

export function PortalClearFilters({ className }: ClearProps) {
  const { isPending, hasActiveFilters, actions } = usePortalFilter();

  if (!hasActiveFilters) return null;

  return (
    <Button
      variant='ghost'
      size='sm'
      onClick={actions.handleClearFilters}
      disabled={isPending}
      className={cn('text-muted-foreground', className)}
    >
      <IconX className='mr-1 size-4' />
      Clear
    </Button>
  );
}

// ============================================================================
// Refresh Button
// ============================================================================

interface RefreshProps {
  className?: string;
}

export function PortalRefreshButton({ className }: RefreshProps) {
  const { isPending } = usePortalFilter();
  const { refresh } = useNavigation();

  return (
    <Button
      variant='outline'
      onClick={refresh}
      disabled={isPending}
      className={className}
    >
      <IconRefresh className={cn('size-5', isPending && 'animate-spin')} />
      Refresh
    </Button>
  );
}

// ============================================================================
// Filters Container (optional wrapper for layout)
// ============================================================================

interface FiltersContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function PortalFiltersContainer({ children, className }: FiltersContainerProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>{children}</div>
  );
}

// ============================================================================
// Default Composition
// ============================================================================

export function PortalFiltersDefault() {
  return (
    <ApplicationFiltersContainer>
      <ApplicationSearch placeholder='Search by...' />
      {/* <ApplicationFilterPopover /> */}
      <div className='ml-auto'>
        <ApplicationFilters />
      </div>
      {/* <ApplicationRefreshButton /> */}
    </ApplicationFiltersContainer>
  );
}
