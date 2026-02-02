'use client';

import {
  IconCheck,
  IconClock,
  IconCurrencyDollar,
  IconFileText,
  IconTrendingUp,
  IconUsers,
} from '@tabler/icons-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import type { BranchStats, EnhancedBranchStats } from '../../type';

interface BranchMetricsCardsProps {
  data: BranchStats | EnhancedBranchStats;
  enhanced?: boolean;
}

export function BranchMetricsCards({ data, enhanced = false }: BranchMetricsCardsProps) {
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

  const isEnhanced = 'avgProcessingTime' in data;

  const metrics = isEnhanced
    ? [
        {
          title: 'Total Applications',
          value: data.totalApplications.toLocaleString(),
          icon: IconFileText,
          description: `${completionRate}% completion rate`,
          trend: null,
        },
        {
          title: 'Completed',
          value: data.completedApplications.toLocaleString(),
          icon: IconCheck,
          description: 'Successfully processed',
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
        {
          title: 'Avg Processing Time',
          value: `${data.avgProcessingTime.toFixed(1)}h`,
          icon: IconClock,
          description: 'Average turnaround',
          trend: null,
        },
        {
          title: 'Total Revenue',
          value: `฿${(data.totalRevenue / 1000).toFixed(0)}K`,
          icon: IconCurrencyDollar,
          description: 'Total collected',
          trend: null,
        },
        {
          title: 'Active Staff',
          value: data.activeStaff.toString(),
          icon: IconUsers,
          description: `${data.applicationsPerStaff} apps/staff`,
          trend: null,
        },
        {
          title: 'Completion Rate',
          value: `${data.completionRate.toFixed(1)}%`,
          icon: IconCheck,
          description: 'Success rate',
          trend: null,
        },
      ]
    : [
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
    <div
      className={`grid grid-cols-1 gap-4 ${
        isEnhanced ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2 lg:grid-cols-4'
      }`}
    >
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

export function BranchMetricsCardsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4'>
      {[...Array(count)].map((_, i) => (
        <Card key={i}>
          <CardHeader className='space-y-0 pb-2'>
            <Skeleton className='h-4 w-24' />
          </CardHeader>
          <CardContent>
            <Skeleton className='mb-2 h-8 w-16' />
            <Skeleton className='h-3 w-32' />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
