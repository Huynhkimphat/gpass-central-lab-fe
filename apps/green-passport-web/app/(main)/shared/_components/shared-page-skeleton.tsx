import { Skeleton } from '@dt/base-ui/components/skeleton';

import { CommentsSkeleton } from './comment/comments-skeleton';
import { PostSkeleton } from './post/post-skeleton';

export function SharedPageSkeleton() {
  return (
    <div className='grid grid-cols-1 gap-6 md:grid-cols-12'>
      <div className='space-y-6 md:col-span-8'>
        <PostSkeleton />
        <CommentsSkeleton />
      </div>

      <div className='md:col-span-4'>
        <div className='sticky top-20 rounded-lg bg-white p-6 shadow-sm hidden md:block'>
          <div className='space-y-4'>
            <Skeleton className='h-6 w-3/4' />
            <div className='space-y-2'>
              <Skeleton className='h-4 w-full' />
              <Skeleton className='h-4 w-5/6' />
            </div>
            <div className='flex justify-center pt-2'>
              <Skeleton className='h-48 w-48 rounded-lg' />
            </div>
            <div className='flex justify-center'>
              <Skeleton className='h-3 w-2/3' />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
