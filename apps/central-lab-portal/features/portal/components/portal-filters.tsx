'use client';

import { createContext, useContext, useState } from 'react';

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
import { cn } from '@/lib/utils';

import { AppStatusConfig, AppTypeConfig } from '../config';
import {
  type UsePortalFilterParamsReturn,
  usePortalFilterParams,
} from '../hooks/use-portal-filter-params';

// ============================================================================
// Context
// ============================================================================

const PortalFiltersContext = createContext<UsePortalFilterParamsReturn | null>(null);

function usePortalFiltersContext() {
  const context = useContext(PortalFiltersContext);
  if (!context) {
    throw new Error(
      'PortalFilters compound components must be used within PortalFilters'
    );
  }
  return context;
}

// ============================================================================
// Root Component
// ============================================================================

interface PortalFiltersProps {
  children: React.ReactNode;
  className?: string;
}

function PortalFiltersRoot({ children, className }: PortalFiltersProps) {
  const filterParams = usePortalFilterParams();

  return (
    <PortalFiltersContext.Provider value={filterParams}>
      <div className={cn('flex flex-wrap items-center gap-2', className)}>{children}</div>
    </PortalFiltersContext.Provider>
  );
}

// ============================================================================
// Search Input Component
// ============================================================================

interface SearchProps {
  placeholder?: string;
  className?: string;
}

function Search({ placeholder = 'Search...', className }: SearchProps) {
  const { isPending, params, updateParam } = usePortalFiltersContext();

  // Debounced search with 200ms delay
  const debouncedSearch = useDebouncedCallback((value: string) => {
    updateParam('q', value || null);
  }, 200);

  return (
    <div className={cn('relative w-64', className)}>
      {isPending ? (
        <IconLoader2 className='absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground animate-spin' />
      ) : (
        <IconSearch className='absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
      )}
      <Input
        defaultValue={params.q ?? ''}
        onChange={(e) => debouncedSearch(e.target.value)}
        placeholder={placeholder}
        className='h-9 pl-9'
      />
    </div>
  );
}

// ============================================================================
// Filter Popover Component (contains date range, type, status)
// ============================================================================

interface FilterPopoverProps {
  className?: string;
}

function FilterPopover({ className }: FilterPopoverProps) {
  const { isPending, params, activeFilterCount, updateParams } =
    usePortalFiltersContext();
  const [open, setOpen] = useState(false);

  // Local state for filters - initialized from URL when popover opens
  const [fromDate, setFromDate] = useState<Date | undefined>(() =>
    params.fromDate ? parse(params.fromDate, 'yyyy-MM-dd', new Date()) : undefined
  );
  const [toDate, setToDate] = useState<Date | undefined>(() =>
    params.toDate ? parse(params.toDate, 'yyyy-MM-dd', new Date()) : undefined
  );
  const [type, setType] = useState(params.type || 'all');
  const [status, setStatus] = useState(params.status || 'all');

  // Reset local state to URL values when popover opens
  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) {
      setFromDate(
        params.fromDate ? parse(params.fromDate, 'yyyy-MM-dd', new Date()) : undefined
      );
      setToDate(
        params.toDate ? parse(params.toDate, 'yyyy-MM-dd', new Date()) : undefined
      );
      setType(params.type || 'all');
      setStatus(params.status || 'all');
    }
    setOpen(isOpen);
  };

  const handleApply = () => {
    updateParams({
      fromDate: fromDate ? format(fromDate, 'yyyy-MM-dd') : null,
      toDate: toDate ? format(toDate, 'yyyy-MM-dd') : null,
      type: type === 'all' ? null : type,
      status: status === 'all' ? null : status,
    });
    setOpen(false);
  };

  const handleReset = () => {
    setFromDate(undefined);
    setToDate(undefined);
    setType('all');
    setStatus('all');
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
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
                onDateChange={setFromDate}
                placeholder='From'
                maxDate={toDate}
              />
              <DatePickerField
                date={toDate}
                onDateChange={setToDate}
                placeholder='To'
                minDate={fromDate}
              />
            </div>
          </div>

          {/* Type Filter */}
          <div className='space-y-2'>
            <Label className='text-sm text-muted-foreground'>Type</Label>
            <Select value={type} onValueChange={(v) => setType(v || 'all')}>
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
            <Select value={status} onValueChange={(v) => setStatus(v || 'all')}>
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

          {/* Actions */}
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

// ============================================================================
// Date Picker Field (internal component for FilterPopover)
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
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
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
          onSelect={(selectedDate) => {
            onDateChange(selectedDate);
            setOpen(false);
          }}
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
// Clear Filters Button
// ============================================================================

interface ClearFiltersProps {
  className?: string;
}

function ClearFilters({ className }: ClearFiltersProps) {
  const { isPending, hasActiveFilters, clearAllFilters } = usePortalFiltersContext();

  if (!hasActiveFilters) return null;

  return (
    <Button
      variant='ghost'
      size='sm'
      onClick={clearAllFilters}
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

interface RefreshButtonProps {
  className?: string;
}

function RefreshButton({ className }: RefreshButtonProps) {
  const { isPending, refresh } = usePortalFiltersContext();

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
// Compound Component Export
// ============================================================================

export const PortalFilters = Object.assign(PortalFiltersRoot, {
  Search,
  FilterPopover,
  ClearFilters,
  RefreshButton,
});

// ============================================================================
// Preset Compositions
// ============================================================================

/**
 * Default filter layout with search and filter popover
 * Usage: <PortalFiltersDefault />
 */
export function PortalFiltersDefault() {
  return (
    <PortalFilters>
      <PortalFilters.Search placeholder='Search by...' />
      <PortalFilters.FilterPopover />
      <PortalFilters.RefreshButton />
    </PortalFilters>
  );
}
