'use client';

import { withBrushPaintingAnimation } from '@/animations/withBrushPaintingAnimation';
import Image from '@/components/image';

export const AnimatedHighlightedLine = withBrushPaintingAnimation(
  () => (
    <Image
      internalAsset
      src='/home/highlighted-line.svg'
      width={328}
      height={11}
      className='object-fit mb-4'
      alt='line'
    />
  ),
  { duration: 2, ease: 'backOut' }
);

export const AnimatedPCHighlightedLine = withBrushPaintingAnimation(
  () => (
    <Image
      internalAsset
      src='/home/highlighted-line-pc.png'
      width={888}
      height={11}
      className='object-fit mb-4s'
      alt='line'
    />
  ),
  { duration: 2, ease: 'backOut', className: 'translate-x-10' }
);
