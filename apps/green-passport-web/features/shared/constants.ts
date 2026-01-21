export const VIDEO_TYPES = [
  'video/mp4',
  'video/quicktime',
  'video/webm',
  'video/ogg',
] as const;

export const IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/jpg',
  'image/gif',
  'image/webp',
  'image/avif',
] as const;

export const MEDIA_TYPES = [...VIDEO_TYPES, ...IMAGE_TYPES] as const;
