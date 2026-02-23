import {
  IconSettings,
} from '@tabler/icons-react';
import { Blocks, Group, Library, User2, AlertTriangle } from 'lucide-react';

import { User } from '@/types/user';
import { ROUTES } from '@/lib/routes';

export interface NavigationItem {
  title: string;
  href: string;
  icon: any;
  badge?: string | number;
  requiredRole?: 'super_admin' | 'admin' | 'scientist' | 'clt_admin' | 'viewer';
  excludedRole?: 'super_admin' | 'admin' | 'scientist' | 'clt_admin' | 'viewer';
  children?: NavigationItem[];
}

export interface NavigationSection {
  label: string;
  items: NavigationItem[];
}

export const sidebarNavigationItems: NavigationItem[] = [
  {
    title: 'Farm List',
    href: ROUTES.APP.FARM_LIST,
    icon: Blocks,
  },
  {
    title: 'Analytics',
    href: ROUTES.APP.ANALYTICS,
    icon: Blocks,
  }
];

export const managementNavigationItems: NavigationItem[] = [
  {
    title: 'Accounts',
    href: ROUTES.ACCOUNT.LIST,
    icon: User2,
  },
  {
    title: 'Groups',
    href: ROUTES.GROUP.LIST,
    icon: Group,
  },
  {
    title: 'Posts',
    href: ROUTES.POST.LIST,
    icon: Library,
  },
  {
    title: 'Reports',
    href: ROUTES.REPORT.LIST,
    icon: AlertTriangle,
  },
];

export const sidebarNavigationSections: NavigationSection[] = [
  {
    label: 'Navigation',
    items: sidebarNavigationItems,
  },
  {
    label: 'Management',
    items: managementNavigationItems,
  },
  {
    label: 'Settings',
    items: [
      {
        title: 'Settings',
        href: '/settings',
        icon: IconSettings,
        children: [
          {
            title: 'General',
            href: '/settings/general',
            icon: IconSettings,
          },
          {
            title: 'Security',
            href: '/settings/security',
            icon: IconSettings,
          },
          {
            title: 'Notifications',
            href: '/settings/notifications',
            icon: IconSettings,
          },
        ],
      },
    ],
  },
];

export const userMenuItems = [
  {
    title: 'Profile',
    href: '/profile',
  },
  {
    title: 'Logout',
    href: '/logout',
  },
];

export function shouldShowItem(item: NavigationItem, user?: User): boolean {
  return true;
}
