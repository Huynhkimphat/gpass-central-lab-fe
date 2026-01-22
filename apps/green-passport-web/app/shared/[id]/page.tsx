import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { AppPromotion } from '@/features/shared/_components/app-promotion';
import { CommentsSkeleton } from '@/features/shared/_components/comment/comments-skeleton';
import { Comments } from '@/features/shared/_components/comments';
import { DownloadAppDialogProvider } from '@/features/shared/_components/download-app-dialog-provider';
import { PostFooter } from '@/features/shared/_components/post/post-footer';
import { Post } from '@/features/shared/_components/post/post-layout';
import { PostSkeleton } from '@/features/shared/_components/post/post-skeleton';
import { Comment, Post as PostType } from '@/features/shared/types';
import { isMobileDevice } from '@/lib/device-detection';

import { getCommentsByPostId } from '../actions/comment';
import { getPostContentById } from '../actions/post';

interface SharedPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function PostContent({ postPromise }: { postPromise: Promise<PostType> }) {
  let post: PostType;

  try {
    post = await postPromise;
  } catch (error) {
    console.error('Error fetching post:', error);
    notFound();
  }

  if (!post) {
    notFound();
  }

  return <Post post={post} />;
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
  const { id } = await params;

  const isMobile = await isMobileDevice();

  const postPromise = getPostContentById(id);
  const commentsPromise = getCommentsByPostId(id);

  return (
    <div className='container mx-auto px-4 py-8 md:px-6 md:py-12'>
      <div className='mx-auto max-w-7xl'>
        <DownloadAppDialogProvider isMobile={isMobile}>
          <div className='grid grid-cols-1 gap-6 md:grid-cols-12'>
            <div className='md:col-span-8 space-y-4'>
              <div className='bg-white rounded-lg'>
                <Suspense fallback={<PostSkeleton />}>
                  <PostContent postPromise={postPromise} />
                </Suspense>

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
