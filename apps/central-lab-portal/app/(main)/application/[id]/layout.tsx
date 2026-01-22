'use client';

import { useEffect } from 'react';

import { useSidebar } from '@/components/ui/sidebar';

export default function ApplicationDetailLayout({ children }: React.PropsWithChildren) {
  const { setOpen } = useSidebar();

  useEffect(() => {
    setOpen(false);
  }, []);

  return <>{children}</>;
}
