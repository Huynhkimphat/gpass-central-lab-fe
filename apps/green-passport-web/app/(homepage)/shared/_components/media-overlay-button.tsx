import { Button } from '@dt/base-ui/components/button';

import { cn } from '@/lib/utils/tw';

import { Media } from '../_lib/type';
import { MediaItem } from './media-item';

interface MediaOverlayButtonProps {
  item: Media;
  onClick: () => void;
  remainingCount: number;
  className?: string;
}

export const MediaOverlayButton = ({
  item,
  onClick,
  remainingCount,
  className,
}: MediaOverlayButtonProps) => {
  return (
    <Button
      onClick={onClick}
      className={cn(
        'relative overflow-hidden rounded-xl transition-opacity hover:opacity-90 p-0 h-auto aspect-[4/3]',
        className
      )}
    >
      <MediaItem item={item} />
      <div className='absolute inset-0 flex items-start justify-end rounded-lg pr-1 pt-1'>
        <span className='text-white text-xs font-bold bg-black/80 rounded-full px-1 py-0.5'>
          +{remainingCount}
        </span>
      </div>
    </Button>
  );
};

