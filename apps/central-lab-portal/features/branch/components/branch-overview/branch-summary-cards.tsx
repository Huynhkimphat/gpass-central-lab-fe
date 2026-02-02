'use client';

import { IconBuilding, IconCheck, IconClock, IconFileStack } from '@tabler/icons-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import type { BranchOverviewData } from '../../type';

interface BranchSummaryCardsProps {
  data: BranchOverviewData;
  enhanced?: {
    totalApplications: number;
    totalRevenue: number;
    avgProcessingTime: number;
  };
}

export function BranchSummaryCards({ data, enhanced }: BranchSummaryCardsProps) {
  const totalPending = data.branches.reduce((sum, b) => sum + b.pendingApplications, 0);
  const totalCompleted = data.branches.reduce((sum, b) => sum + b.completedApplications, 0);

  const cards = enhanced
    ? [
        {
          title: 'Total Branches',
          value: data.branches.length.toString(),
          icon: IconBuilding,
          color: 'text-blue-600',
        },
        {
          title: 'Total Applications',
          value: enhanced.totalApplications.toLocaleString(),
          icon: IconFileStack,
          color: 'text-purple-600',
        },
        {
          title: 'Total Revenue',
          value: `฿${(enhanced.totalRevenue / 1000).toFixed(0)}K`,
          icon: IconCheck,
          color: 'text-green-600',
        },
        {
          title: 'Avg Processing Time',
          value: `${enhanced.avgProcessingTime.toFixed(1)}h`,
          icon: IconClock,
          color: 'text-amber-600',
        },
      ]
    : [
        {
          title: 'Total Branches',
          value: data.branches.length.toString(),
          icon: IconBuilding,
          color: 'text-blue-600',
        },
        {
          title: 'Total Applications',
          value: data.totalAllBranches.toLocaleString(),
          icon: IconFileStack,
          color: 'text-purple-600',
        },
        {
          title: 'Pending',
          value: totalPending.toLocaleString(),
          icon: IconClock,
          color: 'text-amber-600',
        },
        {
          title: 'Completed',
          value: totalCompleted.toLocaleString(),
          icon: IconCheck,
          color: 'text-green-600',
        },
      ];

  return (
    <>
      {cards.map((card) => (
        <Card key={card.title} size='sm'>
          <CardHeader className='flex flex-row items-center justify-between pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              {card.title}
            </CardTitle>
            <card.icon className={`size-5 ${card.color}`} />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{card.value}</div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}

export function BranchSummaryCardsSkeleton() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
      {[...Array(4)].map((_, i) => (
        <Card key={i} size='sm'>
          <CardHeader className='flex flex-row items-center justify-between pb-2'>
            <Skeleton className='h-4 w-24' />
            <Skeleton className='size-5 rounded' />
          </CardHeader>
          <CardContent>
            <Skeleton className='h-8 w-16' />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
