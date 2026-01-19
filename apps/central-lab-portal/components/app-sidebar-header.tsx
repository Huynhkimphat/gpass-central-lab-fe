'use client';

import { type Route } from 'next';
import Link from 'next/link';
import { useState } from 'react';

import { Check, ChevronsUpDown, Plus } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { User } from '@/types/user';

export interface Organization {
  id: string;
  name: string;
  logo?: string;
  plan?: string;
}

interface AppSidebarHeaderProps {
  user?: User;
  organizations?: Organization[];
  currentOrganization?: Organization;
  onOrganizationChange?: (org: Organization) => void;
}

const defaultOrganization: Organization = {
  id: 'default',
  name: 'Central Lab',
  plan: 'Enterprise',
};

export function AppSidebarHeader({
  user,
  organizations = [defaultOrganization],
  currentOrganization = defaultOrganization,
  onOrganizationChange,
}: AppSidebarHeaderProps) {
  const { state } = useSidebar();
  const [activeOrg, setActiveOrg] = useState(currentOrganization);
  const isCollapsed = state === 'collapsed';

  const handleOrgChange = (org: Organization) => {
    setActiveOrg(org);
    onOrganizationChange?.(org);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const userInitials = user?.name
    ? getInitials(user.name)
    : user?.firstName
      ? getInitials(`${user.firstName} ${user.lastName || ''}`)
      : 'U';

  return (
    <SidebarHeader className='border-b border-sidebar-border'>
      <SidebarMenu>
        <SidebarMenuItem className={cn(isCollapsed && 'flex justify-center')}>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <SidebarMenuButton
                  size='lg'
                  className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
                />
              }
            >
              {isCollapsed ? (
                <Avatar className='size-8 rounded-lg'>
                  <AvatarImage src={user?.avatar} alt={user?.name || 'User'} />
                  <AvatarFallback className='rounded-lg bg-gradient-to-br from-orange-400 to-orange-600 text-white text-xs font-medium'>
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
              ) : (
                <>
                  <div className='flex aspect-square size-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-400 to-orange-600 text-white'>
                    <span className='text-sm font-semibold'>
                      {getInitials(activeOrg.name)}
                    </span>
                  </div>
                  <div className='grid flex-1 text-left text-sm leading-tight'>
                    <span className='truncate font-semibold'>{activeOrg.name}</span>
                    {activeOrg.plan && (
                      <span className='truncate text-xs text-muted-foreground'>
                        {activeOrg.plan}
                      </span>
                    )}
                  </div>
                  <ChevronsUpDown className='ml-auto size-4 text-muted-foreground' />
                </>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className='w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg'
              side='bottom'
              align='start'
              sideOffset={4}
            >
              <div className='px-2 py-1.5 text-xs font-medium text-muted-foreground'>
                Organizations
              </div>
              {organizations.map((org) => (
                <DropdownMenuItem
                  key={org.id}
                  onClick={() => handleOrgChange(org)}
                  className='cursor-pointer gap-2 p-2'
                >
                  <div className='flex size-6 items-center justify-center rounded-md bg-gradient-to-br from-orange-400 to-orange-600 text-white'>
                    <span className='text-xs font-medium'>{getInitials(org.name)}</span>
                  </div>
                  <span className='flex-1 truncate'>{org.name}</span>
                  {org.id === activeOrg.id && <Check className='size-4' />}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                render={<Link href={'/organizations/new' as Route} />}
                className='cursor-pointer gap-2 p-2'
              >
                <div className='flex size-6 items-center justify-center rounded-md border border-dashed'>
                  <Plus className='size-4' />
                </div>
                <span className='text-muted-foreground'>Add organization</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
  );
}
