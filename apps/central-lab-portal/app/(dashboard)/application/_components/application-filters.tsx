'use client';

import { useEffect, useState } from 'react';

import {
  IconCalendar,
  IconFilter,
  IconLoader2,
  IconRefresh,
  IconSearch,
  IconX,
} from '@tabler/icons-react';
import { format, parse } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { DateRange, isDateRange } from 'react-day-picker';
import { useDebouncedCallback } from 'use-debounce';

import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useNavigation } from '@/hooks/use-navigation';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/providers/locale-context';

import { useApplicationFilter } from '../_hooks/use-application-filter';
import { AppStatusConfig, AppTypeConfig } from '../_lib/config';

// ============================================================================
// Search Input Component
// ============================================================================

interface SearchProps {
  placeholder?: string;
  className?: string;
}

export function ApplicationSearch({ placeholder = 'Search...', className }: SearchProps) {
  const { isPending, filters, actions } = useApplicationFilter();
  const [searchValue, setSearchValue] = useState(filters.q ?? '');

  const debouncedSearch = useDebouncedCallback((value: string) => {
    actions.updateSearchParams({ q: value || null }, false);
  }, 300);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    debouncedSearch(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setSearchValue('');
      debouncedSearch.cancel();
      actions.updateSearchParams({ q: null }, false);
    }
  };

  const handleClear = () => {
    setSearchValue('');
    debouncedSearch.cancel();
    actions.updateSearchParams({ q: null }, false);
  };

  useEffect(() => {
    // Only update local state if the URL param is different from current value
    // This prevents the input from jumping around during typing
    const urlQuery = filters.q ?? '';
    if (urlQuery !== searchValue && !debouncedSearch.isPending()) {
      setSearchValue(urlQuery);
    }
  }, [filters.q]);

  return (
    <div className={cn('relative w-full md:w-64', className)}>
      {isPending ? (
        <IconLoader2 className='absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground animate-spin' />
      ) : (
        <IconSearch className='absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
      )}
      <Input
        value={searchValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className='h-9 pl-9 pr-9'
      />
      {searchValue && (
        <Button
          variant='ghost'
          onClick={handleClear}
          className='absolute right-2 top-1/2 -translate-y-1/2 hover:bg-transparent p-0'
          aria-label='Clear search'
        >
          <kbd className='px-1.5 py-0.5 text-xs font-semibold text-heading bg-neutral-tertiary border border-default-medium rounded-lg'>
            Esc
          </kbd>{' '}
        </Button>
      )}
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
  dateRange?: DateRange;
  type?: string;
  status?: string | string[];
}

// export function ApplicationFilterPopover({ className }: FilterPopoverProps) {
//   const { isPending, filters, activeFilterCount, actions } = useApplicationFilter();
//   const { t } = useTranslation();

//   const [isOpen, setIsOpen] = useState(false);

//   const [localFilters, setLocalFilters] = useState<LocalFilters>({});

//   useEffect(() => {
//     if (isOpen) {
//       setLocalFilters({
//         fromDate: filters.fromDate
//           ? parse(filters.fromDate, 'yyyy-MM-dd', new Date())
//           : undefined,
//         toDate: filters.toDate
//           ? parse(filters.toDate, 'yyyy-MM-dd', new Date())
//           : undefined,
//         type: filters.type,
//         status: filters.status,
//       });
//     }
//   }, [isOpen, filters.fromDate, filters.toDate, filters.type, filters.status]);

//   const handleLocalFilterChange = (
//     key: keyof LocalFilters,
//     value: Date | string | null | undefined
//   ) => {
//     setLocalFilters((prev) => ({
//       ...prev,
//       [key]: value === 'all' || value === null ? undefined : value,
//     }));
//   };

//   const handleApply = () => {
//     actions.updateSearchParams({
//       fromDate: localFilters.fromDate
//         ? format(localFilters.fromDate, 'yyyy-MM-dd')
//         : null,
//       toDate: localFilters.toDate ? format(localFilters.toDate, 'yyyy-MM-dd') : null,
//       type: localFilters.type || null,
//       status: localFilters.status || null,
//     });
//     setIsOpen(false);
//   };

//   const handleReset = () => {
//     setLocalFilters({
//       fromDate: undefined,
//       toDate: undefined,
//       type: undefined,
//       status: undefined,
//     });
//   };

//   return (
//     <Popover open={isOpen} onOpenChange={setIsOpen}>
//       <PopoverTrigger
//         render={
//           <Button
//             variant='outline'
//             disabled={isPending}
//             className={cn('gap-2', className)}
//           />
//         }
//       >
//         <IconFilter className='size-4' />
//         <span>{t('common.filters')}</span>
//         {activeFilterCount > 0 && (
//           <Badge variant='secondary' className='size-5 p-0 justify-center'>
//             {activeFilterCount}
//           </Badge>
//         )}
//       </PopoverTrigger>
//       <PopoverContent className='w-80' align='end'>
//         <div className='space-y-4'>
//           {/* <div className='font-medium'>Filter Options</div> */}

//           {/* Date Range */}
//           <div className='space-y-2'>
//             <Label className='text-sm text-muted-foreground'>
//               {t('common.date_range')}
//             </Label>
//             <div className='grid grid-cols-2 gap-2'>
//               <DatePickerField
//                 date={localFilters.fromDate}
//                 onDateChange={(date) => handleLocalFilterChange('fromDate', date)}
//                 placeholder='From date'
//                 maxDate={localFilters.toDate}
//               />
//               <DatePickerField
//                 date={localFilters.toDate}
//                 onDateChange={(date) => handleLocalFilterChange('toDate', date)}
//                 placeholder='To date'
//                 minDate={localFilters.fromDate}
//               />
//             </div>
//           </div>

//           {/* Type Filter */}
//           <div className='space-y-2'>
//             <Label className='text-sm text-muted-foreground'>{t('common.type')}</Label>
//             <Select
//               value={AppTypeConfig[localFilters.type] ?? t('common.all')}
//               onValueChange={(value) => handleLocalFilterChange('type', value)}
//             >
//               <SelectTrigger className='w-full'>
//                 <SelectValue placeholder='Select type' />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value='all'>{t('features.application.all_type')}</SelectItem>
//                 {Object.entries(AppTypeConfig).map(([value, label]) => (
//                   <SelectItem key={value} value={value}>
//                     {label}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>

//           {/* Status Filter */}
//           <div className='space-y-2'>
//             <Label className='text-sm text-muted-foreground'>{t('common.status')}</Label>
//             <Select
//               multiple
//               value={AppStatusConfig[localFilters.status] ?? t('common.all')}
//               onValueChange={(value) => handleLocalFilterChange('status', value)}
//             >
//               <SelectTrigger className='w-full'>
//                 <SelectValue placeholder='Select status' />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value='all'>
//                   {t('features.application.all_status')}
//                 </SelectItem>
//                 {Object.entries(AppStatusConfig).map(([value, label]) => (
//                   <SelectItem key={value} value={value}>
//                     {label}
//                   </SelectItem>
//                 ))}
//               </SelectContent>
//             </Select>
//           </div>

//           {/* Action Buttons */}
//           <div className='flex justify-between pt-2'>
//             <Button variant='ghost' size='sm' onClick={handleReset}>
//               Reset
//             </Button>
//             <Button size='sm' onClick={handleApply}>
//               Apply Filters
//             </Button>
//           </div>
//         </div>
//       </PopoverContent>
//     </Popover>
//   );
// }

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
      status: filters.status ? filters.status.split(',') : [],
    });
  }, [filters.fromDate, filters.toDate, filters.type, filters.status]);

  const handleLocalFilterChange = (
    key: keyof LocalFilters,
    value: Date | DateRange | string | string[] | null | undefined
  ) => {
    const normalizedValue = value === 'all' || value === null ? undefined : value;

    const updatedFilters = {
      ...localFilters,
      [key]: normalizedValue,
    };
    setLocalFilters(updatedFilters);

    if (key === 'dateRange' && value && isDateRange(value)) {
      updatedFilters.fromDate = value?.from;
      updatedFilters.toDate = value?.to;
    }

    actions.updateSearchParams({
      fromDate: updatedFilters.fromDate
        ? format(updatedFilters.fromDate, 'yyyy-MM-dd')
        : null,
      toDate: updatedFilters.toDate ? format(updatedFilters.toDate, 'yyyy-MM-dd') : null,
      type: updatedFilters.type || null,
      status: Array.isArray(updatedFilters.status)
        ? updatedFilters.status.join(',') || null
        : updatedFilters.status || null,
    });
  };

  const handleStatusToggle = (statusValue: string) => {
    const currentStatuses = Array.isArray(localFilters.status) ? localFilters.status : [];
    const newStatuses = currentStatuses.includes(statusValue)
      ? currentStatuses.filter((s) => s !== statusValue)
      : [...currentStatuses, statusValue];

    handleLocalFilterChange('status', newStatuses.length > 0 ? newStatuses : null);
  };

  const selectedStatuses = Array.isArray(localFilters.status) ? localFilters.status : [];

  const getTypeLabel = () => {
    if (!localFilters.type) return t('features.application.all_type');
    return AppTypeConfig[localFilters.type] || t('features.application.all_type');
  };

  const getStatusLabel = () => {
    if (selectedStatuses.length === 0) return t('features.application.all_status');
    if (selectedStatuses.length === 1) return AppStatusConfig[selectedStatuses[0]];
    return `${selectedStatuses.length} selected`;
  };

  return (
    <div className='flex flex-col w-full md:w-auto'>
      <div className='grid md:grid-cols-3 gap-2 md:min-w-[300px]'>
        <DatePickerWithRange
          minDate={localFilters.fromDate}
          maxDate={localFilters.toDate}
          onDateChange={(dateRange) => {
            handleLocalFilterChange('dateRange', dateRange);
          }}
        />

        {/* Type Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant='outline' className='justify-between w-full font-normal' />
            }
          >
            <span className='truncate'>{getTypeLabel()}</span>
            <IconFilter className='ml-2 size-4 shrink-0 opacity-50' />
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-56'>
            <DropdownMenuRadioGroup
              value={localFilters.type || 'all'}
              onValueChange={(value) => handleLocalFilterChange('type', value)}
            >
              <DropdownMenuRadioItem value='all'>
                {t('features.application.all_type')}
              </DropdownMenuRadioItem>
              <DropdownMenuSeparator />
              {Object.entries(AppTypeConfig).map(([value, label]) => (
                <DropdownMenuRadioItem key={value} value={value}>
                  {label}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Status Dropdown (Multiple Select) */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant='outline' className='justify-between w-full font-normal' />
            }
          >
            <span className='truncate'>{getStatusLabel()}</span>
            <IconFilter className='ml-2 size-4 shrink-0 opacity-50' />
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-56'>
            {Object.entries(AppStatusConfig).map(([value, label]) => (
              <DropdownMenuCheckboxItem
                key={value}
                checked={selectedStatuses.includes(value)}
                onCheckedChange={() => handleStatusToggle(value)}
              >
                {label}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

export function DatePickerWithRange({
  minDate,
  maxDate,
  onDateChange,
}: DatePickerFieldProps) {
  const [date, setDate] = useState<DateRange | undefined>({
    from: minDate,
    to: maxDate,
  });
  const [tempDate, setTempDate] = useState<DateRange | undefined>({
    from: minDate,
    to: maxDate,
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      const newDate = {
        from: minDate,
        to: maxDate,
      };
      setDate(newDate);
      setTempDate(newDate);
    }
  }, [minDate, maxDate, isOpen]);

  // Sync temp date when popover opens
  const handleOpenChange = (open: boolean) => {
    if (open) {
      setTempDate(date);
    }
    setIsOpen(open);
  };

  const handleApply = () => {
    if (tempDate?.from && tempDate?.to) {
      setDate(tempDate);
      onDateChange(tempDate);
      setIsOpen(false);
    }
  };

  const handleCancel = () => {
    setTempDate(date);
    setIsOpen(false);
  };

  return (
    <Field className='mx-auto'>
      <Popover open={isOpen} onOpenChange={handleOpenChange}>
        <PopoverTrigger
          render={
            <Button
              variant='outline'
              id='date-picker-range'
              className='justify-start px-2.5 font-normal'
            >
              <CalendarIcon />
              {date?.from ? (
                date.to ? (
                  <>
                    {format(date.from, 'LLL dd, y')} - {format(date.to, 'LLL dd, y')}
                  </>
                ) : (
                  format(date.from, 'LLL dd, y')
                )
              ) : (
                <span>Pick a date</span>
              )}
            </Button>
          }
        ></PopoverTrigger>
        <PopoverContent className='w-auto p-0' align='start'>
          <div className='flex flex-col'>
            <Calendar
              mode='range'
              defaultMonth={tempDate?.from}
              selected={tempDate}
              onSelect={setTempDate}
              numberOfMonths={2}
            />
            <div className='flex justify-between p-3 border-t'>
              <Button variant='ghost' size='sm' onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                size='sm'
                onClick={handleApply}
                disabled={!tempDate?.from || !tempDate?.to}
              >
                Apply
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </Field>
  );
}

// ============================================================================
// Date Picker Field
// ============================================================================

interface DatePickerFieldProps {
  date?: Date;
  onDateChange: (date: Date | DateRange | undefined) => void;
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

export function ApplicationClearFilters({ className }: ClearProps) {
  const { isPending, hasActiveFilters, actions } = useApplicationFilter();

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

export function ApplicationRefreshButton({ className }: RefreshProps) {
  const { isPending } = useApplicationFilter();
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

export function ApplicationFiltersContainer({
  children,
  className,
}: FiltersContainerProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>{children}</div>
  );
}

// ============================================================================
// Default Composition
// ============================================================================

export function ApplicationFiltersDefault() {
  return (
    <ApplicationFiltersContainer>
      <ApplicationSearch placeholder='Search by...' className='mr-auto' />
      {/* <ApplicationFilterPopover /> */}
      <ApplicationFilters />

      {/* <ApplicationRefreshButton /> */}
    </ApplicationFiltersContainer>
  );
}
