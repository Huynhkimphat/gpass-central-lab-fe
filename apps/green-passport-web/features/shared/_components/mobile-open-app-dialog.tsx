'use client';

import { useEffect, useState } from 'react';

import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { X } from 'lucide-react';

import Image from '@/components/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function MobileOpenAppDialog() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={setIsOpen}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop
          className={cn(
            'data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 bg-black/50 duration-100 supports-backdrop-filter:backdrop-blur-sm fixed inset-0 isolate z-50'
          )}
        />
        <DialogPrimitive.Popup
          className={cn(
            'data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 outline-none p-4'
          )}
        >
          <div className='overflow-hidden rounded-[40px] bg-white shadow-2xl'>
            <div className='relative h-[200px] overflow-hidden bg-[#007135]'>
              <DialogPrimitive.Close
                className='absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30'
                aria-label='Close dialog'
              >
                <X className='h-6 w-6' />
              </DialogPrimitive.Close>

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
                  // Placeholder - no action
                  console.log('Open App clicked');
                }}
              >
                Open App
              </Button>
            </div>
          </div>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
