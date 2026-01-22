'use client';

import { useState } from 'react';

import { X } from 'lucide-react';

import Image from '@/components/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function MobileOpenAppDialog() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <>
      <div
        className={cn(
          'animate-in fade-in-0 bg-black/50 duration-100 supports-backdrop-filter:backdrop-blur-sm fixed inset-0 isolate z-50'
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* Dialog Content */}
      <div
        className={cn(
          'animate-in fade-in-0 zoom-in-95 fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 outline-none p-4'
        )}
      >
        <div className='overflow-hidden rounded-[40px] bg-white shadow-2xl'>
          <div className='relative h-[200px] overflow-hidden bg-[#007135]'>
            <button
              className='absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30'
              aria-label='Close dialog'
              onClick={() => setIsOpen(false)}
            >
              <X className='h-6 w-6' />
            </button>

            <div className='absolute bottom-[-48px] left-6 h-[250px] w-[200px]'>
              <Image
                internalAsset
                src='/dialog-mobile-logo.png'
                alt='Green Passport Logo'
                width={200}
                height={250}
                className='h-full w-full object-contain'
              />
            </div>
          </div>

          <div className='flex min-h-[280px] flex-col items-start justify-center gap-4 bg-white px-8 py-10 z-10'>
            <p className='text-3xl font-bold text-gray-900'>See this post in app</p>

            <p className='text-xl text-gray-600 leading-relaxed'>
              Use the app to view all comments and discover more posts.
            </p>

            <Button
              size='lg'
              className='w-full bg-[#007135] text-white hover:bg-[#005a2a] font-semibold rounded-full'
              onClick={() => {
                console.log('Open App clicked');
              }}
            >
              Open App
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
