'use client';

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

export function PortalFilterPopover({ className }: FilterPopoverProps) {
  const { isPending, filters, activeFilterCount, actions } = usePortalFilter();

  // Derive date objects from URL params (computed, no useState)
  const fromDate = filters.fromDate
    ? parse(filters.fromDate, 'yyyy-MM-dd', new Date())
    : undefined;
  const toDate = filters.toDate
    ? parse(filters.toDate, 'yyyy-MM-dd', new Date())
    : undefined;

  const handleFilterChange = (key: string, value: string | Date | null | undefined) => {
    let processedValue: string | null = null;

    if (value instanceof Date) {
      processedValue = format(value, 'yyyy-MM-dd');
    } else if (value && value !== 'all') {
      processedValue = value;
    }

    actions.updateSearchParams({ [key]: processedValue });
  };

  const handleReset = () => {
    actions.updateSearchParams({
      fromDate: null,
      toDate: null,
      type: null,
      status: null,
    });
  };

  return (
    <Popover>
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
        <span>Filters</span>
        {activeFilterCount > 0 && (
          <Badge variant='secondary' className='size-5 p-0 justify-center'>
            {activeFilterCount}
          </Badge>
        )}
      </PopoverTrigger>
      <PopoverContent className='w-80' align='end'>
        <div className='space-y-4'>
          <div className='font-medium'>Filter Options</div>

          {/* Date Range */}
          <div className='space-y-2'>
            <Label className='text-sm text-muted-foreground'>Date Range</Label>
            <div className='grid grid-cols-2 gap-2'>
              <DatePickerField
                date={fromDate}
                onDateChange={(date) => handleFilterChange('fromDate', date)}
                placeholder='From'
                maxDate={toDate}
              />
              <DatePickerField
                date={toDate}
                onDateChange={(date) => handleFilterChange('toDate', date)}
                placeholder='To'
                minDate={fromDate}
              />
            </div>
          </div>

          {/* Type Filter */}
          <div className='space-y-2'>
            <Label className='text-sm text-muted-foreground'>Type</Label>
            <Select
              value={filters.type || 'all'}
              onValueChange={(value) => handleFilterChange('type', value)}
            >
              <SelectTrigger className='w-full'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Types</SelectItem>
                {Object.entries(AppTypeConfig).map(([value, config]) => (
                  <SelectItem key={value} value={value}>
                    {config.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status Filter */}
          <div className='space-y-2'>
            <Label className='text-sm text-muted-foreground'>Status</Label>
            <Select
              value={filters.status || 'all'}
              onValueChange={(value) => handleFilterChange('status', value)}
            >
              <SelectTrigger className='w-full'>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value='all'>All Status</SelectItem>
                {Object.entries(AppStatusConfig).map(([value, config]) => (
                  <SelectItem key={value} value={value}>
                    {config.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Reset Button */}
          <div className='flex justify-end pt-2'>
            <Button variant='ghost' size='sm' onClick={handleReset}>
              Reset Filters
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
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
              'w-full justify-start text-left font-normal text-sm',
              !date && 'text-muted-foreground'
            )}
          />
        }
      >
        <IconCalendar className='mr-2 size-4' />
        {date ? format(date, 'MMM dd') : <span>{placeholder}</span>}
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
      size='icon'
      onClick={refresh}
      disabled={isPending}
      className={className}
    >
      <IconRefresh className={cn('size-4', isPending && 'animate-spin')} />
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
    <PortalFiltersContainer>
      <PortalSearch placeholder='Search by...' />
      <PortalFilterPopover />
      <PortalRefreshButton />
    </PortalFiltersContainer>
  );
}
