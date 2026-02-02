import { cn } from '@/lib/utils/tw';

import { Media } from '../_lib/type';
import { MediaButton } from './media-button';
import { MediaOverlayButton } from './media-overlay-button';

interface MediaDesktopGridProps {
  media: Media[];
  mediaCount: number;
  onMediaClick: () => void;
}

const MAX_DESKTOP_ITEMS = 3;

export const MediaDesktopGrid = ({
  media,
  mediaCount,
  onMediaClick,
}: MediaDesktopGridProps) => {
  const desktopMedia = media.slice(0, MAX_DESKTOP_ITEMS);
  const remainingCount = mediaCount - MAX_DESKTOP_ITEMS + 1;
  const showOverlay = mediaCount > MAX_DESKTOP_ITEMS;

  const getMediaButtonClassName = (index: number) => {
    return cn(
      mediaCount === 1 && 'w-full',
      mediaCount === 2 && 'w-[calc(50%-0.25rem)]',
      mediaCount >= 3 && 'w-[calc(33.333%-0.375rem)]'
    );
  };

  return (
    <div className='hidden md:block'>
      <div className='flex flex-wrap gap-2'>
        {desktopMedia.map((item, index) => {
          const isLastItem = index === MAX_DESKTOP_ITEMS - 1;
          const isOverlayItem = showOverlay && isLastItem;

          if (isOverlayItem) {
            return (
              <MediaOverlayButton
                key={item.id}
                item={item}
                onClick={onMediaClick}
                remainingCount={remainingCount}
                className={getMediaButtonClassName(index)}
              />
            );
          }

          return (
            <MediaButton
              key={item.id}
              item={item}
              onClick={onMediaClick}
              className={getMediaButtonClassName(index)}
            />
          );
        })}
      </div>
    </div>
  );
};

