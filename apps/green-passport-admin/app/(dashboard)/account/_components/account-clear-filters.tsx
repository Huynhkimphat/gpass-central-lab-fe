'use client';

import { IconX } from '@tabler/icons-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAccountFilter } from '../_hooks/use-account-filter';

export function AccountClearFilters({ className }: { className?: string }) {
  const { isPending, hasActiveFilters, actions } = useAccountFilter();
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
