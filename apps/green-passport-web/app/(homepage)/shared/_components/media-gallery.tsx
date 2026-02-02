'use client';

import Image from 'next/image';

import { Button } from '@dt/base-ui/components/button';
import { Carousel, CarouselContent, CarouselItem } from '@dt/base-ui/components/carousel';
import { Play } from 'lucide-react';

import { cn } from '@/lib/utils/tw';

import { Media } from '../_lib/type';
import { getMediaUrl, isImage, isVideo } from '../_lib/utils';
import { useDownloadAppDialog } from './download-app-dialog-provider';

interface MediaGalleryProps {
  media: Media[];
  className?: string;
}

interface MediaItemProps {
  item: Media;
}

const MediaItem = ({ item }: MediaItemProps) => {
  const mediaUrl = getMediaUrl(item);

  if (!mediaUrl) {
    return null;
  }

  if (isVideo(item)) {
    return (
      <>
        <video
          src={`${mediaUrl}#t=0.01`}
          className='w-full h-full object-cover block rounded-xl'
          playsInline
          muted
        >
          <source src={mediaUrl} type={item.mimeType} />
        </video>
        <div className='absolute inset-0 flex items-center justify-center bg-black/20 rounded-lg'>
          <div className='w-12 h-12 rounded-full bg-white/90 flex items-center justify-center'>
            <Play className='w-6 h-6 text-gray-900 fill-gray-900' />
          </div>
        </div>
      </>
    );
  }

  if (isImage(item)) {
    return (
      <Image
        src={mediaUrl}
        alt={item.name || 'Media'}
        width={400}
        height={300}
        className='h-full w-full object-cover rounded-xl'
      />
    );
  }

  return null;
};

interface MediaButtonProps {
  item: Media;
  onClick: () => void;
  className?: string;
}

const MediaButton = ({ item, onClick, className }: MediaButtonProps) => {
  return (
    <Button
      onClick={onClick}
      className={cn(
        'relative overflow-hidden rounded-lg transition-opacity hover:opacity-90 p-0 h-auto aspect-[4/3]',
        className
      )}
    >
      <MediaItem item={item} />
    </Button>
  );
};

export function MediaGallery({ media, className }: MediaGalleryProps) {
  const { openDialog } = useDownloadAppDialog();

  if (!media || media.length === 0) {
    return null;
  }

  const mediaCount = media.length;

  const getMediaButtonClassName = (index?: number) => {
    if (index !== undefined) {
      return cn(
        mediaCount === 1 && 'w-full',
        mediaCount === 2 && 'w-[calc(50%-0.25rem)]',
        mediaCount >= 3 && 'w-[calc(33.333%-0.375rem)]'
      );
    }
    return cn(mediaCount === 1 && 'w-full', mediaCount === 2 && 'w-[calc(50%-0.25rem)]');
  };

  return (
    <div className={cn('px-4 pb-4', className)}>
      <div className='hidden md:block'>
        <div className='flex flex-wrap gap-2'>
          {media.map((item) => (
            <MediaButton
              key={item.id}
              item={item}
              onClick={openDialog}
              className={getMediaButtonClassName(media.indexOf(item))}
            />
          ))}
        </div>
      </div>

      <div className='md:hidden'>
        {mediaCount <= 2 ? (
          <div className='flex flex-wrap gap-2'>
            {media.map((item) => (
              <MediaButton
                key={item.id}
                item={item}
                onClick={openDialog}
                className={getMediaButtonClassName()}
              />
            ))}
          </div>
        ) : (
          <Carousel
            opts={{
              align: 'start',
              loop: false,
            }}
            className='w-full'
          >
            <CarouselContent className='-ml-2'>
              {media.map((item) => (
                <CarouselItem key={item.id} className='basis-[40%] pl-2'>
                  <MediaButton
                    item={item}
                    onClick={openDialog}
                    className='w-full min-h-[200px]'
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        )}
      </div>
    </div>
  );
}
