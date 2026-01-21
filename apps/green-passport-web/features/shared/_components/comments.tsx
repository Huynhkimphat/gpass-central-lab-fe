import { MessageCircle } from 'lucide-react';

import { cn } from '@/lib/utils';

import { type Comment } from '../types';
import { Comment as CommentItem } from './comment/comment-layout';

interface CommentsProps {
  comments: Comment[];
  className?: string;
}

export function Comments({ comments, className }: CommentsProps) {
  return (
    <div className={cn('p-6', className)}>
      <div className='space-y-2'>
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
}
