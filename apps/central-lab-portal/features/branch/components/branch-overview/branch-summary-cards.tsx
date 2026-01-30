'use client';

import { IconBuilding, IconCheck, IconClock, IconFileStack } from '@tabler/icons-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import type { BranchOverviewData } from '../../type';

interface BranchSummaryCardsProps {
  data: BranchOverviewData;
}

export function BranchSummaryCards({ data }: BranchSummaryCardsProps) {
  const totalPending = data.branches.reduce((sum, b) => sum + b.pendingApplications, 0);
  const totalCompleted = data.branches.reduce((sum, b) => sum + b.completedApplications, 0);

  const cards = [
    {
      title: 'Total Branches',
      value: data.branches.length,
      icon: IconBuilding,
      color: 'text-blue-600',
    },
    {
      title: 'Total Applications',
      value: data.totalAllBranches,
      icon: IconFileStack,
      color: 'text-purple-600',
    },
    {
      title: 'Pending',
      value: totalPending,
      icon: IconClock,
      color: 'text-amber-600',
    },
    {
      title: 'Completed',
      value: totalCompleted,
      icon: IconCheck,
      color: 'text-green-600',
    },
  ];

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
      {cards.map((card) => (
        <Card key={card.title} size='sm'>
          <CardHeader className='flex flex-row items-center justify-between pb-2'>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              {card.title}
            </CardTitle>
            <card.icon className={`size-5 ${card.color}`} />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{card.value.toLocaleString()}</div>
          </CardContent>
        </Card>
      ))}
    </div>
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
