'use client';

import Image from 'next/image';

import { Button } from '@dt/base-ui/components/button';

import { formatCount } from '@/lib/utils/number';

import { Post } from '../../_lib/type';
import { useDownloadAppDialog } from '../download-app-dialog-provider';

interface PostReactionsProps {
  post: Post;
}

export function PostReactions({ post }: PostReactionsProps) {
  const { openDialog } = useDownloadAppDialog();
  const likeCount = post.likeCount;
  const commentCount = post.commentCount;
  const shareCount = post.shareCount;

  return (
    <div className='flex items-center gap-6 px-4 pt-3'>
      <Button
        variant='ghost'
        size='sm'
        className='flex items-center gap-2 text-gray-600'
        onClick={openDialog}
      >
        <Image
          src='/icons/like.svg'
          alt='Like'
          width={20}
          height={20}
          className='h-5 w-5'
        />
        {likeCount > 0 && (
          <span className='text-sm font-medium'>{formatCount(likeCount)}</span>
        )}
      </Button>

      <Button
        variant='ghost'
        size='sm'
        className='flex items-center gap-2 text-gray-600'
        onClick={openDialog}
      >
        <Image
          src='/icons/comment.svg'
          alt='Comment'
          width={20}
          height={20}
          className='h-5 w-5'
        />
        {commentCount > 0 && (
          <span className='text-sm font-medium'>{formatCount(commentCount)}</span>
        )}
      </Button>

      <Button
        variant='ghost'
        size='sm'
        className='flex items-center gap-2 text-gray-600'
        onClick={openDialog}
      >
        <Image
          src='/icons/share.svg'
          alt='Share'
          width={20}
          height={20}
          className='h-5 w-5'
        />
        {shareCount > 0 && (
          <span className='text-sm font-medium'>{formatCount(shareCount)}</span>
        )}
      </Button>
    </div>
  );
}
