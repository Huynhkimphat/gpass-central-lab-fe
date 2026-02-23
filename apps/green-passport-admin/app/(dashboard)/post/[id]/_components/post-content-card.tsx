'use client';

import { format } from 'date-fns';
import { Info, Heart, MessageSquare, Share2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PostData } from '../../_lib/type';
import { usePostStore } from '../../_lib/store';
import { cn } from '@/lib/utils';

interface PostContentCardProps {
  post: PostData;
  actualCommentCount: number;
}

const safeFormatDate = (dateString: string | undefined, formatStr: string = 'PPP p') => {
  if (!dateString) return 'N/A';
  try {
    return format(new Date(dateString), formatStr);
  } catch (e) {
    return 'N/A';
  }
};

export function PostContentCard({ post, actualCommentCount }: PostContentCardProps) {
  const { togglePostLike, isPostLiked } = usePostStore();
  const liked = isPostLiked(post.id);

  const handleLike = () => {
    togglePostLike(post.id);
  };

  return (
    <Card className='shadow-sm border-border rounded-[20px] overflow-hidden'>
      <CardHeader className='bg-muted/5 border-b py-4'>
        <CardTitle className='text-base font-semibold flex items-center gap-2'>
          <Info className='w-4 h-4 text-primary' />
          Post Content
        </CardTitle>
      </CardHeader>
      <CardContent className='pt-6 space-y-6'>
        <div className='flex items-start gap-4'>
          <Avatar className='size-12 border border-border'>
            <AvatarImage src={post.author.avatarUrl} />
            <AvatarFallback>{post.author.fullName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className='flex-1 space-y-1'>
            <div className='flex items-center justify-between'>
              <h4 className='font-bold text-foreground text-base'>
                {post.author.fullName}
              </h4>
              <Badge variant='outline' className='rounded-full text-[10px] uppercase tracking-wider font-bold bg-muted/20'>
                {post.location.name}
              </Badge>
            </div>
            <p className='text-muted-foreground text-xs font-light'>
              {safeFormatDate(post.createdAt)}
            </p>
          </div>
        </div>

        <p className='text-[17px] leading-relaxed whitespace-pre-wrap text-foreground font-medium'>
          {post.content}
        </p>

        <Separator />

        <div className='flex items-center gap-8 pt-2'>
          <button
            onClick={handleLike}
            className='flex items-center gap-2.5 hover:opacity-80 transition-opacity group'
          >
            <div className={cn(
              'p-2 rounded-full transition-colors',
              liked
                ? 'bg-pink-100 text-pink-600'
                : 'bg-muted/30 text-muted-foreground group-hover:bg-pink-50 group-hover:text-pink-500'
            )}>
              <Heart className={cn('size-4', liked && 'fill-current')} />
            </div>
            <span className='font-bold text-base'>{post.likeCount}</span>
            <span className='text-xs text-muted-foreground'>Likes</span>
          </button>
          <div className='flex items-center gap-2.5'>
            <div className='p-2 rounded-full bg-blue-50 text-blue-500'>
              <MessageSquare className='size-4' />
            </div>
            <span className='font-bold text-base'>{actualCommentCount}</span>
            <span className='text-xs text-muted-foreground'>Comments</span>
          </div>
          <div className='flex items-center gap-2.5'>
            <div className='p-2 rounded-full bg-green-50 text-green-500'>
              <Share2 className='size-4' />
            </div>
            <span className='font-bold text-base'>{post.shareCount}</span>
            <span className='text-xs text-muted-foreground'>Shares</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
