import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils/tw';

interface PostSkeletonProps {
  className?: string;
}

export function PostSkeleton({ className }: PostSkeletonProps) {
  return (
    <div className={cn('rounded-lg bg-white shadow-sm p-6', className)}>
      <Skeleton className='h-[400px] w-full rounded-lg' />
    </div>
  );
}
