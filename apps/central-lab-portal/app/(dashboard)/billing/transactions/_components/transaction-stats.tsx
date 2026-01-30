import {
  IconAlertTriangle,
  IconCheck,
  IconClock,
  IconCurrencyBaht,
  IconReceipt,
  IconRefresh,
} from '@tabler/icons-react';

import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { getTransactionStats } from '../_lib/queries';
import { formatCurrency, calculatePercentage } from '../_lib/utils';

export async function TransactionStats() {
  const stats = await getTransactionStats();

  if (!stats) {
    return <TransactionStatsSkeleton />;
  }

  const statsCards = [
    {
      title: 'Total Transactions',
      value: stats.totalTransactions.toLocaleString(),
      icon: IconReceipt,
      description: 'All time transactions',
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(stats.totalRevenue),
      icon: IconCurrencyBaht,
      description: 'From paid transactions',
    },
    {
      title: 'Paid',
      value: stats.paidCount.toLocaleString(),
      icon: IconCheck,
      description: `${calculatePercentage(stats.paidCount, stats.totalTransactions)}% success rate`,
      variant: 'success' as const,
    },
    {
      title: 'Failed',
      value: stats.failedCount.toLocaleString(),
      icon: IconAlertTriangle,
      description: `${calculatePercentage(stats.failedCount, stats.totalTransactions)}% failure rate`,
      variant: 'destructive' as const,
    },
  ];

  return (
    <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
      {statsCards.map((stat) => {
        const Icon = stat.icon;
        const iconColorClass =
          stat.variant === 'success'
            ? 'text-green-600'
            : stat.variant === 'destructive'
              ? 'text-red-600'
              : 'text-primary';
        const bgColorClass =
          stat.variant === 'success'
            ? 'bg-green-100'
            : stat.variant === 'destructive'
              ? 'bg-red-100'
              : 'bg-primary/10';

        return (
          <Card key={stat.title}>
            <CardContent className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm font-medium text-muted-foreground'>{stat.title}</p>
                  <p className='text-2xl font-bold mt-2'>{stat.value}</p>
                  <p className='text-xs text-muted-foreground mt-1'>{stat.description}</p>
                </div>
                <div
                  className={`h-12 w-12 rounded-full ${bgColorClass} flex items-center justify-center`}
                >
                  <Icon className={`h-6 w-6 ${iconColorClass}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export function TransactionStatsSkeleton() {
  return (
    <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i}>
          <CardContent className='p-6'>
            <div className='flex items-center justify-between'>
              <div className='space-y-2 flex-1'>
                <Skeleton className='h-4 w-24' />
                <Skeleton className='h-8 w-20' />
                <Skeleton className='h-3 w-32' />
              </div>
              <Skeleton className='h-12 w-12 rounded-full' />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
