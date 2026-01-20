import { redirect } from 'next/navigation';
import React from 'react';

import { getCurrentUser } from '@/app/actions/auth';
import { AppSidebar } from '@/components/app-sidebar';
import { Notifications } from '@/components/notifications';
import { PathBreadcrumbs } from '@/components/path-breadcrumbs';
import { Separator } from '@/components/ui/separator';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';

export default async function MainLayout({ children }: React.PropsWithChildren) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  return (
    <SidebarProvider>
      <AppSidebar user={user} />
      <SidebarInset>
        <header className='flex h-16 shrink-0 items-center gap-2 justify-between border-b'>
          <div className='flex items-center gap-2 px-4'>
            <SidebarTrigger />
            <Separator orientation='vertical' className='mr-2 h-8' />
            <PathBreadcrumbs />
          </div>
          <div className='flex items-center gap-3 px-4'>
            <Notifications />
          </div>
        </header>

        <main className='flex flex-1 flex-col gap-4 p-4 min-w-0 overflow-hidden h-[calc(100vh-4rem)]'>
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
