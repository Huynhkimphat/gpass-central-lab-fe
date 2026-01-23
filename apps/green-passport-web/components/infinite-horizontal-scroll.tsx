'use client';

import { FC } from 'react';
import { useRef } from 'react';

import { useAnimationFrame } from 'framer-motion';

type Props = {
  speed?: number;
  direction?: 'left' | 'right';
  className?: string;
  children: React.ReactNode;
};

export const InfiniteHorizontalScroll: FC<Props> = ({
  speed = 80,
  direction = 'right',
  className = '',
  children,
}) => {
  const baseX = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useRef(0);

  useAnimationFrame((_, delta) => {
    if (!containerRef.current) return;
    const width = containerRef.current.scrollWidth / 2;
    const move = (speed * delta) / 1000;
    x.current =
      direction === 'left'
        ? (x.current - move + width) % width
        : (x.current + move) % width;
    baseX.current = -x.current;
    containerRef.current.style.transform = `translateX(${baseX.current}px)`;
  });

  return (
    <div className={`relative w-full ${className}`}>
      <div
        ref={containerRef}
        className='flex whitespace-nowrap gap-4 will-change-transform'
      >
        <div className='flex gap-4'>
          {children}
          {children}
        </div>
      </div>
    </div>
  );
};
