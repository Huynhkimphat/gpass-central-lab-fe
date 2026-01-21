import Image from '@/components/image';
import { cn } from '@/lib/utils';

interface AppPromotionProps {
  className?: string;
}

export function AppPromotion({ className }: AppPromotionProps) {
  return (
    <div
      className={cn(
        'sticky top-20 rounded-lg bg-white shadow-sm p-6',
        'hidden md:block',
        className
      )}
    >
      <div className='space-y-4'>
        <h3 className='text-lg font-bold text-gray-900'>See this post in the app</h3>

        <p className='text-base text-gray-600 leading-relaxed'>
          Use the app to view all comments and discover more posts.
        </p>

        <div className='flex justify-center pt-2'>
          <div className='relative h-48 w-48'>
            <Image
              internalAsset
              src='/qr-app.png'
              alt='Download app QR code'
              width={192}
              height={192}
              className='h-full w-full object-contain'
            />
          </div>
        </div>

        <p className='text-center text-base text-gray-500'>
          Scan the QR code to download the app
        </p>
      </div>
    </div>
  );
}
