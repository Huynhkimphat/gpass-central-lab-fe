import { Skeleton } from '@/components/ui/skeleton';

export function ApplicationHeaderSkeleton() {
  return (
    <div className='inline-flex items-center gap-4'>
      <Skeleton className='h-8 w-32' />

      <div className='ml-auto'>
        <Skeleton className='h-8 w-32' />
      </div>
    </div>
  );
}
