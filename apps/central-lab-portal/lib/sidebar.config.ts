import {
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
    href: '/central-lab/application',
    icon: IconPackage,
  },
  // {
  //   title: "Products",
  //   href: "/products",
  //   icon: IconPackage,
  //   badge: 12,
  //   children: [
  //     {
  //       title: "All Products",
  //       href: "/products",
  //       icon: IconPackage,
  //     },
  //     {
  //       title: "Categories",
  //       href: "/products/categories",
  //       icon: IconFileText,
  //     },
  //     {
  //       title: "Inventory",
  //       href: "/products/inventory",
  //       icon: IconChartBar,
  //     },
  //   ],
  // },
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
    href: '/central-lab/profile',
    icon: IconUsers,
  },
  {
    title: 'Settings',
    href: '/central-lab/settings',
    icon: IconSettings,
    children: [
      {
        title: 'General',
        href: '/central-lab/settings/general',
        icon: IconSettings,
      },
      {
        title: 'Security',
        href: '/central-lab/settings/security',
        icon: IconSettings,
      },
      {
        title: 'Notifications',
        href: '/central-lab/settings/notifications',
        icon: IconSettings,
      },
    ],
  },
];

export const userMenuItems = [
  {
    title: 'Profile',
    href: '/central-lab/profile',
  },
  {
    title: 'Logout',
    href: '/central-lab/logout',
  },
];
