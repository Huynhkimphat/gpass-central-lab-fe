import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { getApplicationById } from '@/features/application/actions/detail';
import { ApplicationDetailContent } from '@/features/application/components/application-detail/application-detail-content';

async function ApplicationDetailLoader({ id }: { id: string }) {
  const application = await getApplicationById(id);

  if (!application) {
    notFound();
  }

  return <ApplicationDetailContent application={application} />;
}

export default async function ApplicationDetailPage({
  params,
}: PageProps<'/application/[id]'>) {
  const { id } = await params;

  return (
    <div className='w-full p-6'>
      <Suspense fallback={<ApplicationDetailSkeleton />}>
        <ApplicationDetailLoader id={id} />
      </Suspense>
    </div>
  );
}

function ApplicationDetailSkeleton() {
  return (
    <div className='grid grid-cols-1 lg:grid-cols-10 gap-6'>
      {/* Left column skeleton - 70% */}
      <div className='lg:col-span-7'>
        <Skeleton className='h-[80vh] w-full rounded-lg' />
      </div>

      {/* Right column skeleton - 30% */}
      <div className='lg:col-span-3'>
        <Skeleton className='h-[400px] w-full rounded-lg' />
      </div>
    </div>
  );
}
