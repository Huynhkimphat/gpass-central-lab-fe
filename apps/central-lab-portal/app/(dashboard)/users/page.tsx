import { Suspense } from 'react';

import { getUserList } from '@/app/actions/users';
import { Card, CardContent } from '@/components/ui/card';

import { InviteMemberDialog } from './_components/invite-member-dialog';
import { UserFiltersDefault, UserRefreshButton } from './_components/user-filters';
import { UserStats, UserStatsSkeleton } from './_components/user-stats';
import { UserTable } from './_components/user-table';
import { UserPageProps } from './_lib/type';
import { parseSearchParams, toApiParams } from './_lib/utils';

/**
 * User Management Page
 * Server Component that fetches and displays user list with filtering
 */
export default async function UsersPage({ searchParams }: UserPageProps) {
  const params = await searchParams;
  const query = parseSearchParams(params);
  const apiParams = toApiParams(query);

  // Fetch user list with filters
  const data = await getUserList(apiParams);

  return (
    <div className='flex flex-col h-full gap-6 overflow-hidden'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold tracking-tight'>
            Central Lab Users Management
          </h1>
          <p className='text-muted-foreground'>
            Manage users, roles, and access permissions
          </p>
        </div>
        <div className='flex items-center gap-2'>
          <UserRefreshButton />
          <InviteMemberDialog />
        </div>
      </div>

      {/* Statistics */}
      <Suspense fallback={<UserStatsSkeleton />}>
        <UserStats />
      </Suspense>

      {/* Main Content */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-4 flex-1 min-h-0'>
          {/* Filters */}
          <UserFiltersDefault />

          {/* User Table */}
          <Suspense fallback={<TableSkeleton />}>
            <UserTable
              data={data.data ?? []}
              total={data.pagination?.total}
              page={data.pagination?.page}
              pageSize={data.pagination?.pageSize}
            />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className='border rounded-lg p-4'>
      <div className='space-y-3'>
        {[...Array(5)].map((_, i) => (
          <div key={i} className='flex items-center gap-4'>
            <div className='h-10 w-10 bg-muted animate-pulse rounded-full' />
            <div className='flex-1 space-y-2'>
              <div className='h-4 w-32 bg-muted animate-pulse rounded' />
              <div className='h-3 w-48 bg-muted animate-pulse rounded' />
            </div>
            <div className='h-6 w-20 bg-muted animate-pulse rounded' />
          </div>
        ))}
      </div>
    </div>
  );
}

export const metadata = {
  title: 'User Management | Central Lab Portal',
  description: 'Manage users, roles, and permissions',
};
