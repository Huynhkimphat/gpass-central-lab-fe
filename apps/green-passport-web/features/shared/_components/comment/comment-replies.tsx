'use client';

import Image from '@/components/image';
import { Button } from '@/components/ui/button';

import { Comment } from '../../types';
import { formatCount } from '../../utils';
import { useDownloadAppDialog } from '../download-app-dialog-provider';

interface CommentRepliesProps {
  comment: Comment;
}

export function CommentReplies({ comment }: CommentRepliesProps) {
  const { openDialog } = useDownloadAppDialog();

  const replyCount = comment.replyCount;

  if (!replyCount || replyCount === 0) {
    return null;
  }

  return (
    <div className='pl-9'>
      <Button
        onClick={openDialog}
        className='flex items-center gap-2 text-md font-medium text-[#276132] hover:underline'
        variant='ghost'
      >
        <Image
          internalAsset
          src='/icons/comment.svg'
          alt='Comment'
          width={16}
          height={16}
          className='h-4 w-4'
        />
        <span>
          View all {formatCount(replyCount)} {replyCount === 1 ? 'reply' : 'replies'}
        </span>
      </Button>
    </div>
  );
}
