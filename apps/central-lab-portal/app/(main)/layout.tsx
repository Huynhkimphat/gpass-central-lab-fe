import { redirect } from 'next/navigation';
import React, { Suspense } from 'react';

import { getCurrentUser } from '@/app/actions/auth';
import { MainContentFallback } from '@/components/app-loading';
import { AppSidebar } from '@/components/app-sidebar';
import { Notifications } from '@/components/notifications';
import { PathBreadcrumbs } from '@/components/path-breadcrumbs';
import { SidebarToggle } from '@/components/sidebar-toggle';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default async function MainLayout({ children }: React.PropsWithChildren) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  return (
    <SidebarProvider>
      <AppSidebar user={undefined} />
      <SidebarInset className='bg-neutral-50 dark:bg-neutral-800'>
        <header className='sticky top-0 z-50 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-border/50 bg-background/80 backdrop-blur-sm px-4'>
          <div className='flex items-center gap-3'>
            <SidebarToggle className='md:hidden' />
            <PathBreadcrumbs />
          </div>
          <div className='flex items-center gap-3'>
            <Notifications />
          </div>
        </header>

        <Suspense fallback={<MainContentFallback />}>
          <main className='flex flex-1 flex-col gap-4 p-6 min-w-0'>{children}</main>
        </Suspense>
      </SidebarInset>
    </SidebarProvider>
  );
}
