'use client';

import Image from 'next/image';

import { Button } from '@dt/base-ui/components/button';

import { formatCount } from '@/lib/utils/number';
import { formatTimestamp } from '@/lib/utils/time';

import { Comment } from '../../_lib/type';
import { useDownloadAppDialog } from '../download-app-dialog-provider';

interface CommentReactionsProps {
  comment: Comment;
}

export function CommentReactions({ comment }: CommentReactionsProps) {
  const { openDialog } = useDownloadAppDialog();
  const timestamp = formatTimestamp(comment.createdAt);
  const likeCount = comment.likeCount;

  return (
    <div className='flex items-center justify-between pl-11'>
      <div className='flex items-center gap-4'>
        <span className='text-md text-gray-500'>{timestamp}</span>
        <Button
          variant='ghost'
          size='sm'
          className='h-auto px-2 text-md text-gray-600 hover:text-gray-900'
          onClick={openDialog}
        >
          Like
        </Button>
        <Button
          variant='ghost'
          size='sm'
          className='h-auto px-2 text-md text-gray-600 hover:text-gray-900'
          onClick={openDialog}
        >
          Reply
        </Button>
      </div>

      <Button
        onClick={openDialog}
        className='flex items-center gap-1 transition-opacity hover:opacity-80'
        variant='ghost'
        size='sm'
      >
        <Image
          src='/icons/like.svg'
          alt='Like'
          width={16}
          height={16}
          className='h-4 w-4 text-gray-500'
        />
        {likeCount > 0 && (
          <span className='text-xs text-gray-600'>{formatCount(likeCount)}</span>
        )}
      </Button>
    </div>
  );
}
