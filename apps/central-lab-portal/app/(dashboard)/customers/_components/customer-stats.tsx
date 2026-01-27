import { IconBuildingStore, IconMapPin, IconUser, IconUsers } from '@tabler/icons-react';

import { getCustomerStats } from '@/app/actions/customers';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export async function CustomerStats() {
  const stats = await getCustomerStats();

  if (!stats) {
    return <CustomerStatsSkeleton />;
  }

  const statsCards = [
    {
      title: 'Total Customers',
      value: stats.total.toLocaleString(),
      icon: IconUsers,
      description: 'Registered customers',
    },
    {
      title: 'Active',
      value: stats.active.toLocaleString(),
      icon: IconUser,
      description: `${((stats.active / stats.total) * 100).toFixed(0)}% of total`,
    },
    {
      title: 'Total Applications',
      value: stats.totalApplications.toLocaleString(),
      icon: IconBuildingStore,
      description: `${stats.avgApplicationsPerCustomer.toFixed(1)} avg per customer`,
    },
    {
      title: 'Provinces',
      value: Object.keys(stats.byProvince).length.toString(),
      icon: IconMapPin,
      description: 'Geographic coverage',
    },
  ];

  return (
    <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
      {statsCards.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title}>
            <CardContent className='p-6'>
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-lg font-medium text-muted-foreground'>
                    {stat.title}
                  </p>
                  <p className='text-2xl font-bold mt-2'>{stat.value}</p>
                  <p className='text-xs text-muted-foreground mt-1'>{stat.description}</p>
                </div>
                <div className='h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center'>
                  <Icon className='h-6 w-6 text-primary' />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export function CustomerStatsSkeleton() {
  return (
    <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i}>
          <CardContent className='p-6'>
            <div className='flex items-center justify-between'>
              <div className='space-y-2 flex-1'>
                <Skeleton className='h-4 w-24' />
                <Skeleton className='h-8 w-16' />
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
