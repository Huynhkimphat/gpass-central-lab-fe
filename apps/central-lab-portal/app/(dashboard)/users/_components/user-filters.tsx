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

import { revalidateUserList } from '@/app/actions/users';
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

import { useUserFilter } from '../_hooks/use-user-filter';
import { UserRole, UserStatus } from '../_lib/type';
import { getUserRoleLabel, getUserStatusLabel } from '../_lib/utils';

// ============================================================================
// Search Input Component
// ============================================================================

interface SearchProps {
  placeholder?: string;
  className?: string;
}

export function UserSearch({
  placeholder = 'Search by name, email...',
  className,
}: SearchProps) {
  const { isPending, filters, actions } = useUserFilter();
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
  role?: string;
  status?: string | string[];
  department?: string;
}

export function UserFilters() {
  const { filters, actions } = useUserFilter();

  const [localFilters, setLocalFilters] = useState<LocalFilters>({});

  useEffect(() => {
    setLocalFilters({
      role: filters.role,
      status: filters.status ? filters.status.split(',') : [],
      department: filters.department,
    });
  }, [filters.role, filters.status, filters.department]);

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
      role: updatedFilters.role || null,
      status: Array.isArray(updatedFilters.status)
        ? updatedFilters.status.join(',') || null
        : updatedFilters.status || null,
      department: updatedFilters.department || null,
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

  const getRoleLabel = () => {
    if (!localFilters.role) return 'All Roles';
    return getUserRoleLabel(localFilters.role);
  };

  const getStatusLabel = () => {
    if (selectedStatuses.length === 0) return 'All Status';
    if (selectedStatuses.length === 1) return getUserStatusLabel(selectedStatuses[0]);
    return `${selectedStatuses.length} selected`;
  };

  return (
    <div className='flex flex-col w-full md:w-auto'>
      <div className='grid md:grid-cols-2 gap-2 md:min-w-[300px]'>
        {/* Role Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant='outline' className='justify-between w-full font-normal' />
            }
          >
            <span className='truncate'>{getRoleLabel()}</span>
            <IconFilter className='ml-2 size-4 shrink-0 opacity-50' />
          </DropdownMenuTrigger>
          <DropdownMenuContent className='w-56'>
            <DropdownMenuRadioGroup
              value={localFilters.role || 'all'}
              onValueChange={(value) => handleLocalFilterChange('role', value)}
            >
              <DropdownMenuRadioItem value='all'>All Roles</DropdownMenuRadioItem>
              <DropdownMenuSeparator />
              <DropdownMenuRadioItem value={UserRole.ADMIN}>
                {getUserRoleLabel(UserRole.ADMIN)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={UserRole.SCIENTIST}>
                {getUserRoleLabel(UserRole.SCIENTIST)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={UserRole.CLT_ADMIN}>
                {getUserRoleLabel(UserRole.CLT_ADMIN)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={UserRole.FARMER}>
                {getUserRoleLabel(UserRole.FARMER)}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={UserRole.VIEWER}>
                {getUserRoleLabel(UserRole.VIEWER)}
              </DropdownMenuRadioItem>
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
            <DropdownMenuCheckboxItem
              checked={selectedStatuses.includes(UserStatus.ACTIVE)}
              onCheckedChange={() => handleStatusToggle(UserStatus.ACTIVE)}
            >
              {getUserStatusLabel(UserStatus.ACTIVE)}
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={selectedStatuses.includes(UserStatus.INACTIVE)}
              onCheckedChange={() => handleStatusToggle(UserStatus.INACTIVE)}
            >
              {getUserStatusLabel(UserStatus.INACTIVE)}
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={selectedStatuses.includes(UserStatus.PENDING)}
              onCheckedChange={() => handleStatusToggle(UserStatus.PENDING)}
            >
              {getUserStatusLabel(UserStatus.PENDING)}
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              checked={selectedStatuses.includes(UserStatus.SUSPENDED)}
              onCheckedChange={() => handleStatusToggle(UserStatus.SUSPENDED)}
            >
              {getUserStatusLabel(UserStatus.SUSPENDED)}
            </DropdownMenuCheckboxItem>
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

export function UserClearFilters({ className }: ClearProps) {
  const { isPending, hasActiveFilters, actions } = useUserFilter();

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

export function UserRefreshButton({ className }: RefreshProps) {
  const { isPending } = useUserFilter();
  const { refresh } = useNavigation();

  const handleRefresh = async () => {
    await revalidateUserList();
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

export function UserFiltersContainer({ children, className }: FiltersContainerProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>{children}</div>
  );
}

// ============================================================================
// Default Composition
// ============================================================================

export function UserFiltersDefault() {
  return (
    <UserFiltersContainer>
      <UserSearch placeholder='Search by name, email...' className='mr-auto' />
      <UserFilters />
    </UserFiltersContainer>
  );
}
