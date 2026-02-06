import { Route } from 'next';
import { redirect } from 'next/navigation';
import React from 'react';

import { AppSidebar } from '@/components/layout/app-sidebar';
import { UserAvatar } from '@/components/layout/user-avatar';
// import { Notifications } from '@/components/notifications';
import { PathBreadcrumbs } from '@/components/path-breadcrumbs';
import { SidebarToggle } from '@/components/sidebar-toggle';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { getSelectedBranch } from '@/lib/cookies';
import { getCurrentUserWithError } from '@/utils/api.server';

export default async function MainLayout({ children }: React.PropsWithChildren) {
  const { user, error } = await getCurrentUserWithError();
  if (!user) {
    const loginUrl = error
      ? (`/auth/login?error=${error}` as Route)
      : (`/auth/login` as Route);
    redirect(loginUrl);
  }

  const selectedBranch = await getSelectedBranch();

  return (
    <SidebarProvider>
      <AppSidebar user={user} selectedBranch={selectedBranch} />
      <SidebarInset>
        <header className='sticky top-0 z-50 flex h-14 shrink-0 items-center gap-2 bg-background/80 border-b border-muted backdrop-blur-sm px-4'>
          <div className='flex flex-1 items-center gap-3 min-w-0'>
            <SidebarToggle className='md:hidden shrink-0' />
            <PathBreadcrumbs />
          </div>
          <div className='flex items-center gap-2 shrink-0'>
            {/* Desktop: Grid overlay for header-actions */}
            <div className='hidden md:grid *:col-start-1 *:row-start-1 items-center justify-items-end'>
              <div id='header-actions' className='peer' />
              <div className='inline-flex gap-2 items-center transition-opacity duration-300 peer-data-active:opacity-0 peer-data-active:pointer-events-none'>
                <h4 className='whitespace-nowrap'>
                  <span className='text-muted-foreground'>Hi, </span>
                  <span className='font-semibold max-w-64 truncate inline-block align-bottom'>
                    {user?.data?.displayName || user?.data?.email}
                  </span>
                </h4>
                <UserAvatar
                  src={user.data?.avatarUrl}
                  name={user?.data?.displayName || user?.data?.email}
                  size='sm'
                  className='ring-2 ring-primary/20'
                />
              </div>
            </div>
            {/* Mobile: Just avatar */}
            <UserAvatar
              src={user.data?.avatarUrl}
              name={user?.data?.displayName || user?.data?.email}
              size='sm'
              className='md:hidden ring-2 ring-primary/20'
            />
          </div>
        </header>

        <main className='bg-sidebar-accent flex flex-1 flex-col gap-4 p-4 pb-6 min-w-0'>
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
