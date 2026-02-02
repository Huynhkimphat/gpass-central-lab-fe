import { Button } from '@dt/base-ui/components/button';

import { cn } from '@/lib/utils/tw';

import { Media } from '../_lib/type';
import { MediaItem } from './media-item';

interface MediaButtonProps {
  item: Media;
  onClick: () => void;
  className?: string;
}

export const MediaButton = ({ item, onClick, className }: MediaButtonProps) => {
  return (
    <Button
      onClick={onClick}
      className={cn(
        'relative overflow-hidden rounded-xl transition-opacity hover:opacity-90 p-0 h-auto aspect-[4/3]',
        className
      )}
    >
      <MediaItem item={item} />
    </Button>
  );
};
