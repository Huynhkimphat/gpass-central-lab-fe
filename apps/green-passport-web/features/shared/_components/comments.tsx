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
    <div className={cn('rounded-lg bg-white p-6 shadow-sm', className)}>
      <div className='flex items-center gap-2 border-b pb-4'>
        <MessageCircle className='h-5 w-5 text-gray-600' />
        <h3 className='text-lg font-semibold text-gray-900'>
          {`Comments (${comments.length})`}
        </h3>
      </div>

      <div className='mt-6 space-y-4'>
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
}
