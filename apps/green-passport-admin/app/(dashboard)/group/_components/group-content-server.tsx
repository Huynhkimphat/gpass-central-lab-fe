import { Card, CardContent } from '@/components/ui/card';
import { GroupFilters } from './group-filters';
import { GroupTable } from './group-table';

export async function GroupContentServer() {
  return (
    <Card size='sm' className='flex-1 flex flex-col min-h-0'>
      <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
        <GroupFilters />
        <GroupTable />
      </CardContent>
    </Card>
  );
}

export function GroupContentSkeleton() {
  return (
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
        </div>
      </CardContent>
    </Card>
  );
}
