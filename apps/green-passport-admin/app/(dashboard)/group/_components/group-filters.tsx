'use client';

import { useEffect, useState } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { useDebouncedCallback } from 'use-debounce';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { GROUP_PRIVACY_OPTIONS, GROUP_STATUS_OPTIONS } from '../_lib/config';
import { useGroupFilter } from '../_hooks/use-group-filter';

export function GroupSearch({ className }: { className?: string }) {
  const { filters, actions, isPending } = useGroupFilter();
  const [searchValue, setSearchValue] = useState(filters.keyword ?? '');

  const debouncedSearch = useDebouncedCallback((value: string) => {
    actions.updateSearchParams({ keyword: value || null });
  }, 300);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    debouncedSearch(value);
  };

  const handleClear = () => {
    setSearchValue('');
    actions.updateSearchParams({ keyword: null });
  };

  useEffect(() => {
    setSearchValue(filters.keyword ?? '');
  }, [filters.keyword]);

  return (
    <div className={cn('relative w-full md:w-64', className)}>
      {isPending ? (
        <Loader2 className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground animate-spin' />
      ) : (
        <Search className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
      )}
      <Input
        placeholder='Search by...'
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

export function GroupFilters() {
  const { filters, actions } = useGroupFilter();

  return (
    <div className='flex flex-wrap items-center gap-2'>
      <GroupSearch className='mr-auto' />

      <Select
        value={filters.status || 'all'}
        onValueChange={(val) => actions.updateSearchParams({ status: val })}
      >
        <SelectTrigger className='w-auto min-w-[130px] h-9 rounded-lg'>
          <SelectValue placeholder='All Status' />
        </SelectTrigger>
        <SelectContent className='rounded-lg'>
          <SelectItem value='all'>All Status</SelectItem>
          {GROUP_STATUS_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select
        value={filters.privacy || 'all'}
        onValueChange={(val) => actions.updateSearchParams({ privacy: val })}
      >
        <SelectTrigger className='w-auto min-w-[130px] h-9 rounded-lg'>
          <SelectValue placeholder='All Privacy' />
        </SelectTrigger>
        <SelectContent className='rounded-lg'>
          <SelectItem value='all'>All Privacy</SelectItem>
          {GROUP_PRIVACY_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <ClearGroupFilters />
    </div>
  );
}

function ClearGroupFilters() {
  const { hasActiveFilters, actions, isPending } = useGroupFilter();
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
