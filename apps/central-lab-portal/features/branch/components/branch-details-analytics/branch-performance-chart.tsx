'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import type { BranchStats } from '../../type';

interface BranchPerformanceChartProps {
  data: BranchStats;
}

export function BranchPerformanceChart({ data }: BranchPerformanceChartProps) {
  const thisMonth = data.thisMonthApplications;
  const lastMonth = data.lastMonthApplications;

  const maxValue = Math.max(thisMonth, lastMonth);
  const thisMonthHeight = maxValue > 0 ? (thisMonth / maxValue) * 100 : 0;
  const lastMonthHeight = maxValue > 0 ? (lastMonth / maxValue) * 100 : 0;

  const growthRate =
    lastMonth > 0
      ? (((thisMonth - lastMonth) / lastMonth) * 100).toFixed(1)
      : '0.0';
  const isPositiveGrowth = parseFloat(growthRate) >= 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Performance</CardTitle>
        <CardDescription>Applications trend comparison</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='space-y-6'>
          <div className='flex items-end justify-around h-48 gap-8'>
            <div className='flex flex-col items-center gap-2 flex-1'>
              <div className='w-full flex items-end justify-center' style={{ height: '180px' }}>
                <div
                  className='w-full bg-blue-500 rounded-t-lg flex items-center justify-center transition-all'
                  style={{ height: `${lastMonthHeight}%`, minHeight: '24px' }}
                >
                  <span className='text-white text-sm font-medium'>
                    {lastMonth.toLocaleString()}
                  </span>
                </div>
              </div>
              <span className='text-sm font-medium text-muted-foreground'>Last Month</span>
            </div>

            <div className='flex flex-col items-center gap-2 flex-1'>
              <div className='w-full flex items-end justify-center' style={{ height: '180px' }}>
                <div
                  className='w-full bg-primary rounded-t-lg flex items-center justify-center transition-all'
                  style={{ height: `${thisMonthHeight}%`, minHeight: '24px' }}
                >
                  <span className='text-white text-sm font-medium'>
                    {thisMonth.toLocaleString()}
                  </span>
                </div>
              </div>
              <span className='text-sm font-medium text-muted-foreground'>This Month</span>
            </div>
          </div>

          <div className='pt-4 border-t'>
            <div className='flex items-center justify-between'>
              <span className='text-sm font-medium'>Growth Rate</span>
              <span
                className={`text-sm font-semibold ${
                  isPositiveGrowth ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {isPositiveGrowth ? '+' : ''}
                {growthRate}%
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function BranchPerformanceChartSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className='h-6 w-40' />
        <Skeleton className='h-4 w-32' />
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          <Skeleton className='h-48 w-full' />
          <Skeleton className='h-8 w-full' />
        </div>
      </CardContent>
    </Card>
  );
}
