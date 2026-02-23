'use client';

import { useEffect, useState } from 'react';
import { IconSearch, IconLoader2 } from '@tabler/icons-react';
import { useDebouncedCallback } from 'use-debounce';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAccountFilter } from '../_hooks/use-account-filter';

interface SearchProps {
  placeholder?: string;
  className?: string;
}

export function AccountSearch({ placeholder = 'Search...', className }: SearchProps) {
  const { isPending, filters, actions } = useAccountFilter();
  const [searchValue, setSearchValue] = useState(filters.keyword ?? '');

  const debouncedSearch = useDebouncedCallback((value: string) => {
    actions.updateSearchParams({ keyword: value || null }, false);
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
      actions.updateSearchParams({ keyword: null }, false);
    }
  };

  const handleClear = () => {
    setSearchValue('');
    debouncedSearch.cancel();
    actions.updateSearchParams({ keyword: null }, false);
  };

  useEffect(() => {
    const urlQuery = filters.keyword ?? '';
    if (urlQuery !== searchValue && !debouncedSearch.isPending()) {
      setSearchValue(urlQuery);
    }
  }, [filters.keyword]);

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
