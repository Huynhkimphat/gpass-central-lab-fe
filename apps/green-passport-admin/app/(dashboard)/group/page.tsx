import { Route } from 'next';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { GroupPageProps } from './_lib/type';
import GroupHeader, { GroupHeaderSkeleton } from './_components/group-header';
import { GroupContentServer, GroupContentSkeleton } from './_components/group-content-server';
import { DEFAULT_PAGE, DEFAULT_LIMIT } from './_lib/config';

async function checkRedirect(searchParams: GroupPageProps['searchParams']) {
  const params = await searchParams;
  const isFirstVisit = Object.keys(params).length === 0;

  if (isFirstVisit) {
    return `/group?page=${DEFAULT_PAGE}&limit=${DEFAULT_LIMIT}`;
  }
  return null;
}

export default async function GroupPage({ searchParams }: GroupPageProps) {
  const redirectUrl = await checkRedirect(searchParams);

  if (redirectUrl) {
    redirect(redirectUrl as Route);
  }

  return (
    <div className='flex flex-col h-full gap-4 overflow-hidden'>
      <Suspense fallback={<GroupHeaderSkeleton />}>
        <GroupHeader />
      </Suspense>

      <Suspense fallback={<GroupContentSkeleton />}>
        <GroupContentServer />
      </Suspense>
    </div>
  );
}
