import { Suspense } from 'react';

import { HeaderActions } from '@/components/layout/header-actions';
import { Card, CardContent } from '@/components/ui/card';

import { InviteMemberDialog } from './_components/invite-member-dialog';
import { UserFiltersDefault, UserRefreshButton } from './_components/user-filters';
import { UserStats, UserStatsSkeleton } from './_components/user-stats';
import { UserTableServer, UserTableSkeleton } from './_components/user-table-server';
import { UserPageProps } from './_lib/type';
import { parseSearchParams, toApiParams } from './_lib/utils';

export const metadata = {
  title: 'User Management | Central Lab Portal',
  description: 'Manage users, roles, and permissions',
};

/**
 * User Management Page
 * Server Component with proper Suspense streaming for independent data fetches
 */
export default async function UsersPage({ searchParams }: UserPageProps) {
  const params = await searchParams;
  const query = parseSearchParams(params);
  const apiParams = toApiParams(query);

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
        <HeaderActions>
          <div className='flex items-center gap-2'>
            <UserRefreshButton />
            <InviteMemberDialog />
          </div>
        </HeaderActions>
      </div>

      {/* Statistics - Streams independently */}
      <Suspense fallback={<UserStatsSkeleton />}>
        <UserStats />
      </Suspense>

      {/* Main Content */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-4 flex-1 min-h-0'>
          {/* Filters */}
          <UserFiltersDefault />

          {/* User Table - Streams independently */}
          <Suspense fallback={<UserTableSkeleton />}>
            <UserTableServer query={apiParams} />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  );
}
