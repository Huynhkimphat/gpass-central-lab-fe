import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ApplicationNotFound() {
  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-[#f8fafc] bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] bg-size-[20px_20px] p-4'>
      <Card className='max-w-md w-full border-none shadow-2xl bg-white/90 backdrop-blur-md'>
        <CardContent className='pt-12 pb-8 px-6 text-center space-y-6'>
          <div className='relative mx-auto w-24 h-24 rounded-full bg-red-50 flex items-center justify-center'>
            <div className='absolute inset-0 rounded-full border-4 border-red-100 animate-ping opacity-25'></div>
            <svg
              className='w-12 h-12 text-red-500'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
              />
            </svg>
          </div>

          <div className='space-y-2'>
            <h1 className='text-2xl font-bold text-slate-900'>Application Not Found</h1>
            <p className='text-slate-500'>
              The application link you followed may be invalid or has expired. Please
              check the link and try again.
            </p>
          </div>

          <div className='pt-4'>
            <Button
              render={<Link href='/auth/login'>Go to Login</Link>}
              className='w-full'
              size='lg'
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
