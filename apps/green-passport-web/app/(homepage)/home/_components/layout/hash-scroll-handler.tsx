'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const SCROLL_RETRY_DELAYS = [0, 150, 350];
const HEADER_GAP = 12;

const getHeaderOffset = () => {
  const rootStyles = getComputedStyle(document.documentElement);
  const cssVariable =
    window.innerWidth >= 1280
      ? rootStyles.getPropertyValue('--header-height-pc')
      : rootStyles.getPropertyValue('--header-height-mobile');
  const headerHeight = Number.parseInt(cssVariable, 10);

  return Number.isNaN(headerHeight) ? 0 : headerHeight + HEADER_GAP;
};

const scrollToHash = (hash: string) => {
  if (!hash) {
    return false;
  }

  const targetId = decodeURIComponent(hash.slice(1));

  if (targetId === 'hero') {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

    return true;
  }

  const element = document.getElementById(targetId);

  if (!element) {
    return false;
  }

  const top = element.getBoundingClientRect().top + window.scrollY - getHeaderOffset();

  window.scrollTo({
    top: Math.max(top, 0),
    behavior: 'smooth',
  });

  return true;
};

export function HashScrollHandler() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) {
      return;
    }

    const timeoutIds = SCROLL_RETRY_DELAYS.map((delay) =>
      window.setTimeout(() => {
        scrollToHash(window.location.hash);
      }, delay)
    );

    return () => {
      timeoutIds.forEach((timeoutId) => window.clearTimeout(timeoutId));
    };
  }, [pathname]);

  useEffect(() => {
    const handleHashChange = () => {
      scrollToHash(window.location.hash);
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  return null;
}
