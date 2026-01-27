import { Suspense } from 'react';

import { IconUserPlus } from '@tabler/icons-react';

import { getCustomerList } from '@/app/actions/customers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import {
  CustomerClearFilters,
  CustomerFiltersDefault,
  CustomerRefreshButton,
} from './_components/customer-filters';
import { CustomerStats, CustomerStatsSkeleton } from './_components/customer-stats';
import { CustomerTable } from './_components/customer-table';
import type { CustomerPageProps } from './_lib/type';
import { parseSearchParams } from './_lib/utils';

export const metadata = {
  title: 'Customer Management | Central Lab Portal',
  description: 'Manage farmers and their lab test applications',
};

export default async function CustomersPage({ searchParams }: CustomerPageProps) {
  const params = await searchParams;
  const query = parseSearchParams(params);

  // Fetch customer data
  const customerData = await getCustomerList(query);

  return (
    <div className='flex flex-col h-full gap-6'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>Customer Management</h1>
          <p className='text-sm text-muted-foreground mt-1'>
            Manage customers and view their lab test applications
          </p>
        </div>
        <div className='flex gap-2'>
          <CustomerRefreshButton />
          <Button>
            <IconUserPlus className='mr-2 h-4 w-4' />
            Add Customer
          </Button>
        </div>
      </div>

      {/* Statistics */}
      <Suspense fallback={<CustomerStatsSkeleton />}>
        <CustomerStats />
      </Suspense>

      {/* Main Content */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-4 flex-1 min-h-0'>
          {/* Filters */}
          <div className='flex items-center gap-2'>
            <CustomerFiltersDefault />
            <CustomerClearFilters />
          </div>
          {/* Table */}
          <div className='flex-1 min-h-0'>
            <CustomerTable
              data={customerData.data}
              total={customerData.pagination.total}
              page={customerData.pagination.page}
              pageSize={customerData.pagination.pageSize}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
