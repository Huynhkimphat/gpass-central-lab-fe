import { Card, CardContent } from '@/components/ui/card';

import { getAccountList } from '../_lib/queries';
import {
  AccountApiRequestParam,
} from '../_lib/type';
import { AccountFiltersDefault } from './account-filters';
import { AccountTable } from './account-table';

interface AccountContentServerProps {
  apiParams: Partial<AccountApiRequestParam>;
}

/**
 * Server Component that fetches account data and renders summary + table
 * Single fetch for all components that share the same data
 */
export async function AccountContentServer({
  apiParams,
}: AccountContentServerProps) {
  const data = await getAccountList(apiParams);

  return (
    <>
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
          <AccountFiltersDefault />

          <AccountTable
            data={data.data ?? []}
            total={data.pagination?.total ?? 0}
            page={data.pagination?.page ?? 1}
            pageSize={data.pagination?.pageSize ?? 20}
          />
        </CardContent>
      </Card>
    </>
  );
}

/**
 * Combined skeleton for summary + table
 */
export function AccountContentSkeleton() {
  return (
    <>
      {/* Summary Skeleton */}
      <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
        {[...Array(3)].map((_, i) => (
          <div key={i} className='rounded-xl border bg-card p-6'>
            <div className='space-y-3'>
              <div className='h-4 w-32 bg-muted animate-pulse rounded-xl' />
              <div className='h-3 w-48 bg-muted animate-pulse rounded-xl' />
              <div className='h-8 w-24 bg-muted animate-pulse rounded-xl' />
            </div>
          </div>
        ))}
      </div>

      {/* Card + Table Skeleton */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
          {/* Filters Skeleton */}
          <div className='flex items-center gap-2'>
            <div className='h-9 w-64 bg-muted animate-pulse rounded-xl' />
            <div className='h-9 w-32 bg-muted animate-pulse rounded-xl' />
            <div className='h-9 w-32 bg-muted animate-pulse rounded-xl' />
          </div>

          {/* Table Skeleton */}
          <div className='space-y-4 flex-1'>
            <div className='h-10 w-full bg-muted animate-pulse rounded-xl' />
            <div className='space-y-2'>
              {[...Array(5)].map((_, i) => (
                <div key={i} className='h-12 w-full bg-muted rounded-xl animate-pulse' />
              ))}
            </div>
            <div className='flex justify-between'>
              <div className='h-8 w-32 bg-muted animate-pulse rounded-xl' />
              <div className='h-8 w-48 bg-muted animate-pulse rounded-xl' />
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
