'use client';

import { useEffect, useRef } from 'react';

import { MessageSquare } from 'lucide-react';

import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';

import { Comment } from '../../types/comment';
import { CommentItem } from './comment-item';

interface CommentListProps {
  comments: Comment[];
  isLoading?: boolean;
}

function CommentListSkeleton() {
  return (
    <div className='space-y-4 p-4'>
      {[1, 2, 3].map((i) => (
        <div key={i} className='flex gap-3'>
          <Skeleton className='h-8 w-8 rounded-full' />
          <div className='flex-1 space-y-2'>
            <div className='flex items-center gap-2'>
              <Skeleton className='h-4 w-24' />
              <Skeleton className='h-3 w-16' />
            </div>
            <Skeleton className='h-4 w-full' />
            <Skeleton className='h-4 w-3/4' />
          </div>
        </div>
      ))}
    </div>
  );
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

export function CommentList({ comments, isLoading }: CommentListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current && comments.length > 0) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [comments.length]);

  if (isLoading) {
    return <CommentListSkeleton />;
  }

  if (comments.length === 0) {
    return <EmptyState />;
  }

  return (
    <ScrollArea className='h-[300px] pr-4' ref={scrollRef}>
      <div className='divide-y'>
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
    </ScrollArea>
  );
}
