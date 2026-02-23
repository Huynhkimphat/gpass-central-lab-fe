
'use client';

import { ReactNode } from 'react';
import { ReportStoreProvider } from './_lib/store';

export default function ReportLayout({ children }: { children: ReactNode }) {
  return (
    <ReportStoreProvider>
      {children}
    </ReportStoreProvider>
  );
}
