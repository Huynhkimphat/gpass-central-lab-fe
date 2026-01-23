import { Skeleton } from '@/components/ui/skeleton';

/**
 * Loading fallback for main content area (used inside main layout Suspense)
 * Shows skeleton for the content area while page is compiling/loading
 */
export function MainContentFallback() {
  return (
    <div className='flex-1 space-y-4 animate-in fade-in-50 duration-300'>
      {/* Summary cards row */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className='p-4 border rounded-lg space-y-2 bg-background'>
            <Skeleton className='h-4 w-24' />
            <Skeleton className='h-8 w-16' />
            <Skeleton className='h-20 w-full' />
          </div>
        ))}
      </div>

      {/* Table skeleton */}
      <div className='border rounded-lg p-4 space-y-3 flex-1 bg-background'>
        <div className='flex gap-2'>
          <Skeleton className='h-9 w-48' />
          <Skeleton className='h-9 w-32' />
        </div>
        <div className='space-y-2'>
          <Skeleton className='h-10 w-full' />
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className='h-12 w-full' />
          ))}
        </div>
      </div>
    </div>
  );
}

export function RootLoadingFallback() {
  return (
    <div className='flex h-screen w-screen bg-sidebar'>
      {/* Sidebar skeleton */}
      <div className='w-64 border-r bg-sidebar flex flex-col p-2 gap-2'>
        {/* Sidebar header */}
        <div className='flex items-center gap-2 p-2'>
          <Skeleton className='h-8 w-8 rounded-lg' />
          <div className='flex-1 space-y-1'>
            <Skeleton className='h-4 w-24' />
            <Skeleton className='h-3 w-16' />
          </div>
        </div>
        {/* Sidebar menu items */}
        <div className='flex-1 space-y-1 mt-4'>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className='flex items-center gap-3 p-2'>
              <Skeleton className='h-5 w-5 rounded' />
              <Skeleton className='h-4 w-28' />
            </div>
          ))}
        </div>
        {/* Sidebar footer */}
        <div className='flex items-center gap-2 p-2 mt-auto'>
          <Skeleton className='h-8 w-8 rounded-full' />
          <div className='flex-1 space-y-1'>
            <Skeleton className='h-4 w-20' />
            <Skeleton className='h-3 w-24' />
          </div>
        </div>
      </div>

      <MainContentFallback />
    </div>
  );
}
