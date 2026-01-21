'use client';

import { useEffect } from 'react';

import { useSidebar } from '@/components/ui/sidebar';

export default function ApplicationDetailLayout({ children }: React.PropsWithChildren) {
  const { setOpen } = useSidebar();

  useEffect(() => {
    // Close sidebar by default on application detail page
    setOpen(false);
  }, [setOpen]);

  return <>{children}</>;
}
