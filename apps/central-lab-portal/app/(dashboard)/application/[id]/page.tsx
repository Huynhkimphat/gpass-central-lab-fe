import { Suspense } from 'react';

import ConfigWrapper from '@/providers/config-wrapper';

import { ApplicationType } from '../_lib/type';
import { ApplicationDetailContent } from './_components/application-detail-content';
import { ApplicationDocumentView } from './_components/application-document-view';
import { CommentSection } from './_components/comments/comment-section';
import { getApplicationById } from './_lib/queries';
import ApplicationDetailLoading from './loading';

async function ApplicationDetailLoader({ id }: { id: string }) {
  const application = await getApplicationById(id);

  console.log('rs application', application.data?.documents);

  if (!application?.data) {
    return null;
  }

  // Render document review view for REVIEW_DOC type
  if (application.data.type === ApplicationType.REVIEW_DOC) {
    return (
      <ApplicationDocumentView
        application={application.data}
        // commentSection={<CommentSection applicationId={id} />}
      />
    );
  }

  return (
    <ApplicationDetailContent
      application={application?.data}
      commentSection={<CommentSection applicationId={id} />}
    />
  );
}

export default async function ApplicationDetailPage({
  params,
}: PageProps<'/application/[id]'>) {
  const { id } = await params;

  return (
    <ConfigWrapper>
      <Suspense fallback={<ApplicationDetailLoading />}>
        <ApplicationDetailLoader id={id} />
      </Suspense>
    </ConfigWrapper>
  );
}
