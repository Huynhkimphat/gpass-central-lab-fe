import Image from 'next/image';
import React from 'react';

export const ProfileHeader = () => {
  return (
    <div className='absolute top-0 left-0 w-full h-[450px] pointer-events-none overflow-hidden'>
      <Image
        quality={100}
        unoptimized
        src='/profile-public-scan/profile-background.png'
        alt='Profile Background'
        fill
        priority
        sizes='100vw'
        className='object-cover object-top'
        aria-hidden='true'
      />
    </div>
  );
};
