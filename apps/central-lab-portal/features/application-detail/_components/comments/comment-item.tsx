'use client';

import Image from 'next/image';

import { formatDistanceToNow } from 'date-fns';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

import { renderContentWithEmojis, useGitHubEmojis } from '../../_hooks/use-github-emojis';
import { Comment } from '../../types/comment';

interface CommentItemProps {
  comment: Comment;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function CommentItem({ comment }: CommentItemProps) {
  const timeAgo = formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true });
  const { emojis } = useGitHubEmojis();

  return (
    <div className='flex gap-3 py-3'>
      <Avatar size='default'>
        {comment?.userAvatar ? (
          <AvatarImage src={comment.userAvatar} alt={comment.userName} />
        ) : null}
        <AvatarFallback>{getInitials('user name')}</AvatarFallback>
      </Avatar>

      <div className='flex-1 min-w-0'>
        <div className='flex items-center gap-2 mb-1'>
          <span className='font-medium text-sm'>{'user name'}</span>
          <span className='text-xs text-muted-foreground'>{timeAgo}</span>
        </div>

        <p className='text-sm text-foreground whitespace-pre-wrap break-words'>
          {renderContentWithEmojis(comment.content, emojis)}
        </p>

        {comment.attachments?.length > 0 && (
          <div className='mt-2 flex flex-wrap gap-2'>
            {comment.attachments.map((attachment) => (
              <div
                key={attachment.id}
                className='relative rounded-lg overflow-hidden border bg-muted/30'
              >
                {attachment.fileType.startsWith('image/') ?? (
                  <Image
                    src={attachment.fileUrl}
                    alt={attachment.fileName}
                    width={200}
                    height={150}
                    className='object-cover max-w-[200px] max-h-[150px]'
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
