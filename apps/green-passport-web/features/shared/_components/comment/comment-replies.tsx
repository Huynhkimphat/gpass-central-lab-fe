'use client';

import { MessageCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { Comment } from '../../types';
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
    <div className='pl-11'>
      <div className='border-t pt-3'>
        <Button
          onClick={openDialog}
          className='flex items-center gap-2 text-md font-medium text-[#276132] hover:underline'
          variant='ghost'
        >
          <MessageCircle className='h-4 w-4' />
          <span>
            View all {replyCount} {replyCount === 1 ? 'reply' : 'replies'}
          </span>
        </Button>
      </div>
    </div>
  );
}
