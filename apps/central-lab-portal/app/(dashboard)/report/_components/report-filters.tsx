'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useState } from 'react';

import { IconFilter, IconSearch, IconX } from '@tabler/icons-react';
import { format, parse } from 'date-fns';
import { Download } from 'lucide-react';
import { DateRange } from 'react-day-picker';
import { useDebouncedCallback } from 'use-debounce';

import { Button } from '@/components/ui/button';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import {
  CentralLabBranches,
  CentralLabService,
  CentralLabServiceLabel,
} from '../_lib/type';

// Define explicit colors for the service badges
export const SERVICE_COLORS: Record<string, string> = {
  durian_check:
    'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400',
  cadmium:
    'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400',
  pesticide_fruits:
    'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400',
};

export function ReportFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read current URL state
  const fromDateStr = searchParams.get('fromDate');
  const toDateStr = searchParams.get('toDate');
  const qStr = searchParams.get('q') ?? '';
  const serviceStr = searchParams.get('service');
  const branchStr = searchParams.get('branch');

  const selectedServices = serviceStr ? serviceStr.split(',') : [];
  const selectedBranches = branchStr ? branchStr.split(',') : [];

  const updateParams = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([k, v]) => {
        if (v) params.set(k, v);
        else params.delete(k);
      });
      // Reset to page 1 always when filters change
      params.set('page', '1');
      router.push(`/report?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  // Search state
  // Sync search state if URL changes externally
  const [searchValue, setSearchValue] = useState(qStr);

  if (qStr !== searchValue && !searchParams.has('q') && searchValue !== '') {
    // If the URL cleared but we still have a local value, clear it (e.g. going from /report?q=123 to /report)
    setSearchValue('');
  } else if (qStr !== '' && qStr !== searchValue) {
    // If the URL has a different query than our state, update state
    setSearchValue(qStr);
  }

  const debouncedSearch = useDebouncedCallback((value: string) => {
    updateParams({ q: value || null });
  }, 300);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    debouncedSearch(value);
  };

  const handleClearSearch = () => {
    setSearchValue('');
    debouncedSearch.cancel();
    updateParams({ q: null });
  };

  // Date Range state
  const dateRangeValue: DateRange | undefined =
    fromDateStr || toDateStr
      ? {
          from: fromDateStr ? parse(fromDateStr, 'yyyy-MM-dd', new Date()) : undefined,
          to: toDateStr ? parse(toDateStr, 'yyyy-MM-dd', new Date()) : undefined,
        }
      : undefined;

  const handleDateChange = useCallback(
    (dateRange: DateRange | undefined) => {
      updateParams({
        fromDate: dateRange?.from ? format(dateRange.from, 'yyyy-MM-dd') : null,
        toDate: dateRange?.to ? format(dateRange.to, 'yyyy-MM-dd') : null,
      });
    },
    [updateParams]
  );

  // Service toggle
  const handleServiceToggle = (service: string) => {
    const newServices = selectedServices.includes(service)
      ? selectedServices.filter((s) => s !== service)
      : [...selectedServices, service];

    updateParams({ service: newServices.length > 0 ? newServices.join(',') : null });
  };

  // Branch toggle
  const handleBranchToggle = (branch: string) => {
    const newBranches = selectedBranches.includes(branch)
      ? selectedBranches.filter((b) => b !== branch)
      : [...selectedBranches, branch];

    updateParams({ branch: newBranches.length > 0 ? newBranches.join(',') : null });
  };

  // Clear all
  const handleClearAll = () => {
    setSearchValue('');
    debouncedSearch.cancel();
    updateParams({ q: null, service: null, branch: null, fromDate: null, toDate: null });
  };

  const hasActiveFilters = !!(qStr || serviceStr || branchStr || fromDateStr || toDateStr);

  const handleExport = (type: 'csv' | 'excel') => {
    // In a real app, this would hit an API endpoint that handles the export.
    // For this mock demonstration, we'll alert the user.
    alert(`Exporting data to ${type.toUpperCase()}...`);
  };

  return (
    <div className='flex flex-wrap items-center gap-2 mb-2 sticky top-14 md:top-0 z-30 bg-sidebar-accent pt-2 pb-2 -mx-4 px-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]'>
      {/* Search */}
      <div className='relative w-full md:w-64 mr-auto'>
        <IconSearch className='absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
        <Input
          value={searchValue}
          onChange={handleSearchChange}
          placeholder='Search by...'
          className='h-9 pl-9 pr-9'
        />
        {searchValue && (
          <Button
            variant='ghost'
            onClick={handleClearSearch}
            className='absolute right-2 top-1/2 -translate-y-1/2 hover:bg-transparent p-0'
          >
            <kbd className='px-1.5 py-0.5 text-xs text-heading bg-neutral-tertiary border border-default-medium rounded-lg'>
              Esc
            </kbd>
          </Button>
        )}
      </div>

      <div className='flex flex-col w-full md:w-auto'>
        <div className='flex items-center gap-2'>
          {/* Date Range */}
          <Field className='mx-0 m-0 w-64'>
            <DateRangePicker
              date={dateRangeValue}
              onDateChange={handleDateChange}
              numberOfMonths={2}
              align='start'
              placeholder='Date range'
              showPresets={false}
              className='px-2.5 h-9 w-full'
            />
          </Field>

          {/* Service Filter (Multi-select) */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant='outline'
                  className='justify-between gap-2 h-9 font-normal w-48'
                />
              }
            >
              <span className='truncate'>
                {selectedServices.length === 0
                  ? 'All Services'
                  : selectedServices.length === 1
                    ? CentralLabServiceLabel[selectedServices[0] as CentralLabService]
                    : `${selectedServices.length} services selected`}
              </span>
              <IconFilter className='size-4 opacity-50 shrink-0' />
            </DropdownMenuTrigger>
            <DropdownMenuContent className='w-56'>
              <DropdownMenuCheckboxItem
                checked={selectedServices.length === 0}
                onCheckedChange={() => updateParams({ service: null })}
              >
                <div className='flex items-center gap-2'>
                  <span className='w-2.5 h-2.5 rounded-full bg-transparent' />
                  All Services
                </div>
              </DropdownMenuCheckboxItem>
              {(
                Object.entries(CentralLabServiceLabel) as [CentralLabService, string][]
              ).map(([value, label]) => {
                const solidDotColor = value === 'durian_check' ? 'bg-green-500' :
                                    value === 'cadmium' ? 'bg-orange-500' :
                                    value === 'pesticide_fruits' ? 'bg-purple-500' : 'bg-muted';
                return (
                  <DropdownMenuCheckboxItem
                    key={value}
                    checked={selectedServices.includes(value)}
                    onCheckedChange={() => handleServiceToggle(value)}
                  >
                    <div className='flex items-center gap-2'>
                      <span className={`w-2.5 h-2.5 rounded-full ${solidDotColor}`} />
                      {label}
                    </div>
                  </DropdownMenuCheckboxItem>
                );
              })}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Branch Filter (Multi-select) */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant='outline' className='justify-between gap-2 h-9 font-normal w-48' />
              }
            >
              <span className='truncate'>
                {selectedBranches.length === 0
                  ? 'All Branches'
                  : selectedBranches.length === 1
                  ? selectedBranches[0]
                  : `${selectedBranches.length} branches selected`}
              </span>
              <IconFilter className='size-4 opacity-50 shrink-0' />
            </DropdownMenuTrigger>
            <DropdownMenuContent className='w-56'>
              <DropdownMenuCheckboxItem
                checked={selectedBranches.length === 0}
                onCheckedChange={() => updateParams({ branch: null })}
              >
                All Branches
              </DropdownMenuCheckboxItem>
              {CentralLabBranches.map((branch) => (
                <DropdownMenuCheckboxItem
                  key={branch}
                  checked={selectedBranches.includes(branch)}
                  onCheckedChange={() => handleBranchToggle(branch)}
                >
                  {branch}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Export Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant='default' className='gap-2 h-9'>
                  <Download className='size-4' />
                  Export
                </Button>
              }
            />
            <DropdownMenuContent align='end'>
              <DropdownMenuItem onClick={() => handleExport('csv')}>
                Download CSV
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleExport('excel')}>
                Download Excel
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Clear filters */}
      {hasActiveFilters && (
        <Button
          variant='ghost'
          size='sm'
          onClick={handleClearAll}
          className='text-muted-foreground h-9'
        >
          <IconX className='mr-1 size-4' />
          Clear
        </Button>
      )}
    </div>
  );
}
