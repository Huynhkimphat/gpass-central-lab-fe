'use client';

import { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Loader2, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePostStore } from '../../_lib/store';
import { PostHeader } from './post-header';
import { PostContentCard } from './post-content-card';
import { PostCommentsCard } from './post-comments-card';
import { PostModerationCard } from './post-moderation-card';
import { PostStatsCard } from './post-stats-card';
import { PostHistoryCard } from './post-history-card';
import { PostActivityLogCard } from './post-activity-log-card';
import { PostReportsTable } from './post-reports-table';
import { PostFormDialog } from '../../_components/post-form-dialog';
import { PostStatus } from '../../_lib/type';
import { toast } from 'sonner';
import { Route } from 'next';
import { ROUTES } from '@/lib/routes';

const COMMENTS_PER_PAGE = 5;

export function PostDetailClient() {
  const { id } = useParams() as { id: string };
  const { getPostById, updatePost, deletePost, isLoading } = usePostStore();
  const post = getPostById(id);
  const router = useRouter();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(COMMENTS_PER_PAGE);

  const visibleComments = useMemo(() => {
    if (!post?.comments) return [];
    return post.comments.slice(0, visibleCount);
  }, [post?.comments, visibleCount]);

  const actualCommentCount = useMemo(() => {
    if (!post?.comments) return 0;
    return post.comments.reduce((total, comment) => {
      return total + 1 + (comment.replies?.length || 0);
    }, 0);
  }, [post?.comments]);

  if (isLoading) {
    return (
      <div className='flex flex-col items-center justify-center min-h-[400px] gap-4'>
        <Loader2 className='w-8 h-8 text-primary animate-spin' />
        <p className='text-muted-foreground animate-pulse'>Loading post details...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className='p-8 text-center space-y-4'>
        <FileText className='w-12 h-12 text-muted-foreground mx-auto opacity-20' />
        <p className='text-muted-foreground'>Post not found or has been removed.</p>
        <Button variant='outline' onClick={() => router.push(ROUTES.POST.LIST as any)}>
          Back to list
        </Button>
      </div>
    );
  }

  const handleToggleStatus = () => {
    const newStatus = post.status === PostStatus.ACTIVE ? PostStatus.HIDDEN : PostStatus.ACTIVE;
    updatePost(post.id, { status: newStatus });
    toast.success(`Post status updated to ${newStatus}`);
  };

  const handleDelete = () => {
    deletePost(post.id);
    toast.success('Post removed');
    router.push(ROUTES.POST.LIST as any);
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + COMMENTS_PER_PAGE);
  };

  return (
    <div className='space-y-6 max-w-[1440px] w-full mx-auto'>
      <PostHeader
        post={post}
        onEdit={() => setIsEditOpen(true)}
        onDelete={handleDelete}
      />

      <div className='grid grid-cols-12 gap-6'>
        {/* Left Column - Main Content */}
        <div className='col-span-12 lg:col-span-8 space-y-6'>
          <PostContentCard post={post} actualCommentCount={actualCommentCount} />

          <PostCommentsCard
            post={post}
            actualCommentCount={actualCommentCount}
            visibleComments={visibleComments}
            visibleCount={visibleCount}
            onLoadMore={handleLoadMore}
          />

          <PostReportsTable postId={post.id} />
        </div>

        {/* Right Column - Sidebar */}
        <div className='col-span-12 lg:col-span-4 space-y-6'>
          <PostModerationCard
            post={post}
            onToggleStatus={handleToggleStatus}
          />

          <PostStatsCard
            post={post}
            actualCommentCount={actualCommentCount}
          />

          <PostHistoryCard post={post} />
        </div>

        {/* Activity Log - Full Width */}
        <div className='col-span-12'>
          <PostActivityLogCard post={post} />
        </div>
      </div>

      <PostFormDialog
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
        post={post}
        onSuccess={() => toast.success('Post content successfully updated')}
      />
    </div>
  );
}
