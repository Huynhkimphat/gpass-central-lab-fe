'use client';

import { useCallback, useRef } from 'react';

import { appConfigs } from '@/lib/configs/app-config';

import { ScrollTracker } from './ScrollTracker';

/**
 * Sends PDPA acknowledgment message only after user scrolls to bottom
 */
export function PDPANotifier() {
  const hasSentMessage = useRef(false);

  const handleReachBottom = useCallback(() => {
    // Prevent duplicate messages
    if (hasSentMessage.current) return;

    if (typeof window !== 'undefined' && window.parent) {
      window.parent.postMessage('portal_pdpa_acknowledged', appConfigs.getStartedDomain);
      console.log(
        'PDPA acknowledged message sent to parent after scrolling to bottom:',
        appConfigs.getStartedDomain
      );
      hasSentMessage.current = true;
    }
  }, []);

  return <ScrollTracker onReachBottom={handleReachBottom} threshold={50} />;
}
