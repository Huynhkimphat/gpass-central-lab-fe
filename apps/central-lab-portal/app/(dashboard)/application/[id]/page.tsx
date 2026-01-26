import { Suspense } from 'react';

import { getApplicationById } from '@/app/actions/application-detail';

import { getUserTestResults } from './_actions/test-results';
import { ApplicationDetailContent } from './_components/application-detail-content';
import { CommentSection } from './_components/comments/comment-section';
import ApplicationDetailLoading from './loading';

async function ApplicationDetailLoader({ id }: { id: string }) {
  const application = await getApplicationById(id);

  if (!application) {
    return null;
  }

  // Fetch test results for the user who created the application
  // For now, always fetch to show mock data (userId doesn't affect mock data)
  const userId = application.data.userCreated?.id || '';
  const testResults = await getUserTestResults(userId);

  return (
    <ApplicationDetailContent
      application={application.data}
      testResults={testResults}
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
