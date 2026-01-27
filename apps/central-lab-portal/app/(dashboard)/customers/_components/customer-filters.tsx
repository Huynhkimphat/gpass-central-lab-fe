'use client';

import { useEffect, useState } from 'react';

import {
  IconFilter,
  IconLoader2,
  IconRefresh,
  IconSearch,
  IconX,
} from '@tabler/icons-react';
import { useDebouncedCallback } from 'use-debounce';

import { revalidateCustomerList } from '@/app/actions/customers';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { useNavigation } from '@/hooks/use-navigation';
import { cn } from '@/lib/utils';

import { useCustomerFilter } from '../_hooks/use-customer-filter';
import { CustomerStatus, CustomerType, Province } from '../_lib/type';
import {
  getCustomerStatusLabel,
  getCustomerTypeLabel,
  getProvinceLabel,
} from '../_lib/utils';

// ============================================================================
// Search Input Component
// ============================================================================

interface SearchProps {
  placeholder?: string;
  className?: string;
}

export function CustomerSearch({
  placeholder = 'Search by name, phone, ID...',
  className,
}: SearchProps) {
  const { isPending, filters, actions } = useCustomerFilter();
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
    <div className={cn('relative w-full md:w-72', className)}>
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
          </kbd>
        </Button>
      )}
    </div>
  );
}

// ============================================================================
// Filters Component
// ============================================================================

interface LocalFilters {
  status?: string | string[];
  type?: string;
  province?: string;
}

export function CustomerFilters() {
  const { filters, actions } = useCustomerFilter();

  const [localFilters, setLocalFilters] = useState<LocalFilters>({});

  useEffect(() => {
    setLocalFilters({
      status: filters.status ? filters.status.split(',') : [],
      type: filters.type,
      province: filters.province,
    });
  }, [filters.status, filters.type, filters.province]);

  const handleLocalFilterChange = (
    key: keyof LocalFilters,
    value: string | string[] | null | undefined
  ) => {
    const normalizedValue = value === 'all' || value === null ? undefined : value;

    const updatedFilters = {
      ...localFilters,
      [key]: normalizedValue,
    };
    setLocalFilters(updatedFilters);

    actions.updateSearchParams({
      status: Array.isArray(updatedFilters.status)
        ? updatedFilters.status.join(',') || null
        : updatedFilters.status || null,
      type: updatedFilters.type || null,
      province: updatedFilters.province || null,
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

  const getStatusLabel = () => {
    if (selectedStatuses.length === 0) return 'All Status';
    if (selectedStatuses.length === 1) return getCustomerStatusLabel(selectedStatuses[0]);
    return `${selectedStatuses.length} selected`;
  };

  const getTypeLabel = () => {
    if (!localFilters.type) return 'All Types';
    return getCustomerTypeLabel(localFilters.type);
  };

  const getProvinceFilterLabel = () => {
    if (!localFilters.province) return 'All Provinces';
    return getProvinceLabel(localFilters.province);
  };

  return (
    <div className='flex flex-col w-full md:w-auto'>
      <div className='grid md:grid-cols-3 gap-2 md:min-w-[450px]'>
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
            <DropdownMenuCheckboxItem
              checked={selectedStatuses.includes(CustomerStatus.ACTIVE)}
              onCheckedChange={() => handleStatusToggle(CustomerStatus.ACTIVE)}
            >
              {getCustomerStatusLabel(CustomerStatus.ACTIVE)}
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={selectedStatuses.includes(CustomerStatus.INACTIVE)}
              onCheckedChange={() => handleStatusToggle(CustomerStatus.INACTIVE)}
            >
              {getCustomerStatusLabel(CustomerStatus.INACTIVE)}
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={selectedStatuses.includes(CustomerStatus.PENDING)}
              onCheckedChange={() => handleStatusToggle(CustomerStatus.PENDING)}
            >
              {getCustomerStatusLabel(CustomerStatus.PENDING)}
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={selectedStatuses.includes(CustomerStatus.SUSPENDED)}
              onCheckedChange={() => handleStatusToggle(CustomerStatus.SUSPENDED)}
            >
              {getCustomerStatusLabel(CustomerStatus.SUSPENDED)}
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Type Dropdown (Single Select) */}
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
              <DropdownMenuRadioItem value='all'>All Types</DropdownMenuRadioItem>
              <DropdownMenuSeparator />
              <DropdownMenuRadioItem value={CustomerType.INDIVIDUAL}>
                {getCustomerTypeLabel(CustomerType.INDIVIDUAL)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={CustomerType.COOPERATIVE}>
                {getCustomerTypeLabel(CustomerType.COOPERATIVE)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={CustomerType.ENTERPRISE}>
                {getCustomerTypeLabel(CustomerType.ENTERPRISE)}
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Province Dropdown (Single Select) */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant='outline' className='justify-between w-full font-normal' />
            }
          >
            <span className='truncate'>{getProvinceFilterLabel()}</span>
            <IconFilter className='ml-2 size-4 shrink-0 opacity-50' />
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-56'>
            <DropdownMenuRadioGroup
              value={localFilters.province || 'all'}
              onValueChange={(value) => handleLocalFilterChange('province', value)}
            >
              <DropdownMenuRadioItem value='all'>All Provinces</DropdownMenuRadioItem>
              <DropdownMenuSeparator />
              <DropdownMenuRadioItem value={Province.BANGKOK}>
                {getProvinceLabel(Province.BANGKOK)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={Province.CHIANG_MAI}>
                {getProvinceLabel(Province.CHIANG_MAI)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={Province.CHONBURI}>
                {getProvinceLabel(Province.CHONBURI)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={Province.RAYONG}>
                {getProvinceLabel(Province.RAYONG)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={Province.TRAT}>
                {getProvinceLabel(Province.TRAT)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={Province.CHANTHABURI}>
                {getProvinceLabel(Province.CHANTHABURI)}
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

// ============================================================================
// Clear Button
// ============================================================================

interface ClearProps {
  className?: string;
}

export function CustomerClearFilters({ className }: ClearProps) {
  const { isPending, hasActiveFilters, actions } = useCustomerFilter();

  if (!hasActiveFilters) return null;

  return (
    <Button
      variant='ghost'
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

export function CustomerRefreshButton({ className }: RefreshProps) {
  const { isPending } = useCustomerFilter();
  const { refresh } = useNavigation();

  const handleRefresh = async () => {
    await revalidateCustomerList();
    refresh();
  };

  return (
    <Button
      variant='outline'
      onClick={handleRefresh}
      disabled={isPending}
      className={className}
    >
      <IconRefresh className={cn('size-5', isPending && 'animate-spin')} />
      Refresh
    </Button>
  );
}

// ============================================================================
// Filters Container
// ============================================================================

interface FiltersContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function CustomerFiltersContainer({ children, className }: FiltersContainerProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>{children}</div>
  );
}

// ============================================================================
// Default Composition
// ============================================================================

export function CustomerFiltersDefault() {
  return (
    <CustomerFiltersContainer>
      <CustomerSearch placeholder='Search by name, phone, ID...' className='mr-auto' />
      <CustomerFilters />
    </CustomerFiltersContainer>
  );
}
