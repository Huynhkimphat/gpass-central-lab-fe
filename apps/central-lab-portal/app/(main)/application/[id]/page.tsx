import { Suspense } from 'react';

import { ApplicationDetailContent } from '@/features/application-detail/_components/application-detail-content';
import { CommentSection } from '@/features/application-detail/_components/comments';
import { getApplicationById } from '@/features/application-detail/actions/detail';

import ApplicationDetailLoading from './loading';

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
    <Suspense fallback={<ApplicationDetailLoading />}>
      <ApplicationDetailLoader id={id} />
    </Suspense>
  );
}
