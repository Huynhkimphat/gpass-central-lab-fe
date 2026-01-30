import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function InvoiceDetailLoading() {
  return (
    <div className='flex flex-col h-full gap-6'>
      {/* Header */}
      <div className='flex items-center gap-4'>
        <Skeleton className='h-10 w-10 rounded-md' />
        <div className='space-y-2'>
          <Skeleton className='h-7 w-48' />
          <Skeleton className='h-4 w-64' />
        </div>
      </div>

      {/* Content */}
      <div className='flex-1 flex items-start justify-center pt-8'>
        <Card className='w-full max-w-2xl'>
          <CardHeader className='pb-4'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-3'>
                <Skeleton className='h-12 w-12 rounded-full' />
                <div className='space-y-2'>
                  <Skeleton className='h-6 w-24' />
                  <Skeleton className='h-4 w-32' />
                </div>
              </div>
              <Skeleton className='h-7 w-16 rounded-full' />
            </div>
          </CardHeader>

          <CardContent className='space-y-6'>
            {/* Amount */}
            <div className='bg-muted/50 rounded-lg p-4 space-y-2'>
              <Skeleton className='h-4 w-24' />
              <Skeleton className='h-10 w-40' />
            </div>

            {/* Info Grid */}
            <div className='grid grid-cols-2 gap-4'>
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className='flex items-start gap-3'>
                  <Skeleton className='h-8 w-8 rounded-md' />
                  <div className='space-y-2'>
                    <Skeleton className='h-3 w-20' />
                    <Skeleton className='h-4 w-28' />
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className='flex gap-3 pt-2'>
              <Skeleton className='h-10 flex-1' />
              <Skeleton className='h-10 flex-1' />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
