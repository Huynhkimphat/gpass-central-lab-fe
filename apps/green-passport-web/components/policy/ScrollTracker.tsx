'use client';

import { useEffect, useState } from 'react';

interface ScrollTrackerProps {
  onReachBottom?: () => void;
  threshold?: number;
}

export function ScrollTracker({ onReachBottom, threshold = 100 }: ScrollTrackerProps) {
  const [hasReachedBottom, setHasReachedBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (hasReachedBottom) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = window.innerHeight;

      // Check if user has scrolled to bottom (within threshold pixels)
      const distanceFromBottom = scrollHeight - (scrollTop + clientHeight);

      if (distanceFromBottom <= threshold) {
        setHasReachedBottom(true);
        onReachBottom?.();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Check on mount in case already at bottom
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasReachedBottom, onReachBottom, threshold]);

  return null; // This component doesn't render anything
}
