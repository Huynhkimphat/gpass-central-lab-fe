import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

/**
 * Skeleton for TotalApplication card
 * Matches the structure: Card > CardHeader (title + description) > CardContent (value)
 */
export function TotalApplicationSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Total Applications</CardTitle>
        <CardDescription>Total number of applications submitted.</CardDescription>
      </CardHeader>
      <CardContent>
        <Skeleton className='h-8 w-24' />
      </CardContent>
    </Card>
  );
}

/**
 * Skeleton for StatusChart (area chart)
 * Matches the structure: Card > CardHeader > CardContent (chart area)
 */
export function StatusChartSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Application Status</CardTitle>
        <CardDescription>Monthly trend of applications.</CardDescription>
      </CardHeader>
      <CardContent>
        <Skeleton className='h-[100px] w-full' />
      </CardContent>
    </Card>
  );
}

/**
 * Skeleton for TotalBranchChart (horizontal bar chart)
 * Matches the structure: Card > CardHeader > CardContent (chart with 5 bars)
 */
export function BranchChartSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Branches</CardTitle>
        <CardDescription>Applications per branch</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className='flex items-center gap-3'>
              <Skeleton className='h-4 w-20' />
              <Skeleton className='h-6 flex-1' style={{ maxWidth: `${90 - i * 15}%` }} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

/**
 * Skeleton for PortalTable
 * Shows header row + multiple data rows
 */
export function TableSkeleton() {
  return (
    <div className='space-y-4'>
      {/* Table header */}
      <Skeleton className='h-10 w-full' />
      {/* Table rows */}
      <div className='space-y-2'>
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className='h-12 w-full' />
        ))}
      </div>
      {/* Pagination */}
      <div className='flex justify-between'>
        <Skeleton className='h-8 w-32' />
        <Skeleton className='h-8 w-48' />
      </div>
    </div>
  );
}
