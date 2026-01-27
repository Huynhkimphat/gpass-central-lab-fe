'use client';

import { useEffect, useState } from 'react';

export const useElePassedOnScroll = (
  ref: React.RefObject<HTMLElement | null>
): boolean => {
  const [hasPassed, setHasPassed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const passed = rect.top < 0; // Element's top is above the viewport

      setHasPassed(passed);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [ref]);

  return hasPassed;
};
