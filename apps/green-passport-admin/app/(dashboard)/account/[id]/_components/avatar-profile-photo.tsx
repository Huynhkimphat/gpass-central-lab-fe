'use client';

import Image from 'next/image';
import { Verified } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export type AvatarProfilePhotoSize = 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProfilePhotoProps {
  src: string;
  size?: AvatarProfilePhotoSize;
  hasVerifiedTick?: boolean;
  className?: string;
}

const avatarConfigs: Record<
  AvatarProfilePhotoSize,
  {
    width: string;
    height: string;
    borderGap: string;
    tickSize: number;
    tickBottom: string;
    tickRight: string;
    fallbackSize: number;
  }
> = {
  sm: {
    width: 'w-[72px]',
    height: 'h-[72px]',
    borderGap: 'p-[3px]',
    tickSize: 20,
    tickBottom: 'bottom-[2px]',
    tickRight: 'right-[2px]',
    fallbackSize: 36,
  },
  md: {
    width: 'w-[96px]',
    height: 'h-[96px]',
    borderGap: 'p-[4px]',
    tickSize: 24,
    tickBottom: 'bottom-[4px]',
    tickRight: 'right-[4px]',
    fallbackSize: 48,
  },
  lg: {
    width: 'w-[140px]',
    height: 'h-[140px]',
    borderGap: 'p-[6px]',
    tickSize: 28,
    tickBottom: 'bottom-[8px]',
    tickRight: 'right-[8px]',
    fallbackSize: 70,
  },
  xl: {
    width: 'w-[160px]',
    height: 'h-[160px]',
    borderGap: 'p-[6px]',
    tickSize: 34,
    tickBottom: 'bottom-[8px]',
    tickRight: 'right-[8px]',
    fallbackSize: 70,
  },
};

export const AvatarProfilePhoto = ({
  src,
  size = 'md',
  hasVerifiedTick,
  className,
}: AvatarProfilePhotoProps) => {
  const config = avatarConfigs[size];
  return (
    <div
      className={cn(
        'relative rounded-full border border-border',
        config.width,
        config.height,
        config.borderGap,
        className
      )}
    >
      <Avatar className='w-full h-full'>
        <AvatarImage src={src} className='border border-border' />
        <AvatarFallback>
          <Image
            src='/green-passport-admin/icon-avatar-fallback.svg'
            width={config.fallbackSize}
            height={config.fallbackSize}
            alt='Fallback avatar'
          />
        </AvatarFallback>
      </Avatar>
      {hasVerifiedTick && (
        <div
          className={cn(
            'absolute z-10 bg-white rounded-full',
            config.tickBottom,
            config.tickRight
          )}
        >
          <Verified
            className='text-primary fill-primary text-white'
            size={config.tickSize}
          />
        </div>
      )}
    </div>
  );
};
