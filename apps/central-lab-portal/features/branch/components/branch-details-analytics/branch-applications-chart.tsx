'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import type { BranchStats } from '../../type';

interface BranchApplicationsChartProps {
  data: BranchStats;
}

export function BranchApplicationsChart({ data }: BranchApplicationsChartProps) {
  const total = data.totalApplications;
  const completed = data.completedApplications;
  const pending = data.pendingApplications;

  const completedPercentage = total > 0 ? (completed / total) * 100 : 0;
  const pendingPercentage = total > 0 ? (pending / total) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Application Status Distribution</CardTitle>
        <CardDescription>Breakdown of application states</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          <div>
            <div className='flex items-center justify-between mb-2'>
              <span className='text-sm font-medium'>Completed</span>
              <span className='text-sm text-muted-foreground'>
                {completed?.toLocaleString()} ({completedPercentage?.toFixed(1)}%)
              </span>
            </div>
            <div className='h-2 bg-muted rounded-full overflow-hidden'>
              <div
                className='h-full bg-green-500'
                style={{ width: `${completedPercentage}%` }}
              />
            </div>
          </div>

          <div>
            <div className='flex items-center justify-between mb-2'>
              <span className='text-sm font-medium'>Pending</span>
              <span className='text-sm text-muted-foreground'>
                {pending?.toLocaleString()} ({pendingPercentage?.toFixed(1)}%)
              </span>
            </div>
            <div className='h-2 bg-muted rounded-full overflow-hidden'>
              <div
                className='h-full bg-amber-500'
                style={{ width: `${pendingPercentage}%` }}
              />
            </div>
          </div>

          <div className='pt-4 border-t'>
            <div className='flex items-center justify-between'>
              <span className='text-sm font-semibold'>Total Applications</span>
              <span className='text-sm font-semibold'>{total?.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function BranchApplicationsChartSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className='h-6 w-48' />
        <Skeleton className='h-4 w-32' />
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          <Skeleton className='h-16 w-full' />
          <Skeleton className='h-16 w-full' />
        </div>
      </CardContent>
    </Card>
  );
}
