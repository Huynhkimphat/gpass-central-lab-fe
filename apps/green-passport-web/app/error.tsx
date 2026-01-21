'use client';

import { useEffect } from 'react';

import { Button } from '@/components/ui/button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Shared page error:', error);
  }, [error]);

  return (
    <div className='container mx-auto px-4 py-8 md:px-6 md:py-12'>
      <div className='mx-auto max-w-2xl'>
        <div className='rounded-lg bg-white p-8 shadow-sm text-center'>
          <h2 className='text-2xl font-bold text-gray-900 mb-4'>
            Something went wrong!
          </h2>
          <p className='text-gray-600 mb-6'>
            We encountered an error while loading this post. Please try again.
          </p>
          <div className='flex gap-4 justify-center'>
            <Button onClick={() => reset()} variant='default'>
              Try again
            </Button>
            <Button onClick={() => window.history.back()} variant='outline'>
              Go back
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

