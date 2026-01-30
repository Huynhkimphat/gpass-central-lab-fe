import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { TransactionStatsSkeleton } from './_components/transaction-stats';
import { TransactionTableSkeleton } from './_components/transaction-table-server';

export default function TransactionsLoading() {
  return (
    <div className='flex flex-col h-full gap-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div className='space-y-2'>
          <Skeleton className='h-9 w-48' />
          <Skeleton className='h-4 w-72' />
        </div>
        <div className='flex gap-2'>
          <Skeleton className='h-9 w-24' />
          <Skeleton className='h-9 w-24' />
        </div>
      </div>

      {/* Stats */}
      <TransactionStatsSkeleton />

      {/* Main Content */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-4 flex-1 min-h-0'>
          {/* Filters */}
          <div className='flex items-center gap-2'>
            <Skeleton className='h-9 w-72' />
            <Skeleton className='h-9 w-32' />
          </div>

          {/* Table */}
          <div className='flex-1 min-h-0'>
            <TransactionTableSkeleton />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
