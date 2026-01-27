'use client';

import { useEffect, useState } from 'react';

import { cn } from '@/lib/utils/tw';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={cn(
        '[.cookie-prompt-open~.main_&]:bottom-40',
        'fixed bottom-20 right-8 z-50',
        'w-12 h-12 rounded-full',
        'bg-blue-600 text-white shadow-lg',
        'hover:bg-blue-700 hover:shadow-xl',
        'transition-all duration-300',
        'flex items-center justify-center',
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4 pointer-events-none'
      )}
      aria-label='Back to top'
    >
      <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth={2}
          d='M5 10l7-7m0 0l7 7m-7-7v18'
        />
      </svg>
    </button>
  );
}
