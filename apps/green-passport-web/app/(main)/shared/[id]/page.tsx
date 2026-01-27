import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { AppPromotion } from '@/features/shared/_components/app-promotion';
import { CommentsSkeleton } from '@/features/shared/_components/comment/comments-skeleton';
import { Comments } from '@/features/shared/_components/comments';
import { DownloadAppDialogProvider } from '@/features/shared/_components/download-app-dialog-provider';
import { PostFooter } from '@/features/shared/_components/post/post-footer';
import { Post } from '@/features/shared/_components/post/post-layout';
import { Comment, Post as PostType } from '@/features/shared/types';
import { isMobileDevice } from '@/lib/device-detection';

import { getCommentsByPostId } from '../actions/comment';
import { getPostContentById } from '../actions/post';

interface SharedPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function CommentsContent({
  commentsPromise,
}: {
  commentsPromise: Promise<Comment[]>;
}) {
  let comments: Comment[];

  try {
    comments = await commentsPromise;
  } catch (error) {
    console.error('Error fetching comments:', error);
    comments = [];
  }

  return <Comments comments={comments} />;
}

export default async function SharedPage({ params }: SharedPageProps) {
  const paramsPromise = params;
  const isMobilePromise = isMobileDevice();

  const { id } = await paramsPromise;

  const [postResult, isMobileResult] = await Promise.allSettled([
    getPostContentById(id),
    isMobilePromise,
  ]);

  let post: PostType;
  if (postResult.status === 'rejected') {
    console.error('Error fetching post:', postResult.reason);
    notFound();
  }

  post = postResult.value;
  if (!post) {
    notFound();
  }

  const isMobile = isMobileResult.status === 'fulfilled' ? isMobileResult.value : false;

  const commentsPromise = getCommentsByPostId(id);

  return (
    <div className='container mx-auto px-4 py-8 md:px-6 md:py-12'>
      <div className='mx-auto max-w-7xl'>
        <DownloadAppDialogProvider isMobile={isMobile}>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-12'>
            <div className='md:col-span-8 space-y-4'>
              <div className='bg-white rounded-lg'>
                <Post post={post} />

                <Suspense fallback={<CommentsSkeleton />}>
                  <CommentsContent commentsPromise={commentsPromise} />
                </Suspense>
              </div>
              <PostFooter />
            </div>

            <div className='md:col-span-4'>
              <AppPromotion />
            </div>
          </div>
        </DownloadAppDialogProvider>
      </div>
    </div>
  );
}
