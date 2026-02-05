'use client';

import { useEffect, useLayoutEffect, useSyncExternalStore } from 'react';

import { createPortal } from 'react-dom';

const HEADER_ACTIONS_ID = 'header-actions';
const SCROLL_SELECTOR = '[data-slot="sidebar-inset"]';
const SCROLL_THRESHOLD = 10;

function subscribeScroll(onStoreChange: () => void) {
  const el = document.querySelector(SCROLL_SELECTOR);
  if (!el) return () => {};
  el.addEventListener('scroll', onStoreChange, { passive: true });
  return () => el.removeEventListener('scroll', onStoreChange);
}

function getScrollSnapshot() {
  const el = document.querySelector(SCROLL_SELECTOR);
  return el ? el.scrollTop > SCROLL_THRESHOLD : false;
}

function getHeaderSnapshot() {
  return document.getElementById(HEADER_ACTIONS_ID);
}

export function HeaderActions({ children }: { children: React.ReactNode }) {
  const headerEl = useSyncExternalStore(
    () => () => {},
    getHeaderSnapshot,
    () => null
  );

  const isScrolled = useSyncExternalStore(
    subscribeScroll,
    getScrollSnapshot,
    () => false
  );

  useLayoutEffect(() => {
    if (!headerEl) return;
    if (isScrolled) {
      headerEl.setAttribute('data-active', '');
    } else {
      headerEl.removeAttribute('data-active');
    }
  }, [headerEl, isScrolled]);

  return (
    <>
      {headerEl &&
        createPortal(
          <div
            className='transition-opacity duration-300'
            style={{
              opacity: isScrolled ? 1 : 0,
              pointerEvents: isScrolled ? 'auto' : 'none',
            }}
          >
            {children}
          </div>,
          headerEl
        )}
      <div
        className='ml-auto transition-opacity duration-300'
        style={{ opacity: isScrolled ? 0 : 1 }}
      >
        {children}
      </div>
    </>
  );
}
