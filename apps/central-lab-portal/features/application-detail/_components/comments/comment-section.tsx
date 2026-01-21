'use client';

import { useCallback, useEffect, useState, useTransition } from 'react';

import { MessageSquare } from 'lucide-react';
import { toast } from 'sonner';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { createComment, getComments } from '../../actions/comment';
import type { Comment, PendingAttachment } from '../../types/comment';
import { CommentInput } from './comment-input';
import { CommentList } from './comment-list';

interface CommentSectionProps {
  applicationId: string;
}

export function CommentSection({ applicationId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  // Fetch comments on mount
  useEffect(() => {
    async function fetchComments() {
      try {
        const response = await getComments(applicationId);
        setComments(response.data);
      } catch (error) {
        console.error('Failed to fetch comments:', error);
        toast.error('Failed to load comments');
      } finally {
        setIsLoading(false);
      }
    }

    fetchComments();
  }, [applicationId]);

  const handleSubmitComment = useCallback(
    async (content: string, attachments: PendingAttachment[]) => {
      startTransition(async () => {
        try {
          // TODO: Upload files first and get file IDs
          // For now, we'll skip file upload since the API expects file IDs
          const mediaIds = attachments.length > 0 ? [] : undefined;

          const response = await createComment({
            applicationId,
            content,
            media: mediaIds,
          });

          setComments((prev) => [...prev, response.data]);
          toast.success('Comment added');
        } catch (error) {
          console.error('Failed to create comment:', error);
          toast.error('Failed to add comment');
        }
      });
    },
    [applicationId]
  );

  return (
    <Card size='sm'>
      <CardHeader className='border-b'>
        <CardTitle className='flex items-center gap-2 text-lg'>
          <MessageSquare className='h-5 w-5' />
          Comments
          {comments.length > 0 && (
            <span className='text-sm font-normal text-muted-foreground'>
              ({comments.length})
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className='p-4 space-y-4'>
        <CommentList comments={comments} isLoading={isLoading} />
        <CommentInput onSubmit={handleSubmitComment} isSubmitting={isPending} />
      </CardContent>
    </Card>
  );
}
