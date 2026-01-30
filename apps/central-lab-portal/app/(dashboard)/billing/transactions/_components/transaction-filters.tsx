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

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { useNavigation } from '@/hooks/use-navigation';
import { cn } from '@/lib/utils';

import { useTransactionFilter } from '../_hooks/use-transaction-filter';
import { TransactionStatusConfig } from '../_lib/config';
import { TransactionStatus } from '../_lib/type';

// ============================================================================
// Search Input Component
// ============================================================================

interface SearchProps {
  placeholder?: string;
  className?: string;
}

export function TransactionSearch({
  placeholder = 'Search by email, order ref...',
  className,
}: SearchProps) {
  const { isPending, filters, actions } = useTransactionFilter();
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
// Status Filter Component
// ============================================================================

export function TransactionStatusFilter() {
  const { filters, actions } = useTransactionFilter();
  const [localStatus, setLocalStatus] = useState(filters.status ?? 'all');

  useEffect(() => {
    setLocalStatus(filters.status ?? 'all');
  }, [filters.status]);

  const handleStatusChange = (value: string) => {
    const normalizedValue = value === 'all' ? null : value;
    setLocalStatus(value);
    actions.updateSearchParams({ status: normalizedValue });
  };

  const getStatusLabel = () => {
    if (!localStatus || localStatus === 'all') return 'All Status';
    const config = TransactionStatusConfig[localStatus as TransactionStatus];
    return config?.label || localStatus;
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant='outline' className='justify-between w-full font-normal' />
        }
      >
        <span className='truncate'>{getStatusLabel()}</span>
        <IconFilter className='ml-2 size-4 shrink-0 opacity-50' />
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-44'>
        <DropdownMenuRadioGroup value={localStatus} onValueChange={handleStatusChange}>
          <DropdownMenuRadioItem value='all'>All Status</DropdownMenuRadioItem>
          <DropdownMenuSeparator />
          <DropdownMenuRadioItem value={TransactionStatus.PAID}>
            {TransactionStatusConfig[TransactionStatus.PAID].label}
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value={TransactionStatus.FAILED}>
            {TransactionStatusConfig[TransactionStatus.FAILED].label}
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value={TransactionStatus.PENDING}>
            {TransactionStatusConfig[TransactionStatus.PENDING].label}
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value={TransactionStatus.REFUNDED}>
            {TransactionStatusConfig[TransactionStatus.REFUNDED].label}
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ============================================================================
// Clear Button
// ============================================================================

interface ClearProps {
  className?: string;
}

export function TransactionClearFilters({ className }: ClearProps) {
  const { isPending, hasActiveFilters, actions } = useTransactionFilter();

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

export function TransactionRefreshButton({ className }: RefreshProps) {
  const { isPending } = useTransactionFilter();
  const { refresh } = useNavigation();

  const handleRefresh = async () => {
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

export function TransactionFiltersContainer({
  children,
  className,
}: FiltersContainerProps) {
  return (
    <div
      className={cn('flex md:flex-row flex-wrap w-full items-center gap-2', className)}
    >
      {children}
    </div>
  );
}

// ============================================================================
// Default Composition
// ============================================================================

export function TransactionFiltersDefault() {
  return (
    <TransactionFiltersContainer>
      <TransactionSearch placeholder='Search by email, order ref...' />
      <div className='md:ml-auto md:w-auto w-full'>
        <TransactionStatusFilter />
      </div>
    </TransactionFiltersContainer>
  );
}
