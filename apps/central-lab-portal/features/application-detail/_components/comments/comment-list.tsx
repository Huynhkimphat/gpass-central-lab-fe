'use client';

import { useCallback, useRef } from 'react';

import { MessageSquare } from 'lucide-react';

import { ScrollArea } from '@/components/ui/scroll-area';

import type { Comment } from '../../types/comment';
import { CommentItem } from './comment-item';

interface CommentListProps {
  comments: Comment[];
}

function EmptyState() {
  return (
    <div className='flex flex-col items-center justify-center py-12 text-muted-foreground'>
      <MessageSquare className='h-12 w-12 mb-4 opacity-50' />
      <p className='text-sm'>No comments yet</p>
      <p className='text-xs'>Be the first to add a comment</p>
    </div>
  );
}

export function CommentList({ comments }: CommentListProps) {
  const prevLengthRef = useRef(comments.length);

  // Callback ref for the last comment - scrolls into view when new comment added
  const lastCommentRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (node && comments.length > prevLengthRef.current) {
        node.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      prevLengthRef.current = comments.length;
    },
    [comments.length]
  );

  if (comments.length === 0) {
    return <EmptyState />;
  }

  return (
    <ScrollArea className='h-[270px] pr-4'>
      <div className='divide-y divide-accent'>
        {comments.map((comment, index) => (
          <div
            key={comment.id}
            ref={index === comments.length - 1 ? lastCommentRef : undefined}
          >
            <CommentItem comment={comment} />
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
