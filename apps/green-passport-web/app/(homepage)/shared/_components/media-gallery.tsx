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
                  'relative overflow-hidden rounded-lg transition-opacity hover:opacity-90 p-0 h-auto aspect-[4/3]',
                  mediaCount === 1 && 'w-full',
                  mediaCount === 2 && 'w-[calc(50%-0.25rem)]',
                  mediaCount >= 3 && 'w-[calc(33.333%-0.375rem)]'
                )}
              >
                {isVideo(item) ? (
                  <>
                    <video
                      src={`${mediaUrl}#t=0.01`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        borderRadius: '20px',
                      }}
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
                ) : isImage(item) ? (
                  <Image
                    src={mediaUrl}
                    alt={item.name || `Media ${media.indexOf(item) + 1}`}
                    width={400}
                    height={300}
                    className='h-full w-full object-cover rounded-[20px]'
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
                    'relative overflow-hidden rounded-lg transition-opacity hover:opacity-90 p-0 h-auto aspect-[4/3]',
                    mediaCount === 1 && 'w-full',
                    mediaCount === 2 && 'w-[calc(50%-0.25rem)]'
                  )}
                >
                  {isVideo(item) ? (
                    <>
                      <video
                        src={`${mediaUrl}#t=0.01`}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                          borderRadius: '12px',
                        }}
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
                  ) : isImage(item) ? (
                    <Image
                      src={mediaUrl}
                      alt={item.name || `Media ${media.indexOf(item) + 1}`}
                      width={400}
                      height={300}
                      className='h-full w-full object-cover rounded-[20px]'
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
                      className='relative overflow-hidden rounded-lg transition-opacity hover:opacity-90 w-full p-0 aspect-[4/3]'
                      style={{ minHeight: '200px' }}
                    >
                      {isVideo(item) ? (
                        <>
                          <video
                            src={`${mediaUrl}#t=0.01`}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              display: 'block',
                              borderRadius: '20px',
                            }}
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
                      ) : isImage(item) ? (
                        <Image
                          src={mediaUrl}
                          alt={item.name || `Media ${media.indexOf(item) + 1}`}
                          width={400}
                          height={300}
                          className='h-full w-full object-cover rounded-[20px]'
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
