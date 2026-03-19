import {
  IconApps,
  IconLayoutDashboard,
  IconPackage,
  IconReportAnalytics,
  IconReportMoney,
  IconSettings,
  IconTruckDelivery,
  IconUsers,
} from '@tabler/icons-react';
import { User2 } from 'lucide-react';

import { isSuperAdmin } from '@/lib/auth-utils';
import { User } from '@/types/user';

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
    title: 'sidebar.items.overview',
    href: '/overview',
    icon: IconLayoutDashboard,
    requiredRole: 'super_admin',
  },
  {
    title: 'sidebar.items.overview',
    href: '/admin-overview',
    icon: IconLayoutDashboard,
    excludedRole: 'super_admin', // Admin branch overview - not for super admin
  },
  {
    title: 'sidebar.items.applications',
    href: '/application',
    icon: IconApps,
    excludedRole: 'super_admin', // Operational - not for super admin
  },
  {
    title: 'sidebar.items.customers',
    href: '/customers',
    icon: IconUsers,
    excludedRole: 'super_admin', // Operational - not for super admin
  },
  {
    title: 'sidebar.items.sample_receive',
    href: '/sample-receive',
    icon: IconTruckDelivery,
    excludedRole: 'super_admin', // Operational - not for super admin
  },
  {
    title: 'sidebar.items.report',
    href: '/report',
    icon: IconReportAnalytics,
    excludedRole: 'super_admin', // Operational - not for super admin
  },
];

export const labNavigationItems: NavigationItem[] = [
  {
    title: 'sidebar.items.central_lab_users',
    href: '/users',
    icon: User2,
    // Available to both super admin and branch admin
  },
  {
    title: 'sidebar.items.sample_pricing',
    href: '/pricing',
    icon: IconPackage,
    excludedRole: 'super_admin', // Operational - not for super admin
  },
  {
    title: 'sidebar.items.summary',
    href: '/summary',
    icon: IconReportAnalytics,
    excludedRole: 'super_admin', // Branch-specific - not for super admin
  },
  {
    title: 'sidebar.items.billing',
    href: '/billing/transactions',
    icon: IconReportMoney,
    excludedRole: 'super_admin', // Operational - not for super admin
  },
  // {
  //   title: 'Reviews',
  //   href: '/reviews',
  //   icon: IconReportAnalytics,
  // },
  // {
  //   title: 'Forms',
  //   href: '/forms',
  //   icon: IconFileText,
  // },
  // {
  //   title: 'Sample Analysis',
  //   href: '/sample-analysis',
  //   icon: IconMicroscope,
  // },
];

export const sidebarNavigationSections: NavigationSection[] = [
  {
    label: 'sidebar.labels.navigation',
    items: sidebarNavigationItems,
  },
  {
    label: 'sidebar.labels.lab',
    items: labNavigationItems,
  },
  {
    label: 'sidebar.labels.settings',
    items: [
      {
        title: 'sidebar.items.settings',
        href: '/settings',
        icon: IconSettings,
        children: [
          {
            title: 'sidebar.items.general',
            href: '/settings/general',
            icon: IconSettings,
          },
          {
            title: 'sidebar.items.security',
            href: '/settings/security',
            icon: IconSettings,
          },
          {
            title: 'sidebar.items.notifications',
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
  if (item.excludedRole === 'super_admin' && isSuperAdmin(user)) {
    return false;
  }
  if (item.requiredRole === 'super_admin') {
    return isSuperAdmin(user);
  }
  return true;
}
