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
  console.log('comments', JSON.stringify(comments, null, 2));

  return (
    <CommentSectionClient applicationId={applicationId} initialComments={comments} />
  );
}

export function CommentSection({ applicationId }: CommentSectionProps) {
  return (
    <Card size='sm' className='flex h-full flex-col'>
      <CardHeader className='shrink-0 border-b py-0!'>
        <CardTitle className='inline-flex items-center gap-2'>
          <MessageSquare className='h-5 w-5' />
          Comments
        </CardTitle>
      </CardHeader>
      <CardContent className='min-h-0 flex-1'>
        <Suspense fallback={<CommentListSkeleton />}>
          <CommentSectionContent applicationId={applicationId} />
        </Suspense>
      </CardContent>
    </Card>
  );
}
