'use client';

import { MoreHorizontal } from 'lucide-react';

import Image from '@/components/image';
import { Button } from '@/components/ui/button';

import { Post } from '../../types';
import { formatTimestamp, getAvatarUrl, getUserDisplayName } from '../../utils';
import { useDownloadAppDialog } from '../download-app-dialog-provider';

interface PostHeaderProps {
  post: Post;
}

export function PostHeader({ post }: PostHeaderProps) {
  const { openDialog } = useDownloadAppDialog();
  const displayName = getUserDisplayName(post.user);
  const avatarUrl = getAvatarUrl(post.user.avatar);
  const timestamp = formatTimestamp(post.createdAt);
  const isVerified = post.user.isKol;

  return (
    <div className='flex items-center justify-between p-4'>
      <div className='flex items-center gap-3'>
        <Button
          onClick={openDialog}
          className='relative h-10 w-10 overflow-hidden rounded-full transition-opacity hover:opacity-80'
          variant='ghost'
          size='icon'
        >
          <Image
            noHost
            src={avatarUrl}
            alt={displayName}
            width={40}
            height={40}
            className='h-full w-full object-cover'
          />
        </Button>

        <div className='flex flex-col'>
          <div className='flex items-center gap-1'>
            <span className='text-base font-semibold text-gray-900'>{displayName}</span>
            {isVerified && (
              <Image
                internalAsset
                src='/icons/verified.svg'
                alt='Verified'
                width={20}
                height={20}
                className='h-4 w-4'
              />
            )}
          </div>
          <span className='text-md text-gray-500'>{timestamp}</span>
        </div>
      </div>

      <Button
        onClick={openDialog}
        className='flex h-8 w-8 items-center justify-center rounded-md transition-colors hover:bg-gray-100'
        variant='ghost'
        size='icon'
      >
        <MoreHorizontal className='h-5 w-5 text-gray-600' />
        <span className='sr-only'>Post options</span>
      </Button>
    </div>
  );
}
