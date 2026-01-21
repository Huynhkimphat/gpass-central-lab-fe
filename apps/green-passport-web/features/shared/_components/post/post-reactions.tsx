'use client';

import { Heart, MessageCircle, Share2 } from 'lucide-react';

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
    <div className='flex items-center gap-6 border-t px-4 py-3'>
      <Button
        variant='ghost'
        size='sm'
        className='flex items-center gap-2 text-gray-600 hover:text-red-500'
        onClick={openDialog}
      >
        <Heart className='h-5 w-5' />
        <span className='text-sm font-medium'>{likeCount || 0}</span>
      </Button>

      <Button
        variant='ghost'
        size='sm'
        className='flex items-center gap-2 text-gray-600 hover:text-blue-500'
        onClick={openDialog}
      >
        <MessageCircle className='h-5 w-5' />
        <span className='text-sm font-medium'>{commentCount || 0}</span>
      </Button>

      <Button
        variant='ghost'
        size='sm'
        className='flex items-center gap-2 text-gray-600 hover:text-green-500'
        onClick={openDialog}
      >
        <Share2 className='h-5 w-5' />
      </Button>
    </div>
  );
}
