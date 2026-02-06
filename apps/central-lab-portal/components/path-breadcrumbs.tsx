'use client';

import { Route } from 'next';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { Fragment } from 'react';

import { Home } from 'lucide-react';

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useIsMobile } from '@/components/ui/use-mobile';

interface BreadcrumbConfig {
  label: string;
  href?: string;
}

// You can customize this mapping based on your routes
const routeLabels: Record<string, string> = {
  settings: 'Settings',
  users: 'Users',
  applications: 'Applications',
  application: 'Applications',
  profile: 'Profile',
};

// Helper to detect if segment is an ID (UUID, numeric, etc.)
function isIdSegment(segment: string): boolean {
  // UUID pattern
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(segment)) {
    return true;
  }
  // Numeric ID
  if (/^\d+$/.test(segment)) {
    return true;
  }
  // Short alphanumeric IDs (e.g., abc123)
  if (/^[a-z0-9]{6,}$/i.test(segment) && !/^[a-z]+$/i.test(segment)) {
    return true;
  }
  return false;
}

// Get human-readable label for segments
function getSegmentLabel(segment: string): string {
  if (isIdSegment(segment)) {
    return 'Detail';
  }
  return routeLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);
}

export function PathBreadcrumbs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isMobile = useIsMobile();

  // Split pathname into segments, filter empty strings
  const segments = pathname.split('/').filter(Boolean);
  // Don't render breadcrumbs on home page
  if (segments.length === 0) {
    return null;
  }

  // Build breadcrumb items from pathname segments
  const breadcrumbs: BreadcrumbConfig[] = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/');
    const label = getSegmentLabel(segment);
    return { label, href };
  });

  // Mobile: Collapse middle items into dropdown
  if (isMobile && breadcrumbs.length > 2) {
    const firstItem = breadcrumbs[0];
    const lastItem = breadcrumbs[breadcrumbs.length - 1];
    const middleItems = breadcrumbs.slice(1, -1);

    return (
      <Breadcrumb>
        <BreadcrumbList className='flex-nowrap'>
          {/* Home */}
          <BreadcrumbItem>
            <BreadcrumbLink
              render={<Link href={`/application?${searchParams.toString()}`} />}
            >
              <Home className='size-4' />
            </BreadcrumbLink>
          </BreadcrumbItem>

          <BreadcrumbSeparator />

          {/* First segment */}
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href={firstItem.href as Route} />}>
              <span className='truncate'>{firstItem.label}</span>
            </BreadcrumbLink>
          </BreadcrumbItem>

          {/* Ellipsis dropdown for middle items */}
          {middleItems.length > 0 && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <DropdownMenu>
                  <DropdownMenuTrigger className='flex items-center gap-1'>
                    <BreadcrumbEllipsis />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align='start'>
                    {middleItems.map((item) => (
                      <DropdownMenuItem key={item.href}>
                        <Link href={item.href as Route}>{item.label}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </BreadcrumbItem>
            </>
          )}

          <BreadcrumbSeparator />

          {/* Last segment (current page) */}
          <BreadcrumbItem>
            <BreadcrumbPage className='truncate'>{lastItem.label}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    );
  }

  // Desktop: Full breadcrumbs
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink
            render={<Link href={`/application?${searchParams.toString()}`} />}
          >
            <Home className='size-5' />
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
