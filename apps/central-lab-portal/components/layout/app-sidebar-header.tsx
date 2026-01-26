'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import { SidebarHeader } from '@/components/ui/sidebar';
import { User } from '@/types/user';

import { SidebarToggle } from '../sidebar-toggle';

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

export function AppSidebarHeader() {
  const searchParams = useSearchParams();

  return (
    <SidebarHeader className='p-2 pt-3'>
      <div className='flex h-10 items-center justify-between gap-2 px-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0'>
        <Link
          className='text-primary text-xl md:text-2xl font-medium group-data-[collapsible=icon]:hidden'
          href={`/application?${searchParams.toString()}`}
          aria-label='Home'
          tabIndex={0}
        >
          Central lab
        </Link>
        <SidebarToggle />
      </div>
    </SidebarHeader>
  );
}
