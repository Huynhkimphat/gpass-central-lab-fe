'use client';

import { MoreHorizontal } from 'lucide-react';

import Image from '@/components/image';
import { Button } from '@/components/ui/button';

import { User } from '../../types';
import { getAvatarUrl, getUserDisplayName } from '../../utils';
import { useDownloadAppDialog } from '../download-app-dialog-provider';

interface CommentHeaderProps {
  user: User;
}

export function CommentHeader({ user }: CommentHeaderProps) {
  const displayName = getUserDisplayName(user);
  const avatarUrl = getAvatarUrl(user.avatar);
  const { openDialog } = useDownloadAppDialog();
  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-3'>
        <Button
          onClick={openDialog}
          className='relative h-8 w-8 overflow-hidden rounded-full transition-opacity hover:opacity-80'
          variant='ghost'
          size='icon'
        >
          <Image
            noHost
            src={avatarUrl}
            alt={displayName}
            width={32}
            height={32}
            className='h-full w-full object-cover'
          />
        </Button>
        <Button
          onClick={openDialog}
          className='text-md font-semibold text-gray-900 transition-opacity'
          variant='ghost'
        >
          {displayName}
        </Button>
      </div>

      <Button
        className='flex h-6 w-6 items-center justify-center rounded-md transition-colors'
        variant='ghost'
        size='icon'
        onClick={openDialog}
      >
        <MoreHorizontal className='h-4 w-4 text-gray-600' />
        <span className='sr-only'>Comment options</span>
      </Button>
    </div>
  );
}
