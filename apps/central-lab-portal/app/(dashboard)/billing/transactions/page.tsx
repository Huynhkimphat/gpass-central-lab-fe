import { Suspense } from 'react';

import { HeaderActions } from '@/components/layout/header-actions';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { ExportButtonServer } from './_components/export-button-server';
import {
  TransactionClearFilters,
  TransactionFiltersDefault,
  TransactionRefreshButton,
} from './_components/transaction-filters';
import {
  TransactionStats,
  TransactionStatsSkeleton,
} from './_components/transaction-stats';
import {
  TransactionTableServer,
  TransactionTableSkeleton,
} from './_components/transaction-table-server';
import type { TransactionPageProps } from './_lib/type';
import { parseSearchParams, toApiParams } from './_lib/utils';

export const metadata = {
  title: 'Transactions | Central Lab Portal',
  description: 'View and manage payment transactions',
};

export default async function TransactionsPage({ searchParams }: TransactionPageProps) {
  const params = await searchParams;
  const query = parseSearchParams(params);
  const apiParams = toApiParams(query);

  return (
    <div className='flex flex-col h-full gap-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>Transactions</h1>
          <p className='text-sm text-muted-foreground mt-1'>
            View and manage payment transactions and invoices
          </p>
        </div>
        <HeaderActions>
          <div className='flex gap-2'>
            <TransactionRefreshButton />
            <Suspense fallback={<Skeleton className='h-9 w-24' />}>
              <ExportButtonServer query={apiParams} />
            </Suspense>
          </div>
        </HeaderActions>
      </div>

      {/* Stats */}
      <Suspense fallback={<TransactionStatsSkeleton />}>
        <TransactionStats />
      </Suspense>

      {/* Main Content */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
          {/* Filters */}
          <div className='flex flexflex-wrap items-center gap-2'>
            <TransactionFiltersDefault />
            <TransactionClearFilters />
          </div>

          {/* Table */}
          <Suspense fallback={<TransactionTableSkeleton />}>
            <TransactionTableServer query={apiParams} />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
