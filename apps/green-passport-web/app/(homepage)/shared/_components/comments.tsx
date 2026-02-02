import { Suspense, use } from 'react';

import { cn } from '@/lib/utils/tw';

import { Comment } from '../_lib/type';
import { CommentEmpty } from './comment/comment-empty';
import { Comment as CommentItem } from './comment/comment-layout';
import { CommentsSkeleton } from './comment/comments-skeleton';

interface CommentsProps {
  commentsPromise: Promise<Comment[]>;
  className?: string;
}

export function Comments({ commentsPromise, className }: CommentsProps) {
  const comments = use(commentsPromise);
  console.log(comments);

  return (
    <Suspense fallback={<CommentsSkeleton />}>
      <div className={cn('p-6', className)}>
        {comments.length === 0 ? (
          <CommentEmpty />
        ) : (
          <div className='space-y-2'>
            {comments.map((comment) => (
              <CommentItem key={comment.id} comment={comment} />
            ))}
          </div>
        )}
      </div>
    </Suspense>
  );
}
