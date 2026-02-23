'use client';

import { useState } from 'react';
import { Edit2, Heart, Send, Trash2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { usePostStore } from '../../_lib/store';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { CommentData, PostAuthor } from '../../_lib/type';
import { ReplyItem } from './reply-item';

const safeFormatDate = (dateString: string | undefined, formatStr: string = 'PPP p') => {
  if (!dateString) return 'N/A';
  try {
    return format(new Date(dateString), formatStr);
  } catch (e) {
    return 'N/A';
  }
};

interface CommentItemProps {
  comment: CommentData;
  postId: string;
  currentUser: PostAuthor;
}

export function CommentItem({
  comment,
  postId,
  currentUser
}: CommentItemProps) {
  const { addReply, updateComment, deleteComment, toggleCommentLike, toggleReplyLike, isCommentLiked, isReplyLiked } = usePostStore();
  const commentLiked = isCommentLiked(comment.id);
  const [isReplying, setIsReplying] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [replyContent, setReplyContent] = useState('');
  const [editContent, setEditContent] = useState(comment.content);

  const handleReply = () => {
    if (!replyContent.trim()) {
      toast.error('Reply cannot be empty');
      return;
    }
    addReply(postId, comment.id, replyContent, currentUser);
    setReplyContent('');
    setIsReplying(false);
    toast.success('Reply added');
  };

  const handleEdit = () => {
    if (!editContent.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }
    updateComment(postId, comment.id, editContent);
    setIsEditing(false);
    toast.success('Comment updated');
  };

  const handleDelete = () => {
    if (comment.replies && comment.replies.length > 0) {
      toast.error('Cannot delete comment with replies');
      return;
    }
    deleteComment(postId, comment.id);
    toast.success('Comment deleted');
  };

  const handleLike = () => {
    toggleCommentLike(postId, comment.id);
  };

  const handleReplyLike = (replyId: string) => {
    toggleReplyLike(postId, comment.id, replyId);
  };

  return (
    <div className='space-y-4'>
      <div className='flex gap-4'>
        <Avatar className='size-11 border-2 border-border mt-1 shadow-sm'>
          <AvatarImage src={comment.author.avatarUrl} />
          <AvatarFallback>{comment.author.fullName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className='flex-1 space-y-2.5'>
          {isEditing ? (
            <div className='space-y-2'>
              <Textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className='min-h-[80px] rounded-2xl'
              />
              <div className='flex gap-2'>
                <Button size='sm' onClick={handleEdit} className='rounded-xl'>
                  Save
                </Button>
                <Button size='sm' variant='outline' onClick={() => {
                  setIsEditing(false);
                  setEditContent(comment.content);
                }} className='rounded-xl'>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <div className='bg-muted/30 rounded-[22px] p-5 border border-border/60 shadow-xs'>
              <div className='flex items-center justify-between mb-1.5'>
                <span className='text-sm font-black text-foreground'>
                  {comment.author.fullName}
                </span>
                <div className='flex items-center gap-2'>
                  <span className='text-[10px] text-muted-foreground font-medium'>
                    {safeFormatDate(comment.createdAt, 'MMM d, HH:mm')}
                  </span>
                  <Button
                    size='icon'
                    variant='ghost'
                    className='size-6 rounded-lg'
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit2 className='size-3' />
                  </Button>
                  <Button
                    size='icon'
                    variant='ghost'
                    className='size-6 rounded-lg text-destructive hover:text-destructive'
                    onClick={handleDelete}
                  >
                    <Trash2 className='size-3' />
                  </Button>
                </div>
              </div>
              <p className='text-[15px] leading-relaxed text-foreground/90 font-medium'>
                {comment.content}
              </p>
            </div>
          )}

          <div className='flex items-center gap-5 pl-3'>
            <button
              onClick={handleLike}
              className={cn(
                'flex items-center gap-2 text-[12px] font-bold transition-colors',
                commentLiked
                  ? 'text-pink-600'
                  : 'text-muted-foreground hover:text-pink-500'
              )}
            >
              <Heart className={cn('size-3.5', commentLiked && 'fill-current')} />
              {comment.likeCount}
            </button>
            {comment.reportCount > 0 && (
              <Badge variant='destructive' className='text-[9px] h-4.5 rounded-full px-2 font-black'>
                {comment.reportCount} Reports
              </Badge>
            )}
            <button
              onClick={() => setIsReplying(!isReplying)}
              className='text-[12px] text-muted-foreground hover:text-primary font-bold hover:underline transition-all'
            >
              {isReplying ? 'Cancel Reply' : 'Reply'}
            </button>
          </div>

          {isReplying && (
            <div className='flex gap-2 mt-3'>
              <Input
                placeholder='Write a reply...'
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                className='rounded-xl'
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleReply();
                  }
                }}
              />
              <Button size='icon' onClick={handleReply} className='rounded-xl shrink-0'>
                <Send className='size-4' />
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <div className='pl-16 space-y-4'>
          {comment.replies.map(reply => (
            <ReplyItem
              key={reply.id}
              reply={reply}
              postId={postId}
              commentId={comment.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
