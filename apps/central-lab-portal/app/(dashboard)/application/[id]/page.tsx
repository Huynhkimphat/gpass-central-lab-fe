import { Suspense } from 'react';

import { getApplicationById } from '@/app/actions/application-detail';

import { ApplicationDetailContent } from './_components/application-detail-content';
import { CommentSection } from './_components/comments/comment-section';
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
