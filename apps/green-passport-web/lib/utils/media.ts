import { type Media } from '../../features/shared/types';

export function getMediaUrl(media: Media): string {
  if (!media.host || !media.path) {
    return '';
  }
  return `https://${media.host}/${media.path}`;
}
export function isVideo(media: Media): boolean {
  return media.mimeType.startsWith('video/');
}

export function isImage(media: Media): boolean {
  return media.mimeType.startsWith('image/');
}

export function getFirstMediaUrl(mediaArray: Media[]): string | undefined {
  if (!mediaArray || mediaArray.length === 0) {
    return undefined;
  }
  return getMediaUrl(mediaArray[0]);
}
