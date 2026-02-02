'use client';

import {
  IconCheck,
  IconClock,
  IconFileText,
  IconTrendingUp,
} from '@tabler/icons-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import type { BranchStats } from '../../type';

interface BranchMetricsCardsProps {
  data: BranchStats;
}

export function BranchMetricsCards({ data }: BranchMetricsCardsProps) {
  const completionRate =
    data.totalApplications > 0
      ? Math.round((data.completedApplications / data.totalApplications) * 100)
      : 0;

  const monthGrowth =
    data.lastMonthApplications > 0
      ? Math.round(
          ((data.thisMonthApplications - data.lastMonthApplications) /
            data.lastMonthApplications) *
            100
        )
      : 0;

  const metrics = [
    {
      title: 'Total Applications',
      value: data.totalApplications.toLocaleString(),
      icon: IconFileText,
      description: 'All time applications',
      trend: null,
    },
    {
      title: 'Completed',
      value: data.completedApplications.toLocaleString(),
      icon: IconCheck,
      description: `${completionRate}% completion rate`,
      trend: null,
    },
    {
      title: 'Pending',
      value: data.pendingApplications.toLocaleString(),
      icon: IconClock,
      description: 'Awaiting processing',
      trend: null,
    },
    {
      title: 'This Month',
      value: data.thisMonthApplications.toLocaleString(),
      icon: IconTrendingUp,
      description: `${monthGrowth > 0 ? '+' : ''}${monthGrowth}% vs last month`,
      trend: monthGrowth,
    },
  ];

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
      {metrics.map((metric) => (
        <Card key={metric.title}>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>{metric.title}</CardTitle>
            <metric.icon className='size-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{metric.value}</div>
            <p className='text-xs text-muted-foreground mt-1'>
              {metric.description}
              {metric.trend !== null && (
                <span
                  className={`ml-1 ${
                    metric.trend >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {metric.trend >= 0 ? '↑' : '↓'}
                </span>
              )}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function BranchMetricsCardsSkeleton() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
      {[...Array(4)].map((_, i) => (
        <Card key={i}>
          <CardHeader className='space-y-0 pb-2'>
            <Skeleton className='h-4 w-24' />
          </CardHeader>
          <CardContent>
            <Skeleton className='h-8 w-16 mb-2' />
            <Skeleton className='h-3 w-32' />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
