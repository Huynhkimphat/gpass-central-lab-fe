import { Skeleton } from '@/components/ui/skeleton';
import CommentListSkeleton from '@/features/application-detail/_components/comments/comment-list-skeleton';

export default function ApplicationDetailLoading() {
  return (
    <div className='grid grid-cols-1 lg:grid-cols-10 gap-6'>
      {/* Left column skeleton - 70% */}
      <div className='lg:col-span-7'>
        <Skeleton className='h-[30vh] w-full rounded-lg' />
        <CommentListSkeleton />
      </div>

      {/* Right column skeleton - 30% */}
      <div className='lg:col-span-3'>
        <Skeleton className='h-[300px] w-full rounded-lg' />
      </div>
    </div>
  );
}
