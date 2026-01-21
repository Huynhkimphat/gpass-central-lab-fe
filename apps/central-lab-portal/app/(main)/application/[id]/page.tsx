import { Suspense } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { ApplicationDetailContent } from '@/features/application-detail/_components/application-detail-content';
import { CommentSection } from '@/features/application-detail/_components/comments';
import CommentListSkeleton from '@/features/application-detail/_components/comments/comment-list-skeleton';
import { getApplicationById } from '@/features/application-detail/actions/detail';

async function ApplicationDetailLoader({ id }: { id: string }) {
  const application = await getApplicationById(id);

  if (!application) {
    return null;
  }

  return (
    <ApplicationDetailContent
      application={application.data}
      commentSection={<CommentSection applicationId={id} />}
    />
  );
}

export default async function ApplicationDetailPage({
  params,
}: PageProps<'/application/[id]'>) {
  const { id } = await params;

  return (
    <Suspense fallback={<ApplicationDetailSkeleton />}>
      <ApplicationDetailLoader id={id} />
    </Suspense>
  );
}

function ApplicationDetailSkeleton() {
  return (
    <div className='grid grid-cols-1 lg:grid-cols-10 gap-6'>
      {/* Left column skeleton - 70% */}
      <div className='lg:col-span-7'>
        <Skeleton className='h-[30vh] w-full rounded-lg' />
        <CommentListSkeleton />
      </div>

      {/* Right column skeleton - 30% */}
      <div className='lg:col-span-3'>
        <Skeleton className='h-[300px] w-full rounded-lg' />
      </div>
    </div>
  );
}
