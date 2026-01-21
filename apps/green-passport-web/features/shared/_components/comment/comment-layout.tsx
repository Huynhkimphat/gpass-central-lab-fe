import { cn } from '@/lib/utils';

import { type Comment as CommentType } from '../../types';
import { CommentContent } from './comment-content';
import { CommentHeader } from './comment-header';
import { CommentReactions } from './comment-reactions';
import { CommentReplies } from './comment-replies';

interface CommentProps {
  comment: CommentType;
  className?: string;
}

export function Comment({ comment, className }: CommentProps) {
  return (
    <div
      className={cn('flex flex-col space-y-3 border-b pb-4 last:border-b-0', className)}
    >
      <CommentHeader user={comment.user} />

      <CommentContent comment={comment} />

      <CommentReactions comment={comment} />

      <CommentReplies comment={comment} />
    </div>
  );
}
