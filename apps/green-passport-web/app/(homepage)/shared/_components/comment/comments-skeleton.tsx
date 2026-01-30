import { Skeleton } from '@dt/base-ui/components/skeleton';

import { cn } from '@/lib/utils/tw';

interface CommentsSkeletonProps {
  className?: string;
}

export function CommentsSkeleton({ className }: CommentsSkeletonProps) {
  return (
    <div className={cn('rounded-lg bg-white shadow-sm p-6', className)}>
      <Skeleton className='h-[300px] w-full rounded-lg' />
    </div>
  );
}
