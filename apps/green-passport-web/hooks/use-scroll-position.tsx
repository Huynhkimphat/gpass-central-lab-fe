'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface ScrollContextValue {
  scrollY: number;
  scrollX: number;
}

const ScrollContext = createContext<ScrollContextValue | undefined>(undefined);

/**
 * Shared scroll context provider - replaces multiple individual scroll listeners
 * with a single passive listener for better performance.
 * 
 * Benefits:
 * - Single scroll listener instead of N separate listeners
 * - Passive listener for better scroll performance
 * - Reduced CPU usage during scroll
 * 
 * @example
 * // In layout or root component
 * <ScrollProvider>
 *   <App />
 * </ScrollProvider>
 * 
 * // In any child component
 * const { scrollY } = useScrollPosition();
 */
export function ScrollProvider({ children }: { children: ReactNode }) {
  const [scrollY, setScrollY] = useState(0);
  const [scrollX, setScrollX] = useState(0);

  useEffect(() => {
    // Initialize with current scroll position
    setScrollY(window.scrollY);
    setScrollX(window.scrollX);

    const handleScroll = () => {
      setScrollY(window.scrollY);
      setScrollX(window.scrollX);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollY, scrollX }}>
      {children}
    </ScrollContext.Provider>
  );
}

/**
 * Hook to access current scroll position
 * 
 * @returns {ScrollContextValue} Current scroll position { scrollY, scrollX }
 * @throws {Error} If used outside ScrollProvider
 * 
 * @example
 * const { scrollY } = useScrollPosition();
 * 
 * useEffect(() => {
 *   if (scrollY > 100) {
 *     setHeaderHidden(true);
 *   }
 * }, [scrollY]);
 */
export function useScrollPosition(): ScrollContextValue {
  const context = useContext(ScrollContext);
  
  if (context === undefined) {
    throw new Error('useScrollPosition must be used within a ScrollProvider');
  }
  
  return context;
}

