'use client';

import { FC, useEffect } from 'react';
import { useRef } from 'react';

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
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    let rafId: number;

    const animate = (time: number) => {
      if (!containerRef.current) {
        rafId = requestAnimationFrame(animate);
        return;
      }

      const delta = lastTimeRef.current ? time - lastTimeRef.current : 0;
      lastTimeRef.current = time;

      const width = containerRef.current.scrollWidth / 2;
      const move = (speed * delta) / 1000;
      x.current =
        direction === 'left'
          ? (x.current - move + width) % width
          : (x.current + move) % width;
      baseX.current = -x.current;
      containerRef.current.style.transform = `translateX(${baseX.current}px)`;

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [speed, direction]);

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
