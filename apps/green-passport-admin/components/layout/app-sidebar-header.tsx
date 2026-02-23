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
  selectedBranch?: string | null;
  organizations?: Organization[];
  currentOrganization?: Organization;
  onOrganizationChange?: (org: Organization) => void;
}

export function AppSidebarHeader({ user, selectedBranch }: AppSidebarHeaderProps) {
  const searchParams = useSearchParams();

  return (
    <SidebarHeader className='p-2 pt-3'>
      <div className='flex h-10 items-center justify-between gap-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0'>
        <Link
          className='text-primary text-xl font-medium group-data-[collapsible=icon]:hidden'
          href={`/account?${searchParams.toString()}`}
          aria-label='Home'
          tabIndex={0}
        >
          Central Lab
        </Link>
        <SidebarToggle />
      </div>
    </SidebarHeader>
  );
}
