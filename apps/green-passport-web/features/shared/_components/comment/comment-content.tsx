'use client';

import Image from '@/components/image';
import { Button } from '@/components/ui/button';

import { Comment } from '../../types';
import { getFirstMediaUrl } from '../../utils';
import { useDownloadAppDialog } from '../download-app-dialog-provider';

interface CommentContentProps {
  comment: Comment;
}

export function CommentContent({ comment }: CommentContentProps) {
  const { openDialog } = useDownloadAppDialog();
  const firstMediaUrl = getFirstMediaUrl(comment.media);
  return (
    <>
      <div className='pl-11'>
        <p className='text-base text-gray-700 leading-relaxed'>{comment.content}</p>
      </div>

      {firstMediaUrl && (
        <div className='pl-11'>
          <div className='relative w-full max-w-md overflow-hidden rounded-lg'>
            <Button onClick={openDialog} className='w-full'>
              <Image
                noHost
                src={firstMediaUrl}
                alt='Comment attachment'
                width={400}
                height={300}
                className='h-auto w-full object-cover'
              />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
