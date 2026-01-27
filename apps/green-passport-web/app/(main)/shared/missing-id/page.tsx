import Link from 'next/link';

import { Button } from '@dt/base-ui/components/button';

export default function MissingShareIdPage() {
  return (
    <div className='container mx-auto px-4 py-8 md:px-6 md:py-12'>
      <div className='mx-auto max-w-2xl'>
        <div className='rounded-lg bg-white p-8 shadow-sm text-center'>
          <h2 className='text-2xl font-bold text-gray-900 mb-4'>Share ID Required</h2>
          <p className='text-gray-600 mb-6'>
            Please provide a valid share ID to view the post. The URL should be in the
            format:
            <code className='block mt-2 p-2 bg-gray-100 rounded text-sm'>
              /shared/[post-id]
            </code>
          </p>
          <div className='flex gap-4 justify-center'>
            <Button variant='default'>
              <Link href={'/' as any}>Go to Home</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
