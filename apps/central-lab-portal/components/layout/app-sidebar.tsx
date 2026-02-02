'use client';

import { AppSidebarFooter } from '@/components/layout/app-sidebar-footer';
import {
  AppSidebarHeader,
  type Organization,
} from '@/components/layout/app-sidebar-header';
import { AppSidebarMenu } from '@/components/layout/app-sidebar-menu';
import { Sidebar } from '@/components/ui/sidebar';
import { User } from '@/types/user';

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
      <AppSidebarFooter user={user} />
    </Sidebar>
  );
}
