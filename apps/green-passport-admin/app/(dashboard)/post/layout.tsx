
'use client';

import { ReactNode } from 'react';
import { PostStoreProvider } from './_lib/store';
import { GroupStoreProvider } from '../group/_lib/store';
import { ReportStoreProvider } from '../report/_lib/store';

export default function PostLayout({ children }: { children: ReactNode }) {
  return (
    <GroupStoreProvider>
      <ReportStoreProvider>
        <PostStoreProvider>
          {children}
        </PostStoreProvider>
      </ReportStoreProvider>
    </GroupStoreProvider>
  );
}
