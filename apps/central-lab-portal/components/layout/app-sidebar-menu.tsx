'use client';

import { type Route } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { IconSearch } from '@tabler/icons-react';
import { ChevronRight, MessageSquarePlus } from 'lucide-react';

import { CommandPalette } from '@/components/layout/command-palette';
import { NavigationSubmenu } from '@/components/layout/navigation-submenu';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarSeparator,
  useSidebar,
} from '@/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { isSuperAdmin } from '@/lib/auth-utils';
import {
  NavigationItem,
  shouldShowItem,
  sidebarNavigationSections,
} from '@/lib/sidebar.config';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/providers/locale-context';
import { User } from '@/types/user';

const baseNavClass = 'rounded-lg hover:bg-sidebar-accent';
const activeNavClass = 'border-border bg-accent hover:bg-accent';

export function AppSidebarMenu({ user }: { user?: User }) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const { state } = useSidebar();
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());
  const [openPopovers, setOpenPopovers] = useState<Set<string>>(new Set());
  const [commandOpen, setCommandOpen] = useState(false);
  const isCollapsed = state === 'collapsed';

  const getPathname = (url: string) => {
    try {
      return new URL(url, 'http://localhost').pathname;
    } catch {
      return url.split('?')[0];
    }
  };

  const isCurrentPage = (href: string) => {
    const currentPath = getPathname(pathname);
    const targetPath = getPathname(href);
    return currentPath === targetPath;
  };

  const isUnderPath = (href: string) => {
    const currentPath = getPathname(pathname);
    const targetPath = getPathname(href);
    return currentPath.startsWith(targetPath + '/') || currentPath === targetPath;
  };

  const hasActiveChild = (item: NavigationItem): boolean => {
    if (!item.children) return false;
    return item.children.some(
      (child) => isCurrentPage(child.href) || (child.children && hasActiveChild(child))
    );
  };

  const isItemActive = (item: NavigationItem): boolean => {
    if (!item.children || item.children.length === 0) {
      return isUnderPath(item.href);
    }
    return isCurrentPage(item.href) || hasActiveChild(item);
  };

  const toggleItem = (href: string) => {
    setOpenItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(href)) {
        newSet.delete(href);
      } else {
        newSet.add(href);
      }
      return newSet;
    });
  };

  const handleNavigationClick = (e: React.MouseEvent, item: NavigationItem) => {
    if (item.children && item.children.length > 0) {
      e.preventDefault();
      toggleItem(item.href);
    } else if (isCurrentPage(item.href)) {
      e.preventDefault();
    }
  };

  return (
    <SidebarContent className='overflow-x-hidden overflow-y-auto'>
      {/* Search trigger */}
      <SidebarGroup className='py-2'>
        <SidebarGroupContent>
          {isCollapsed ? (
            <div className='flex justify-center'>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      variant='ghost'
                      size='icon'
                      className='size-10 rounded-lg'
                      onClick={() => setCommandOpen(true)}
                    />
                  }
                >
                  <IconSearch className='size-5' />
                </TooltipTrigger>
                <TooltipContent
                  side='right'
                  className='**:data-[slot=tooltip-arrow]:hidden'
                >
                  Search (⌘K)
                </TooltipContent>
              </Tooltip>
            </div>
          ) : (
            <Button
              variant='outline'
              className='w-full justify-start gap-2 text-muted-foreground font-normal border-input/50 hover:bg-accent/50'
              onClick={() => setCommandOpen(true)}
            >
              <IconSearch className='size-4' />
              <span>Search...</span>
              <kbd className='ml-auto pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground'>
                <span className='text-xs'>⌘</span>K
              </kbd>
            </Button>
          )}
        </SidebarGroupContent>
      </SidebarGroup>

      <CommandPalette user={user} open={commandOpen} onOpenChange={setCommandOpen} />

      {/* New application submit */}
      {!isSuperAdmin(user) && <NewApplicationItem isCollapsed={isCollapsed} />}

      {/* Navigation Sections */}
      {sidebarNavigationSections.map((section) => (
        <div key={section.label}>
          <SidebarGroup className='flex-1'>
            <SidebarGroupLabel
              className={cn(
                'text-xs text-muted-foreground uppercase tracking-wider',
                isCollapsed && 'sr-only'
              )}
            >
              {t(section.label)}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <div className='flex flex-col gap-1'>
                {section.items
                  .filter((item) => shouldShowItem(item, user))
                  .map((item) => {
                    const isActive = isItemActive(item);
                    const isOpen = openItems.has(item.href) || hasActiveChild(item);
                    const hasChildren = item.children && item.children.length > 0;

                    if (hasChildren) {
                      const isPopoverOpen = openPopovers.has(item.href);

                      return (
                        <Collapsible
                          key={item.href}
                          open={isOpen}
                          onOpenChange={() => toggleItem(item.href)}
                        >
                          {isCollapsed ? (
                            <Popover
                              open={isPopoverOpen}
                              onOpenChange={(open) => {
                                setOpenPopovers((prev) => {
                                  const newSet = new Set(prev);
                                  if (open) {
                                    newSet.add(item.href);
                                  } else {
                                    newSet.delete(item.href);
                                  }
                                  return newSet;
                                });
                              }}
                            >
                              <div className='flex justify-center'>
                                <Tooltip>
                                  <TooltipTrigger
                                    render={
                                      <PopoverTrigger
                                        render={
                                          <Button
                                            variant={isActive ? 'outline' : 'ghost'}
                                            size='icon'
                                            onClick={(e) =>
                                              handleNavigationClick(e, item)
                                            }
                                            className={cn(
                                              'size-10',
                                              baseNavClass,
                                              isActive && activeNavClass
                                            )}
                                          />
                                        }
                                      />
                                    }
                                  >
                                    <item.icon className='size-5' />
                                  </TooltipTrigger>
                                  <TooltipContent
                                    side='right'
                                    className='**:data-[slot=tooltip-arrow]:hidden'
                                  >
                                    {t(item.title)}
                                  </TooltipContent>
                                </Tooltip>
                              </div>
                              <PopoverContent
                                side='right'
                                align='start'
                                sideOffset={8}
                                className='w-full p-2'
                              >
                                <div className='text-sm font-medium mb-2 px-2'>
                                  {t(item.title)}
                                </div>
                                <NavigationSubmenu
                                  items={item.children!}
                                  isCurrentPage={isCurrentPage}
                                  onItemClick={() => {
                                    setOpenPopovers((prev) => {
                                      const newSet = new Set(prev);
                                      newSet.delete(item.href);
                                      return newSet;
                                    });
                                  }}
                                />
                              </PopoverContent>
                            </Popover>
                          ) : (
                            <>
                              <div className='flex items-center gap-1'>
                                <Button
                                  variant={isActive ? 'outline' : 'ghost'}
                                  onClick={(e) => handleNavigationClick(e, item)}
                                  className={cn(
                                    'flex-1 justify-start gap-2',
                                    baseNavClass,
                                    isActive && activeNavClass
                                  )}
                                >
                                  <item.icon className='size-5' />
                                  <span>{t(item.title)}</span>
                                </Button>
                                <CollapsibleTrigger
                                  render={
                                    <Button
                                      variant='ghost'
                                      size='icon'
                                      className='size-9 shrink-0'
                                    />
                                  }
                                >
                                  <ChevronRight
                                    className={cn(
                                      'size-4 transition-transform duration-200',
                                      isOpen && 'rotate-90'
                                    )}
                                  />
                                  <span className='sr-only'>Toggle</span>
                                </CollapsibleTrigger>
                              </div>
                              <CollapsibleContent>
                                <NavigationSubmenu
                                  items={item.children!}
                                  isCurrentPage={isCurrentPage}
                                />
                              </CollapsibleContent>
                            </>
                          )}
                        </Collapsible>
                      );
                    }

                    // Regular navigation item (no children)
                    if (isCollapsed) {
                      return (
                        <div key={item.href} className='flex justify-center'>
                          <Tooltip>
                            <TooltipTrigger
                              render={
                                <Button
                                  nativeButton={false}
                                  variant={isActive ? 'outline' : 'ghost'}
                                  size='icon'
                                  className={cn(
                                    'size-10',
                                    baseNavClass,
                                    isActive && activeNavClass
                                  )}
                                  render={<Link href={item.href as Route} />}
                                  onClick={(e) => {
                                    if (isCurrentPage(item.href)) {
                                      e.preventDefault();
                                    }
                                  }}
                                />
                              }
                            >
                              <item.icon className='size-5' />
                            </TooltipTrigger>
                            <TooltipContent
                              side='right'
                              className='**:data-[slot=tooltip-arrow]:hidden'
                            >
                              {t(item.title)}
                            </TooltipContent>
                          </Tooltip>
                        </div>
                      );
                    }

                    return (
                      <Button
                        key={item.href}
                        nativeButton={false}
                        variant={isActive ? 'outline' : 'ghost'}
                        className={cn(
                          'w-full justify-start gap-2',
                          baseNavClass,
                          isActive && activeNavClass
                        )}
                        render={<Link href={item.href as Route} />}
                        onClick={(e) => {
                          if (isCurrentPage(item.href)) {
                            e.preventDefault();
                          }
                        }}
                      >
                        <item.icon className='size-5' />
                        <span>{t(item.title)}</span>
                        {item.badge && (
                          <Badge
                            variant='secondary'
                            className='ml-auto bg-primary/10 text-primary'
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </Button>
                    );
                  })}
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
          {/* {sectionIndex < sidebarNavigationSections.length - 1 && (
            <SidebarSeparator />
          )} */}
        </div>
      ))}
    </SidebarContent>
  );
}

