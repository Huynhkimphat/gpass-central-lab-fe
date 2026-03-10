'use client';

import Link from 'next/link';

import { ChevronDown } from 'lucide-react';

import {
  MotionDiv,
  usePrefersReducedMotion,
} from '@/app/(homepage)/home/_components/motion/dynamic-motion';
import { cn } from '@/lib/utils/tw';

interface AnimatedScrollDownProps {
  text?: string;
  className?: string;
}

export const AnimatedScrollDown = ({ text, className }: AnimatedScrollDownProps) => {
  const prefersReducedMotion = usePrefersReducedMotion();

  const chevron1Animation = prefersReducedMotion
    ? {}
    : {
        animate: {
          opacity: [0, 0.5, 1, 0.5, 0],
          y: [0, 4, 8, 4, 0],
        },
        transition: {
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut' as const,
          delay: 0,
        },
      };

  const chevron2Animation = prefersReducedMotion
    ? {}
    : {
        animate: {
          opacity: [0, 0.5, 1, 0.5, 0],
          y: [0, 4, 8, 4, 0],
        },
        transition: {
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut' as const,
          delay: 0.2,
        },
      };

  const chevron3Animation = prefersReducedMotion
    ? {}
    : {
        animate: {
          opacity: [0, 0.5, 1, 0.5, 0],
          y: [0, 4, 8, 4, 0],
        },
        transition: {
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut' as const,
          delay: 0.4,
        },
      };

  return (
    <div className={cn('flex flex-col items-start gap-1', className)}>
      {/* Scroll down text */}
      {text ? <p className='text-base font-semibold text-neutral-800'>{text}</p> : null}

      {/* Animated chevrons */}
      <Link
        href='#key-features'
        className='flex flex-col gap-0 items-start cursor-pointer'
      >
        <MotionDiv {...chevron1Animation}>
          <ChevronDown className='w-5 h-5 text-neutral-800' strokeWidth={3} />
        </MotionDiv>

        <MotionDiv {...chevron2Animation} className='-mt-1.5'>
          <ChevronDown className='w-5 h-5 text-neutral-800' strokeWidth={3} />
        </MotionDiv>

        <MotionDiv {...chevron3Animation} className='-mt-1.5'>
          <ChevronDown className='w-5 h-5 text-neutral-800' strokeWidth={3} />
        </MotionDiv>
      </Link>
    </div>
  );
};
