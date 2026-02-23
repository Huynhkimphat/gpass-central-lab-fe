
'use client';

import { useEffect, useState } from 'react';
import { Search, X, Loader2, Filter } from 'lucide-react';
import { useDebouncedCallback } from 'use-debounce';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { cn } from '@/lib/utils';
import { useReportFilter } from '../_hooks/use-report-filter';
import { ReportReason, ReportStatus, ReportType } from '../_lib/type';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export function ReportSearch({
  className,
  placeholder
}: {
  className?: string;
  placeholder: string;
}) {
  const { filters, actions, isPending } = useReportFilter();
  const [searchValue, setSearchValue] = useState(filters.search ?? '');

  const debouncedSearch = useDebouncedCallback((value: string) => {
    actions.updateSearchParams({ search: value || null });
  }, 300);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    debouncedSearch(value);
  };

  const handleClear = () => {
    setSearchValue('');
    actions.updateSearchParams({ search: null });
  };

  useEffect(() => {
    setSearchValue(filters.search ?? '');
  }, [filters.search]);

  return (
    <div className={cn('relative w-full md:w-64', className)}>
      {isPending ? (
        <Loader2 className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground animate-spin' />
      ) : (
        <Search className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
      )}
      <Input
        placeholder={placeholder}
        className='h-9 pl-9 pr-9 rounded-lg'
        value={searchValue}
        onChange={handleChange}
      />
      {searchValue && (
        <Button
          variant='ghost'
          size='icon'
          className='absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 hover:bg-transparent'
          onClick={handleClear}
        >
          <X className='size-3 text-muted-foreground' />
        </Button>
      )}
    </div>
  );
}

interface MultiSelectFilterProps {
  title: string;
  options: { label: string; value: string }[];
  selectedValues: string[] | undefined;
  onChange: (values: string[]) => void;
}

function MultiSelectFilter({ title, options, selectedValues, onChange }: MultiSelectFilterProps) {
  const selected = new Set(selectedValues || []);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant='outline' size='sm' className='h-9 rounded-lg border-dashed'>
            <Filter className='mr-2 size-4' />
            {title}
            {selected.size > 0 && (
              <>
                <Separator orientation='vertical' className='mx-2 h-4' />
                <Badge
                  variant='secondary'
                  className='rounded-sm px-1 font-normal lg:hidden'
                >
                  {selected.size}
                </Badge>
                <div className='hidden space-x-1 lg:flex'>
                  {selected.size > 2 ? (
                    <Badge
                      variant='secondary'
                      className='rounded-sm px-1 font-normal'
                    >
                      {selected.size} selected
                    </Badge>
                  ) : (
                    options
                      .filter((option) => selected.has(option.value))
                      .map((option) => (
                        <Badge
                          variant='secondary'
                          key={option.value}
                          className='rounded-sm px-1 font-normal'
                        >
                          {option.label}
                        </Badge>
                      ))
                  )}
                </div>
              </>
            )}
          </Button>
        }
      />
      <DropdownMenuContent align='start' className='w-[200px]'>
        <DropdownMenuGroup>
          <DropdownMenuLabel>{title}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {options.map((option) => {
            const isSelected = selected.has(option.value);
            return (
              <DropdownMenuCheckboxItem
                key={option.value}
                checked={isSelected}
                onCheckedChange={(checked) => {
                  const newSelected = new Set(selected);
                  if (checked) {
                    newSelected.add(option.value);
                  } else {
                    newSelected.delete(option.value);
                  }
                  onChange(Array.from(newSelected));
                }}
              >
                {option.label}
              </DropdownMenuCheckboxItem>
            );
          })}
          {selected.size > 0 && (
            <>
              <DropdownMenuSeparator />
              <DropdownMenuCheckboxItem
                checked={false} // Always false, acts as button
                onCheckedChange={() => onChange([])}
                className='justify-center text-center'
              >
                Clear filters
              </DropdownMenuCheckboxItem>
            </>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ReportFilters() {
  const { filters, actions } = useReportFilter();

  const typeOptions = Object.values(ReportType).map((t) => ({ label: t, value: t }));
  const reasonOptions = Object.values(ReportReason).map((r) => ({ label: r, value: r }));

  return (
    <div className='flex flex-wrap items-center gap-3'>
      <ReportSearch
        placeholder='Search...'
      />

      <MultiSelectFilter
        title='Type'
        options={typeOptions}
        selectedValues={filters.type}
        onChange={(vals) => actions.updateSearchParams({ type: vals })}
      />

      <MultiSelectFilter
        title='Reason'
        options={reasonOptions}
        selectedValues={filters.reason}
        onChange={(vals) => actions.updateSearchParams({ reason: vals })}
      />

      <Select
        value={filters.status || 'all'}
        onValueChange={(val) => actions.updateSearchParams({ status: val })}
      >
        <SelectTrigger className='w-auto min-w-[130px] h-9 rounded-lg'>
          <SelectValue placeholder='All Status' />
        </SelectTrigger>
        <SelectContent className='rounded-lg'>
          <SelectItem value='all'>All Status</SelectItem>
          {Object.values(ReportStatus).map((status) => (
            <SelectItem key={status} value={status}>
              {status}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <DateRangePicker
        date={{
          from: filters.start ? new Date(filters.start) : undefined,
          to: filters.end ? new Date(filters.end) : undefined,
        }}
        onDateChange={(range) => {
          actions.updateSearchParams({
            start: range?.from?.toISOString(),
            end: range?.to?.toISOString(),
          });
        }}
        className='h-9'
      />

      <ClearReportFilters />
    </div>
  );
}

function ClearReportFilters() {
  const { hasActiveFilters, actions, isPending } = useReportFilter();
  if (!hasActiveFilters) return null;

  return (
    <Button
      variant='ghost'
      size='sm'
      onClick={actions.handleClearFilters}
      disabled={isPending}
      className='text-muted-foreground h-9 px-3'
    >
      <X className='mr-1 size-4' />
      Clear
    </Button>
  );
}
