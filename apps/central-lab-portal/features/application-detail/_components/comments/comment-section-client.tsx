'use client';

import { useMemo, useOptimistic, useTransition } from 'react';

import { toast } from 'sonner';

import { createComment, uploadCommentFile } from '../../actions/comment';
import type { Comment, PendingAttachment } from '../../types/comment';
import { CommentInput } from './comment-input';
import { CommentList } from './comment-list';

interface CommentSectionClientProps {
  applicationId: string;
  initialComments: Comment[];
}

// Sort comments by createdAt ascending (oldest first, newest at bottom)
function sortCommentsAscending(comments: Comment[]): Comment[] {
  return [...comments].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  );
}

export function CommentSectionClient({
  applicationId,
  initialComments,
}: CommentSectionClientProps) {
  // Sort initial comments to ensure consistent order (oldest first)
  const sortedInitialComments = useMemo(
    () => sortCommentsAscending(initialComments ?? []),
    [initialComments]
  );

  const [isPending, startTransition] = useTransition();
  const [optimisticComments, addOptimisticComment] = useOptimistic(
    sortedInitialComments,
    (state, newComment: Comment) => [...state, newComment]
  );

  const handleSubmitComment = (content: string, attachments: PendingAttachment[]) => {
    const optimisticComment: Comment = {
      id: `optimistic-${Date.now()}`,
      applicationId,
      userId: 'current-user',
      userName: 'You',
      content,
      attachments: [],
      createdAt: new Date().toISOString(),
    };

    startTransition(async () => {
      addOptimisticComment(optimisticComment);

      try {
        // Upload files first and get file IDs
        // let mediaIds: string[] | undefined;

        // if (attachments.length > 0) {
        //   const uploadPromises = attachments.map(async (attachment) => {
        //     const formData = new FormData();
        //     formData.append('file', attachment.file);
        //     return uploadCommentFile(formData);
        //   });

        //   mediaIds = await Promise.all(uploadPromises);
        // }

        // console.log({
        //   applicationId,
        //   content,
        //   media: mediaIds,
        // });
        await createComment({
          applicationId,
          content,
          media: ['93b53db5-37bb-43fa-9819-2dc03ab4b89b'],
        });

        toast.success('Comment added');
      } catch (error) {
        console.error('Failed to create comment:', error);
        toast.error('Failed to add comment');
      }
    });
  };

  return (
    <div className='flex h-full flex-col'>
      <div className='min-h-0 flex-1'>
        <CommentList comments={optimisticComments} />
      </div>
      <div className='shrink-0 pt-4'>
        <CommentInput onSubmit={handleSubmitComment} isSubmitting={isPending} />
      </div>
    </div>
  );
}
