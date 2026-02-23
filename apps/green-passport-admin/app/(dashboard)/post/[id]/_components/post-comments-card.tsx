'use client';

import { useState } from 'react';
import { MessageSquare, ChevronDown, Send } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PostData, CommentData } from '../../_lib/type';
import { usePostStore } from '../../_lib/store';
import { toast } from 'sonner';
import { CommentItem } from './comment-item';

interface PostCommentsCardProps {
  post: PostData;
  actualCommentCount: number;
  visibleComments: CommentData[];
  visibleCount: number;
  onLoadMore: () => void;
}

// CommentItem and ReplyItem moved to separate files


export function PostCommentsCard({
  post,
  actualCommentCount,
  visibleComments,
  visibleCount,
  onLoadMore
}: PostCommentsCardProps) {
  const { addComment, users } = usePostStore();
  const [newComment, setNewComment] = useState('');

  // Use first user as current user (in real app, get from auth)
  const currentUser = users[0] || {
    id: 'admin',
    fullName: 'Admin User',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin'
  };

  const handleAddComment = () => {
    if (!newComment.trim()) {
      toast.error('Comment cannot be empty');
      return;
    }
    addComment(post.id, newComment, currentUser);
    setNewComment('');
    toast.success('Comment added');
  };

  return (
    <Card className='shadow-sm border-border rounded-[20px] overflow-hidden'>
      <CardHeader className='bg-muted/5 border-b py-4'>
        <CardTitle className='text-base font-semibold flex items-center gap-2'>
          <MessageSquare className='w-4 h-4 text-primary' />
          Community Comments ({actualCommentCount})
        </CardTitle>
      </CardHeader>
      <CardContent className='pt-6 space-y-6'>
        {/* Add Comment */}
        <div className='flex gap-3'>
          <Avatar className='size-10 border border-border'>
            <AvatarImage src={currentUser.avatarUrl} />
            <AvatarFallback>{currentUser.fullName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className='flex-1 flex gap-2'>
            <Input
              placeholder='Write a comment...'
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className='rounded-xl'
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleAddComment();
                }
              }}
            />
            <Button onClick={handleAddComment} className='rounded-xl gap-2'>
              <Send className='size-4' />
              Post
            </Button>
          </div>
        </div>

        {/* Comments List */}
        {post.comments && post.comments.length > 0 ? (
          <div className='space-y-6'>
            {visibleComments.map((comment) => (
              <CommentItem
                key={comment.id}
                comment={comment}
                postId={post.id}
                currentUser={currentUser}
              />
            ))}

            {visibleCount < post.comments.length && (
              <div className='flex justify-center pt-2'>
                <Button
                  variant='ghost'
                  className='text-primary hover:text-primary hover:bg-primary/5 rounded-xl gap-2 text-sm font-semibold'
                  onClick={onLoadMore}
                >
                  Load More Comments
                  <ChevronDown className='size-4' />
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className='py-12 text-center'>
            <MessageSquare className='w-12 h-12 text-muted-foreground mx-auto opacity-10 mb-2' />
            <p className='text-muted-foreground text-sm'>No comments on this post yet.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
