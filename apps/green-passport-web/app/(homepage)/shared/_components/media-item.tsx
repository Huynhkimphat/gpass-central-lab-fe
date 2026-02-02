import Image from 'next/image';

import { Play } from 'lucide-react';

import { Media } from '../_lib/type';
import { getMediaUrl, isImage, isVideo } from '../_lib/utils';

interface MediaItemProps {
  item: Media;
}

export const MediaItem = ({ item }: MediaItemProps) => {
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
        <div className='absolute inset-0 flex items-center justify-center bg-black/10 rounded-lg'>
          <div className='w-12 h-12 rounded-full bg-white/60 flex items-center justify-center'>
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

