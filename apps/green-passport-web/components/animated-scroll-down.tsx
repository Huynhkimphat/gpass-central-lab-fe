'use client';

import Link from 'next/link';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';

interface AnimatedScrollDownProps {
  text?: string;
  className?: string;
}

export const AnimatedScrollDown = ({ text, className }: AnimatedScrollDownProps) => {
  return (
    <div className={cn('flex flex-col items-start gap-1', className)}>
      {/* Scroll down text */}
      {text && <p className='text-base font-semibold text-neutral-800'>{text}</p>}

      {/* Animated chevrons */}
      <Link
        href='#key-features'
        className='flex flex-col gap-0 items-start cursor-pointer'
      >
        <motion.div
          animate={{
            opacity: [0, 0.5, 1, 0.5, 0],
            y: [0, 4, 8, 4, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0,
          }}
        >
          <ChevronDown className='w-5 h-5 text-neutral-800' strokeWidth={3} />
        </motion.div>

        <motion.div
          className='-mt-1.5'
          animate={{
            opacity: [0, 0.5, 1, 0.5, 0],
            y: [0, 4, 8, 4, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.2,
          }}
        >
          <ChevronDown className='w-5 h-5 text-neutral-800' strokeWidth={3} />
        </motion.div>

        <motion.div
          className='-mt-1.5'
          animate={{
            opacity: [0, 0.5, 1, 0.5, 0],
            y: [0, 4, 8, 4, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.4,
          }}
        >
          <ChevronDown className='w-5 h-5 text-neutral-800' strokeWidth={3} />
        </motion.div>
      </Link>
    </div>
  );
};
