import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { CustomerStatsSkeleton } from './_components/customer-stats';

export default function CustomersLoading() {
  return (
    <div className='flex flex-col h-full gap-6 p-6'>
      {/* Header Skeleton */}
      <div className='flex items-center justify-between'>
        <div className='space-y-2'>
          <Skeleton className='h-9 w-64' />
          <Skeleton className='h-4 w-96' />
        </div>
        <div className='flex gap-2'>
          <Skeleton className='h-10 w-28' />
          <Skeleton className='h-10 w-32' />
        </div>
      </div>

      {/* Stats Skeleton */}
      <CustomerStatsSkeleton />

      {/* Table Card Skeleton */}
      <Card className='flex-1 flex flex-col min-h-0'>
        <CardHeader>
          <div className='flex items-center justify-between'>
            <Skeleton className='h-6 w-32' />
            <Skeleton className='h-4 w-24' />
          </div>
        </CardHeader>
        <CardContent className='flex flex-col gap-4 flex-1'>
          {/* Filters Skeleton */}
          <div className='flex items-center gap-2'>
            <Skeleton className='h-9 w-64' />
            <div className='flex gap-2 ml-auto'>
              <Skeleton className='h-9 w-32' />
              <Skeleton className='h-9 w-32' />
              <Skeleton className='h-9 w-32' />
            </div>
          </div>

          {/* Table Skeleton */}
          <div className='space-y-3'>
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className='h-16 w-full' />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
