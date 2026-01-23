'use client';

import { Route } from 'next';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Fragment } from 'react';

import { Home } from 'lucide-react';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

interface BreadcrumbConfig {
  label: string;
  href?: string;
}

// You can customize this mapping based on your routes
const routeLabels: Record<string, string> = {
  settings: 'Settings',
  users: 'Users',
  applications: 'Applications',
};

export function PathBreadcrumbs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Split pathname into segments, filter empty strings
  const segments = pathname.split('/').filter(Boolean);
  // Don't render breadcrumbs on home page
  if (segments.length === 0) {
    return null;
  }

  // Build breadcrumb items from pathname segments
  const breadcrumbs: BreadcrumbConfig[] = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/');
    const label =
      routeLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
    return { label, href };
  });

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            render={<Link href={`/application?${searchParams.toString()}`} />}
          >
            <Home className='h-4 w-4' />
          </BreadcrumbLink>
        </BreadcrumbItem>

        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;

          return (
            <Fragment key={crumb.href}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link href={crumb.href as Route} />}>
                    {crumb.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
