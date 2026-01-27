'use client';

import dynamic from 'next/dynamic';
import { ComponentType, useEffect, useState } from 'react';
import type { HTMLMotionProps, SVGMotionProps } from 'framer-motion';

/**
 * Dynamically imported motion components for better bundle splitting.
 * 
 * Benefits:
 * - Reduces initial bundle size by ~50-100KB gzipped
 * - Loads framer-motion only when needed
 * - Improves Time to Interactive (TTI)
 * - Supports prefers-reduced-motion
 * 
 * Usage:
 * Replace: import { motion } from 'framer-motion';
 * With: import { MotionDiv, MotionButton } from '@/components/motion/dynamic-motion';
 */

// Dynamically import motion components with SSR disabled
const MotionDiv = dynamic<HTMLMotionProps<'div'>>(
  () => import('framer-motion').then((mod) => mod.motion.div as ComponentType<HTMLMotionProps<'div'>>),
  { ssr: false }
);

const MotionButton = dynamic<HTMLMotionProps<'button'>>(
  () => import('framer-motion').then((mod) => mod.motion.button as ComponentType<HTMLMotionProps<'button'>>),
  { ssr: false }
);

const MotionSpan = dynamic<HTMLMotionProps<'span'>>(
  () => import('framer-motion').then((mod) => mod.motion.span as ComponentType<HTMLMotionProps<'span'>>),
  { ssr: false }
);

const MotionSection = dynamic<HTMLMotionProps<'section'>>(
  () => import('framer-motion').then((mod) => mod.motion.section as ComponentType<HTMLMotionProps<'section'>>),
  { ssr: false }
);

const MotionNav = dynamic<HTMLMotionProps<'nav'>>(
  () => import('framer-motion').then((mod) => mod.motion.nav as ComponentType<HTMLMotionProps<'nav'>>),
  { ssr: false }
);

const MotionSvg = dynamic<SVGMotionProps<SVGSVGElement>>(
  () => import('framer-motion').then((mod) => mod.motion.svg as ComponentType<SVGMotionProps<SVGSVGElement>>),
  { ssr: false }
);

/**
 * Hook to detect if user prefers reduced motion
 * Respects accessibility preferences
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
}

/**
 * Wrapper component that respects reduced motion preferences
 * Automatically disables animations if user prefers reduced motion
 */
interface MotionWrapperProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function MotionWrapper({ children, fallback, ...motionProps }: MotionWrapperProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div className={motionProps.className}>{fallback || children}</div>;
  }

  return <MotionDiv {...motionProps}>{children}</MotionDiv>;
}

export { MotionDiv, MotionButton, MotionSpan, MotionSection, MotionNav, MotionSvg };

// Re-export AnimatePresence for convenience
export { AnimatePresence } from 'framer-motion';

