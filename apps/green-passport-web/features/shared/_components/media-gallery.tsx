'use client';

import Image from '@/components/image';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

import { type Media } from '../types';
import { getMediaUrl, isImage, isVideo } from '../utils';
import { useDownloadAppDialog } from './download-app-dialog-provider';

interface MediaGalleryProps {
  media: Media[];
  className?: string;
}

export function MediaGallery({ media, className }: MediaGalleryProps) {
  const { openDialog } = useDownloadAppDialog();

  if (!media || media.length === 0) {
    return null;
  }

  const mediaCount = media.length;

  return (
    <div className={cn('px-4 pb-4', className)}>
      <div className='hidden md:block'>
        <div className='flex flex-wrap gap-2'>
          {media.map((item) => {
            const mediaUrl = getMediaUrl(item);

            if (!mediaUrl) {
              return null;
            }

            return (
              <Button
                key={item.id}
                onClick={openDialog}
                className={cn(
                  'relative overflow-hidden rounded-lg transition-opacity hover:opacity-90',
                  mediaCount === 1 && 'w-full',
                  mediaCount === 2 && 'w-[calc(50%-0.25rem)]',
                  mediaCount >= 3 && 'w-[calc(33.333%-0.375rem)]'
                )}
              >
                {isVideo(item) ? (
                  <video
                    src={mediaUrl}
                    className='h-auto w-full object-cover'
                    preload='metadata'
                    playsInline
                    muted
                  >
                    <source src={mediaUrl} type={item.mimeType} />
                  </video>
                ) : isImage(item) ? (
                  <Image
                    noHost
                    src={mediaUrl}
                    alt={item.name || `Media ${media.indexOf(item) + 1}`}
                    width={400}
                    height={300}
                    className='h-auto w-full object-cover'
                  />
                ) : null}
              </Button>
            );
          })}
        </div>
      </div>

      <div className='md:hidden'>
        {mediaCount <= 2 ? (
          <div className='flex flex-wrap gap-2'>
            {media.map((item) => {
              const mediaUrl = getMediaUrl(item);

              if (!mediaUrl) {
                return null;
              }

              return (
                <Button
                  key={item.id}
                  onClick={openDialog}
                  className={cn(
                    'relative overflow-hidden rounded-lg transition-opacity hover:opacity-90',
                    mediaCount === 1 && 'w-full',
                    mediaCount === 2 && 'w-[calc(50%-0.25rem)]'
                  )}
                >
                  {isVideo(item) ? (
                    <video
                      src={mediaUrl}
                      className='h-auto w-full object-cover'
                      preload='metadata'
                      playsInline
                      muted
                    >
                      <source src={mediaUrl} type={item.mimeType} />
                    </video>
                  ) : isImage(item) ? (
                    <Image
                      noHost
                      src={mediaUrl}
                      alt={item.name || `Media ${media.indexOf(item) + 1}`}
                      width={400}
                      height={300}
                      className='h-auto w-full object-cover'
                    />
                  ) : null}
                </Button>
              );
            })}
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
              {media.map((item) => {
                const mediaUrl = getMediaUrl(item);

                if (!mediaUrl) {
                  return null;
                }

                return (
                  <CarouselItem key={item.id} className='basis-[40%] pl-2'>
                    <Button
                      onClick={openDialog}
                      className='relative overflow-hidden rounded-lg transition-opacity hover:opacity-90 w-full'
                    >
                      {isVideo(item) ? (
                        <video
                          src={mediaUrl}
                          className='h-auto w-full object-cover'
                          preload='metadata'
                          playsInline
                          muted
                        >
                          <source src={mediaUrl} type={item.mimeType} />
                        </video>
                      ) : isImage(item) ? (
                        <Image
                          noHost
                          src={mediaUrl}
                          alt={item.name || `Media ${media.indexOf(item) + 1}`}
                          width={400}
                          height={300}
                          className='h-auto w-full object-cover'
                        />
                      ) : null}
                    </Button>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
          </Carousel>
        )}
      </div>
    </div>
  );
}