function NewApplicationItem({ isCollapsed }: { isCollapsed: boolean }) {
  return (
    <>
      <SidebarGroup className='py-4'>
        <SidebarGroupLabel
          className={cn(
            'text-xs text-muted-foreground uppercase tracking-wider',
            isCollapsed && 'sr-only'
          )}
        >
          Demo only
        </SidebarGroupLabel>
        <SidebarGroupContent className='px-0'>
          {isCollapsed ? (
            <div className='flex justify-center py-2'>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      nativeButton={false}
                      variant='outline'
                      size='icon'
                      className='size-10 rounded-lg border-dashed hover:border-solid hover:bg-accent/50'
                      render={<Link href={'/application/new' as Route} />}
                    />
                  }
                >
                  <MessageSquarePlus className='size-5' />
                </TooltipTrigger>
                <TooltipContent side='right'>New Application</TooltipContent>
              </Tooltip>
            </div>
          ) : (
            <Button
              nativeButton={false}
              variant='outline'
              className='w-full justify-start gap-2 border-dashed hover:border-solid hover:bg-accent/50'
              render={<Link href={'/application/new' as Route} />}
            >
              <MessageSquarePlus className='size-4' />
              <span>New Application</span>
            </Button>
          )}
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarSeparator />
    </>
  );
}
