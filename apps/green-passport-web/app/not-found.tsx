import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className='container mx-auto px-4 py-8 md:px-6 md:py-12'>
      <div className='mx-auto max-w-2xl'>
        <div className='rounded-lg bg-white p-8 shadow-sm text-center'>
          <h2 className='text-2xl font-bold text-gray-900 mb-4'>Post Not Found</h2>
          <p className='text-gray-600 mb-6'>
            The post you're looking for doesn't exist or has been removed.
          </p>
          <div className='flex gap-4 justify-center'>
            <Button render={<Link href={'/' as any} />} variant='default'>
              Go to Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
