'use client';

import { cn } from '@/lib/utils/tw';

import { Media } from '../_lib/type';
import { useDownloadAppDialog } from './download-app-dialog-provider';
import { MediaDesktopGrid } from './media-desktop-grid';
import { MediaMobileView } from './media-mobile-view';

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
      <MediaDesktopGrid media={media} mediaCount={mediaCount} onMediaClick={openDialog} />
      <MediaMobileView media={media} mediaCount={mediaCount} onMediaClick={openDialog} />
    </div>
  );
}
