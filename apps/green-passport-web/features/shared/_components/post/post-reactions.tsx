'use client';

import Image from '@/components/image';
import { Button } from '@/components/ui/button';

import { Post } from '../../types';
import { useDownloadAppDialog } from '../download-app-dialog-provider';

interface PostReactionsProps {
  post: Post;
}

export function PostReactions({ post }: PostReactionsProps) {
  const { openDialog } = useDownloadAppDialog();
  const likeCount = post.likeCount;
  const commentCount = post.commentCount;

  return (
    <div className='flex items-center gap-6 px-4 pt-3'>
      <Button
        variant='ghost'
        size='sm'
        className='flex items-center gap-2 text-gray-600'
        onClick={openDialog}
      >
        <Image
          internalAsset
          src='/icons/like.svg'
          alt='Like'
          width={20}
          height={20}
          className='h-5 w-5'
        />
        <span className='text-sm font-medium'>{likeCount || 0}</span>
      </Button>

      <Button
        variant='ghost'
        size='sm'
        className='flex items-center gap-2 text-gray-600'
        onClick={openDialog}
      >
        <Image
          internalAsset
          src='/icons/comment.svg'
          alt='Comment'
          width={20}
          height={20}
          className='h-5 w-5'
        />
        <span className='text-sm font-medium'>{commentCount || 0}</span>
      </Button>

      <Button
        variant='ghost'
        size='sm'
        className='flex items-center gap-2 text-gray-600'
        onClick={openDialog}
      >
        <Image
          internalAsset
          src='/icons/share.svg'
          alt='Share'
          width={20}
          height={20}
          className='h-5 w-5'
        />
      </Button>
    </div>
  );
}
