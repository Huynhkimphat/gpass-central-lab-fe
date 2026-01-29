'use client';

import Image from 'next/image';

import { withSlideFromLeftAnimation } from '../../lib/animations/withSlideFromLeftAnimation';

export const AnimatedMobileFruitMarker = withSlideFromLeftAnimation(
  () => (
    <Image
      src='/home/intro-fruit-marker-en.png'
      width={200}
      height={90}
      className='object-cover'
      alt='Hero'
    />
  ),
  { x: 16, className: 'absolute bottom-[25%]' }
);

export const AnimatedPCFruitMarker = withSlideFromLeftAnimation(
  () => (
    <Image
      src='/home/intro-fruit-marker-en.png'
      width={283}
      height={143}
      className='object-cover'
      alt='Hero'
    />
  ),
  {
    initialX: -500,
    x: -180,
    className: 'absolute bottom-[25%]',
  }
);
