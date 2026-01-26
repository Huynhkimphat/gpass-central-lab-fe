import { Suspense } from 'react';

import { MessageSquare } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { getComments } from '../../../../../actions/comment';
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
    <Card size='sm' className='flex h-full flex-col'>
      <CardHeader className='border-b py-0!'>
        <CardTitle className='flex items-center gap-2'>
          <MessageSquare className='size-5' />
          <span className='text-xl'>Comments</span>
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
