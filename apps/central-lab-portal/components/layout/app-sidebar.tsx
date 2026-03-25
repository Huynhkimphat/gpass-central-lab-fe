'use client';

import { AppSidebarFooter } from '@/components/layout/app-sidebar-footer';
import {
  AppSidebarHeader,
  type Organization,
} from '@/components/layout/app-sidebar-header';
import { AppSidebarMenu } from '@/components/layout/app-sidebar-menu';
import { Sidebar, useSidebar } from '@/components/ui/sidebar';
import { User } from '@/types/user';
import { Notifications } from '../notifications';

interface AppSidebarProps {
  user?: User;
  selectedBranch?: string | null;
  organizations?: Organization[];
  currentOrganization?: Organization;
  onOrganizationChange?: (org: Organization) => void;
}

export function AppSidebar({
  user,
  selectedBranch,
  organizations,
  currentOrganization,
  onOrganizationChange,
}: AppSidebarProps) {

    const { state } = useSidebar();

  const isExpanded = state === 'expanded';

  return (
    <Sidebar variant='inset' collapsible='icon'>
      <AppSidebarHeader
        user={user}
        selectedBranch={selectedBranch}
        organizations={organizations}
        currentOrganization={currentOrganization}
        onOrganizationChange={onOrganizationChange}
      />
      <AppSidebarMenu user={user} />
      <div className={isExpanded ? 'hidden' : 'flex justify-center'}>
        <Notifications />
      </div>
      <AppSidebarFooter user={user} />
    </Sidebar>
  );
}
