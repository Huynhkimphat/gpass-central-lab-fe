import { Suspense } from 'react';

import { HeaderActions } from '@/components/layout/header-actions';
import PageHeaderText from '@/components/layout/page-header-text';
import { Card, CardContent } from '@/components/ui/card';
import { getCurrentUserWithError } from '@/utils/api.server';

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

  const currentUserPromise = getCurrentUserPromise();

  return (
    <div className='flex flex-col h-full gap-6 overflow-hidden'>
      {/* Header */}
      <div className='flex items-center justify-between'>
        <PageHeaderText
          title='User Management'
          description='Manage users, roles, and permissions'
        />
        <HeaderActions>
          <div className='flex items-center gap-2'>
            <UserRefreshButton />
            <InviteMemberDialog currentUserPromise={currentUserPromise} />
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

function getCurrentUserPromise() {
  const data = getCurrentUserWithError();
  return data;
}
