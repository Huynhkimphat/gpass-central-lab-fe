import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import { X } from 'lucide-react';

import Image from '@/components/image';
import { cn } from '@/lib/utils';

interface DownloadAppDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DownloadAppDialog({ open, onOpenChange }: DownloadAppDialogProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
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
          <div className='rounded-xl bg-white shadow-2xl'>
            <div className='relative px-6 py-4'>
              <DialogPrimitive.Title className='text-3xl font-bold text-gray-900 pr-8'>
                See this post in app
              </DialogPrimitive.Title>
              <DialogPrimitive.Close
                className='absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-gray-900 font-bold transition-colors hover:bg-gray-100'
                aria-label='Close dialog'
              >
                <X className='h-5 w-5' />
              </DialogPrimitive.Close>
            </div>

            <div className='flex flex-col gap-6 px-6 py-6'>
              <div className='flex justify-center'>
                <div className='relative h-48 w-48'>
                  <Image
                    internalAsset
                    src='/qr-app.png'
                    alt='QR Code to download Green Passport app'
                    width={192}
                    height={192}
                    className='h-full w-full object-contain'
                  />
                </div>
              </div>

              <p className='text-center text-xl text-gray-600'>
                Scan the QR code to continue in Green Passport application.
              </p>

              <div className='relative flex items-center'>
                <div className='flex-grow border-t border-gray-300'></div>
                <span className='mx-4 flex-shrink text-xl text-gray-500'>Or</span>
                <div className='flex-grow border-t border-gray-300'></div>
              </div>

              <p className='text-center text-xl text-gray-700'>
                Give Green Passport app a go for a complete experience
              </p>

              <div className='flex flex-col gap-3 flex-row justify-center align-center'>
                <a
                  href='https://play.google.com/store'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='transition-opacity hover:opacity-80'
                >
                  <Image
                    internalAsset
                    src='/google-play-logo.png'
                    alt='Get it on Google Play'
                    width={135}
                    height={40}
                    className='h-10 w-auto'
                  />
                </a>

                <a
                  href='https://apps.apple.com'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='transition-opacity hover:opacity-80'
                >
                  <Image
                    internalAsset
                    src='/apple-store-logo.png'
                    alt='Download on the App Store'
                    width={135}
                    height={40}
                    className='h-10 w-auto'
                  />
                </a>
              </div>
            </div>
          </div>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
