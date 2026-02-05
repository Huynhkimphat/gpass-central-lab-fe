import { Route } from 'next';
import { redirect } from 'next/navigation';
import React from 'react';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { Notifications } from '@/components/notifications';
import { PathBreadcrumbs } from '@/components/path-breadcrumbs';
import { SidebarToggle } from '@/components/sidebar-toggle';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { getSelectedBranch } from '@/lib/cookies';
import { getCurrentUserOrNull } from '@/utils/api.server';

export default async function MainLayout({ children }: React.PropsWithChildren) {
  const user = await getCurrentUserOrNull();
  if (!user) {
    redirect(`/auth/login` as Route);
  }

  const selectedBranch = await getSelectedBranch();

  return (
    <SidebarProvider>
      <AppSidebar user={user} selectedBranch={selectedBranch} />
      <SidebarInset>
        <header className='sticky top-0 z-50 flex h-14 shrink-0 items-center justify-between gap-2 bg-background/80 border-b border-muted backdrop-blur-sm px-4'>
          <div className='flex items-center gap-3'>
            <SidebarToggle className='md:hidden' />
            <PathBreadcrumbs />
          </div>
          <div className='flex items-center gap-3'>
            <div id='header-actions' />
            <Notifications />
          </div>
        </header>

        <main className='bg-sidebar-accent flex flex-1 flex-col gap-4 p-4 pb-6 min-w-0'>
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
