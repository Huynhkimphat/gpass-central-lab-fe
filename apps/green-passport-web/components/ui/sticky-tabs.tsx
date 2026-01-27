'use client';

import { FC, useEffect, useRef, useState } from 'react';

import { AnimatePresence } from 'framer-motion';

import { MotionDiv, usePrefersReducedMotion } from '@/components/motion/dynamic-motion';
import { useElePassedOnScroll } from '@/hooks/use-ele-passed-on-scroll';
import { cn } from '@/lib/utils/tw';

export type FAQTagProps = {
  id: string;
  value: string;
  label: string;
  faqs: FAQProps[];
};

export type FAQProps = {
  id: string;
  title: string;
  content: string;
  tags: FAQTagProps['id'][];
};

export type FAQSuggestionProps = {
  id: string;
  title: string;
};

type Props = {
  tags: FAQTagProps[];
  tagIndex: number;
  onChangeTagIndex: (index: number) => void;
};

export const MobileStickyFAQsNav: FC<Props> = ({ tags, tagIndex, onChangeTagIndex }) => {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [showLeftBlur, setShowLeftBlur] = useState(false);
  const [showRightBlur, setShowRightBlur] = useState(false);

  const [headerHidden, setHeaderHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const hasPassed = useElePassedOnScroll(ref);

  // Animation config - disabled if user prefers reduced motion
  const stickyNavAnimation = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: -20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
        transition: { duration: 0.3 },
      };

  useEffect(() => {
    const handleScroll = () => {
      const el = scrollRef.current;
      if (!el) return;
      setShowLeftBlur(el.scrollLeft > 5);
      setShowRightBlur(el.scrollWidth - el.scrollLeft > el.clientWidth + 5);
    };
    handleScroll();
    const el = scrollRef.current;
    el?.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      el?.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        setHeaderHidden(true);
      } else {
        setHeaderHidden(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const renderHorizontalTabs = () => {
    return (
      <div className='relative w-full'>
        <div
          ref={scrollRef}
          className='flex overflow-x-auto no-scrollbar space-x-2 p-[6px]'
        >
          {tags.map((tab, index) => {
            const isActive = index === tagIndex;
            return (
              <button
                key={tab.label}
                onClick={() => {
                  onChangeTagIndex(index);
                }}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-[6px] text-sm text-neutral-500 font-medium whitespace-nowrap transition-all duration-150',
                  isActive &&
                    'text-blue-600 shadow-sm bg-white shadow-[0 1px 2px -1px rgba(0, 0, 0, 0.10), 0 1px 3px 0 rgba(0, 0, 0, 0.10)]'
                )}
              >
                {tab.label}
                {isActive && (
                  <span className='px-[6px] py-[1px] rounded-lg border text-blue-600 border-blue-200 bg-blue-50'>
                    {tab.faqs.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {showLeftBlur && <LeftBlur />}
        {showRightBlur && <RightBlur />}
      </div>
    );
  };

  return (
    <>
      {/* static nav */}
      <div
        className={cn(
          'bg-neutral-50 border-1 border-gray-100 w-full overflow-hidden rounded-xl',
          hasPassed && 'opacity-0'
        )}
        ref={ref}
      >
        {renderHorizontalTabs()}
      </div>

      {/* sticky nav */}
      <AnimatePresence>
        {hasPassed && (
          <MotionDiv
            {...stickyNavAnimation}
            className='bg-neutral-50 border-1 border-gray-100 overflow-hidden w-full fixed left-0 z-2000'
            style={{
              boxShadow:
                '0 4px 6px -4px rgba(0, 0, 0, 0.10), 0 10px 15px -3px rgba(0, 0, 0, 0.10)',
              top: headerHidden ? 0 : 72,
            }}
          >
            {renderHorizontalTabs()}
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  );
};

const LeftBlur = () => (
  <div className='pointer-events-none absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-white to-transparent' />
);

const RightBlur = () => (
  <div className='pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-white to-transparent' />
);
