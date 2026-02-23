'use client';

import { useEffect, useState } from 'react';

import { Loader2, Search, X } from 'lucide-react';
import { useDebouncedCallback } from 'use-debounce';

import { Button } from '@/components/ui/button';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

import { usePostFilter } from '../_hooks/use-post-filter';
import { POST_STATUS_OPTIONS } from '../_lib/config';

export function PostSearch({
  className,
  filterKey,
  placeholder,
}: {
  className?: string;
  filterKey: 'postId' | 'createdBy';
  placeholder: string;
}) {
  const { filters, actions, isPending } = usePostFilter();
  const [searchValue, setSearchValue] = useState(filters[filterKey] ?? '');

  const debouncedSearch = useDebouncedCallback((value: string) => {
    actions.updateSearchParams({ [filterKey]: value || null });
  }, 300);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    debouncedSearch(value);
  };

  const handleClear = () => {
    setSearchValue('');
    actions.updateSearchParams({ [filterKey]: null });
  };

  useEffect(() => {
    setSearchValue(filters[filterKey] ?? '');
  }, [filters[filterKey], filterKey]);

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

export function PostFilters() {
  const { filters, actions } = usePostFilter();

  return (
    <div className='flex flex-wrap items-center gap-3'>
      <PostSearch filterKey='postId' placeholder='Search by Post ID...' />
      <PostSearch filterKey='createdBy' placeholder='Search by Author...' />

      <Select
        value={filters.status || 'all'}
        onValueChange={(val) => actions.updateSearchParams({ status: val })}
      >
        <SelectTrigger className='w-auto min-w-[130px] h-9 rounded-lg'>
          <SelectValue placeholder='All Posts' />
        </SelectTrigger>
        <SelectContent className='rounded-lg'>
          <SelectItem value='all'>All Posts</SelectItem>
          {POST_STATUS_OPTIONS.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <DateRangePicker
        date={{
          from: filters.createFrom ? new Date(filters.createFrom) : undefined,
          to: filters.createTo ? new Date(filters.createTo) : undefined,
        }}
        onDateChange={(range) => {
          actions.updateSearchParams({
            createFrom: range?.from?.toISOString(),
            createTo: range?.to?.toISOString(),
          });
        }}
        className='h-9'
      />

      <ClearPostFilters />
    </div>
  );
}

function ClearPostFilters() {
  const { hasActiveFilters, actions, isPending } = usePostFilter();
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
