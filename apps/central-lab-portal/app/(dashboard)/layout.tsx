import { Route } from 'next';
import { redirect } from 'next/navigation';
import React from 'react';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { SidebarToggle } from '@/components/sidebar-toggle';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { getSelectedBranch } from '@/lib/cookies';
import WebSocketWrapper from '@/providers/websocket-wrapper';
import { getCurrentUserWithError } from '@/utils/api.server';
import { getCookieContext } from '@/utils/fetch-api';

export default async function MainLayout({ children }: React.PropsWithChildren) {
  const { user, error } = await getCurrentUserWithError();
  if (!user) {
    const loginUrl = error
      ? (`/auth/login?error=${error}` as Route)
      : (`/auth/login` as Route);
    redirect(loginUrl);
  }

  const selectedBranch = await getSelectedBranch();
  const { accessToken } = await getCookieContext();

  return (
    <WebSocketWrapper accessToken={accessToken}>
      <SidebarProvider>
        <AppSidebar user={user} selectedBranch={selectedBranch} />
        <SidebarInset>
          <header className='sticky top-0 z-50 h-14 shrink-0 items-center gap-2 bg-background/80 border-b border-muted backdrop-blur-sm px-4 has-[#header-actions[data-active]]:flex md:hidden'>
            <div className='flex flex-1 items-center h-full gap-3 min-w-0'>
              <SidebarToggle className='shrink-0 md:hidden' />
            </div>
            <div className='flex items-center gap-2 shrink-0'>
              <div className='grid *:col-start-1 *:row-start-1 items-center justify-items-end'>
                <div id='header-actions' />
              </div>
            </div>
          </header>

          <main className='bg-sidebar-accent flex flex-1 flex-col gap-4 p-4 pb-6 min-w-0'>
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </WebSocketWrapper>
  );
}
