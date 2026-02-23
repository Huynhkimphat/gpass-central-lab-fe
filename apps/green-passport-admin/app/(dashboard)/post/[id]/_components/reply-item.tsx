'use client';

import { useState } from 'react';
import { Edit2, Heart } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { usePostStore } from '../../_lib/store';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

const safeFormatDate = (dateString: string | undefined, formatStr: string = 'PPP p') => {
  if (!dateString) return 'N/A';
  try {
    return format(new Date(dateString), formatStr);
  } catch (e) {
    return 'N/A';
  }
};

interface ReplyItemProps {
  reply: any; // Ideally typed as ReplyData
  postId: string;
  commentId: string;
}

export function ReplyItem({
  reply,
  postId,
  commentId
}: ReplyItemProps) {
  const { updateReply, isReplyLiked, toggleReplyLike } = usePostStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(reply.content);

  const handleEdit = () => {
    if (!editContent.trim()) {
      toast.error('Reply cannot be empty');
      return;
    }
    updateReply(postId, commentId, reply.id, editContent);
    setIsEditing(false);
    toast.success('Reply updated');
  };

  const handleLike = () => {
    toggleReplyLike(postId, commentId, reply.id);
  };

  return (
    <div className='flex gap-3.5'>
      <Avatar className='size-8 border border-border mt-1'>
        <AvatarImage src={reply.author.avatarUrl} />
        <AvatarFallback>{reply.author.fullName.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className='flex-1 space-y-2'>
        {isEditing ? (
          <div className='space-y-2'>
            <Textarea
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              className='min-h-[60px] rounded-2xl text-sm'
            />
            <div className='flex gap-2'>
              <Button size='sm' onClick={handleEdit} className='rounded-xl h-7 text-xs'>
                Save
              </Button>
              <Button size='sm' variant='outline' onClick={() => {
                setIsEditing(false);
                setEditContent(reply.content);
              }} className='rounded-xl h-7 text-xs'>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className='bg-muted/10 rounded-[18px] p-4 border border-border/40'>
            <div className='flex items-center justify-between mb-1'>
              <span className='text-xs font-bold'>{reply.author.fullName}</span>
              <div className='flex items-center gap-2'>
                <span className='text-[9px] text-muted-foreground'>
                  {safeFormatDate(reply.createdAt, 'MMM d, HH:mm')}
                </span>
                <Button
                  size='icon'
                  variant='ghost'
                  className='size-5 rounded-lg'
                  onClick={() => setIsEditing(true)}
                >
                  <Edit2 className='size-2.5' />
                </Button>
              </div>
            </div>
            <p className='text-[13px] leading-relaxed text-foreground/80 font-medium'>
              {reply.content}
            </p>
          </div>
        )}
        <div className='flex items-center gap-4 pl-1'>
          <button
            onClick={handleLike}
            className={cn(
              'flex items-center gap-1.5 text-[11px] font-bold transition-colors',
              isReplyLiked(reply.id)
                ? 'text-pink-600'
                : 'text-muted-foreground hover:text-pink-500'
            )}
          >
            <Heart className={cn('size-3', isReplyLiked(reply.id) && 'fill-current')} />
            {reply.likeCount}
          </button>
          {reply.reportCount > 0 && (
            <Badge variant='destructive' className='text-[8px] h-4 rounded-full px-1.5 font-bold'>
              Flagged
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
