import {
  IconCurrencyDollar,
  IconPackage,
  IconReportAnalytics,
  IconSettings,
  IconUsers,
} from '@tabler/icons-react';
import { User2 } from 'lucide-react';

export interface NavigationItem {
  title: string;
  href: string;
  icon: any;
  badge?: string | number;
  children?: NavigationItem[];
}

export interface NavigationSection {
  label: string;
  items: NavigationItem[];
}

export const sidebarNavigationItems: NavigationItem[] = [
  {
    title: 'Applications',
    href: '/application',
    icon: IconPackage,
  },

  {
    title: 'Customers',
    href: '/customers',
    icon: IconUsers,
  },
  {
    title: 'Sample Pricing',
    href: '/pricing',
    icon: IconCurrencyDollar,
  },
  {
    title: 'Billing',
    href: '/billing/transactions',
    icon: IconCurrencyDollar,
  },
];

export const labNavigationItems: NavigationItem[] = [
  {
    title: 'Central Lab Users',
    href: '/users',
    icon: User2,
  },
  {
    title: 'Summary',
    href: '/summary',
    icon: IconReportAnalytics,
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
    label: 'Navigation',
    items: sidebarNavigationItems,
  },
  {
    label: 'Lab',
    items: labNavigationItems,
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
