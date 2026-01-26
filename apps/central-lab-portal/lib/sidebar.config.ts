import {
  IconChartBar,
  IconCurrencyDollar,
  IconFileText,
  // IconFileText,
  // IconChartBar,
  IconPackage,
  // IconShoppingCart,
  IconSettings,
  // IconDashboard,
  IconUsers,
} from '@tabler/icons-react';

export interface NavigationItem {
  title: string;
  href: string;
  icon: any;
  badge?: string | number;
  children?: NavigationItem[];
}

export const sidebarNavigationItems: NavigationItem[] = [
  // {
  //   title: "Dashboard",
  //   href: "/dashboard",
  //   icon: IconDashboard,
  // },
  {
    title: 'Applications',
    href: '/application',
    icon: IconPackage,
  },
  {
    title: 'Labs',
    href: '/labs',
    icon: IconPackage,
    badge: 12,
    children: [
      {
        title: 'Tests',
        href: '/tests',
        icon: IconPackage,
      },
      {
        title: 'Reviews',
        href: '/reviews',
        icon: IconFileText,
      },
      {
        title: 'Forms',
        href: '/forms',
        icon: IconChartBar,
      },
    ],
  },
  // {
  //   title: "Orders",
  //   href: "/orders",
  //   icon: IconShoppingCart,
  //   children: [
  //     {
  //       title: "All Orders",
  //       href: "/orders",
  //       icon: IconShoppingCart,
  //     },
  //     {
  //       title: "Pending",
  //       href: "/orders/pending",
  //       icon: IconFileText,
  //       badge: 5,
  //     },
  //     {
  //       title: "Completed",
  //       href: "/orders/completed",
  //       icon: IconFileText,
  //     },
  //   ],
  // },
  {
    title: 'Users',
    href: '/profile',
    icon: IconUsers,
  },
  {
    title: 'Pricing',
    href: '/pricing',
    icon: IconCurrencyDollar,
  },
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
