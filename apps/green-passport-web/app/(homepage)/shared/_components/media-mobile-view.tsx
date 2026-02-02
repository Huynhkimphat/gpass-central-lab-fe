import { Carousel, CarouselContent, CarouselItem } from '@dt/base-ui/components/carousel';

import { cn } from '@/lib/utils/tw';

import { Media } from '../_lib/type';
import { MediaButton } from './media-button';

interface MediaMobileViewProps {
  media: Media[];
  mediaCount: number;
  onMediaClick: () => void;
}

export const MediaMobileView = ({
  media,
  mediaCount,
  onMediaClick,
}: MediaMobileViewProps) => {
  const getMediaButtonClassName = () => {
    return cn(mediaCount === 1 && 'w-full', mediaCount === 2 && 'w-[calc(50%-0.25rem)]');
  };

  if (mediaCount <= 2) {
    return (
      <div className='md:hidden'>
        <div className='flex flex-wrap gap-2'>
          {media.map((item) => (
            <MediaButton
              key={item.id}
              item={item}
              onClick={onMediaClick}
              className={getMediaButtonClassName()}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className='md:hidden'>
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
                onClick={onMediaClick}
                className='w-full min-h-[200px]'
              />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

