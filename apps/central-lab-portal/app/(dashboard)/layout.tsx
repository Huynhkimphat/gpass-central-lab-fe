import React, { Suspense } from 'react';

import { MainContentFallback } from '@/components/layout/app-loading';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { Notifications } from '@/components/notifications';
import { PathBreadcrumbs } from '@/components/path-breadcrumbs';
import { SidebarToggle } from '@/components/sidebar-toggle';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default async function MainLayout({ children }: React.PropsWithChildren) {
  return (
    <SidebarProvider>
      <AppSidebar user={undefined} />
      <SidebarInset>
        <header className='sticky top-0 z-50 flex h-14 shrink-0 items-center justify-between gap-2 bg-background/80 border-b border-muted backdrop-blur-sm px-4'>
          <div className='flex items-center gap-3'>
            <SidebarToggle className='md:hidden' />
            <PathBreadcrumbs />
          </div>
          <div className='flex items-center gap-3'>
            <Notifications />
          </div>
        </header>

        <Suspense fallback={<MainContentFallback />}>
          <main className=' bg-neutral-100 dark:bg-neutral-800 flex flex-1 flex-col gap-4 p-4 pb-6 min-w-0'>
            {children}
          </main>
        </Suspense>
      </SidebarInset>
    </SidebarProvider>
  );
}
