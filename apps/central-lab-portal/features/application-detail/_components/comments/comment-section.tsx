import { Suspense } from 'react';

import { MessageSquare } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { getComments } from '../../actions/comment';
import CommentListSkeleton from './comment-list-skeleton';
import { CommentSectionClient } from './comment-section-client';

interface CommentSectionProps {
  applicationId: string;
}

async function CommentSectionContent({ applicationId }: { applicationId: string }) {
  const response = await getComments(applicationId);
  const comments = response.data;

  return (
    <CommentSectionClient applicationId={applicationId} initialComments={comments} />
  );
}

export function CommentSection({ applicationId }: CommentSectionProps) {
  return (
    <Card size='sm'>
      <CardHeader className='border-b !py-0'>
        <CardTitle className='flex items-center gap-2 text-lg'>
          <MessageSquare className='h-5 w-5' />
          Comments
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        <Suspense fallback={<CommentListSkeleton />}>
          <CommentSectionContent applicationId={applicationId} />
        </Suspense>
      </CardContent>
    </Card>
  );
}
