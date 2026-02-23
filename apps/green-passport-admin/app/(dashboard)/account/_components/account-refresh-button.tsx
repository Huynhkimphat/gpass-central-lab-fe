'use client';

import { IconLoader2 } from '@tabler/icons-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAccountFilter } from '../_hooks/use-account-filter';
import { useNavigation } from '@/hooks/use-navigation';

export function AccountRefreshButton({ className }: { className?: string }) {
  const { isPending } = useAccountFilter();
  const { refresh } = useNavigation();
  return (
    <Button
      variant='outline'
      onClick={refresh}
      disabled={isPending}
      className={className}
    >
      <IconLoader2 className={cn('size-5', isPending && 'animate-spin')} />
      Refresh
    </Button>
  );
}
