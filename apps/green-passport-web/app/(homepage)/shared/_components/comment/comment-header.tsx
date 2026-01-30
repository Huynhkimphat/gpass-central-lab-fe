'use client';

import Image from 'next/image';

import { Button } from '@dt/base-ui/components/button';
import { MoreHorizontal } from 'lucide-react';

import { getMediaUrl } from '@/lib/utils/media';
import { getUserDisplayName } from '@/lib/utils/user';

import { User } from '../../_lib/type';
import { useDownloadAppDialog } from '../download-app-dialog-provider';

interface CommentHeaderProps {
  user: User;
}

export function CommentHeader({ user }: CommentHeaderProps) {
  const displayName = getUserDisplayName(user);
  const avatarUrl = getMediaUrl(user.avatar) || '/gpass-footer-logo.png';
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
            src={avatarUrl}
            alt={displayName}
            width={32}
            height={32}
            className='h-full w-full object-cover'
          />
        </Button>
        <div className='flex flex-col'>
          <span className='text-base font-semibold text-gray-900'>{displayName}</span>
        </div>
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
