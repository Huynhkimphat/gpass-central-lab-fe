import { Comment as CommentType } from '@/lib/types/comment';
import { cn } from '@/lib/utils/tw';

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
      className={cn('flex flex-col space-y-3', className)}
      style={{
        contentVisibility: 'auto',
        containIntrinsicSize: '0 150px',
      }}
    >
      <CommentHeader user={comment.user} />

      <CommentContent comment={comment} />

      <CommentReactions comment={comment} />

      <CommentReplies comment={comment} />
    </div>
  );
}
