'use client';

import { type Route } from 'next';
import Link from 'next/link';
import { useTransition } from 'react';

import {
  Check,
  ChevronsUpDown,
  HelpCircle,
  Languages,
  LogOut,
  Monitor,
  Moon,
  Settings as SettingsIcon,
  Sun,
  User as UserIcon,
} from 'lucide-react';
import { useTheme } from 'next-themes';

import { logout } from '@/app/actions/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import { setLocale } from '@/lib/cookies';
import { type Locale, i18n, localeConfig } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { useAuthTransition } from '@/providers/auth-transition-context';
import { useTranslation } from '@/providers/locale-context';
import { User } from '@/types/user';

interface AppSidebarFooterProps {
  user?: User;
}

export function AppSidebarFooter({ user }: AppSidebarFooterProps) {
  const { state } = useSidebar();
  const { locale } = useTranslation();
  const { setTheme, resolvedTheme, theme } = useTheme();
  const [isPending, startTransition] = useTransition();
  const { startAuthTransition } = useAuthTransition();
  const isCollapsed = state === 'collapsed';

  const handleLogout = () => {
    startAuthTransition(async () => {
      await logout();
    }, 'Logging out');
  };

  const handleLocaleChange = (newLocale: Locale) => {
    startTransition(async () => {
      await setLocale(newLocale);
      startTransition(() => {
        window.location.reload();
      });
    });
  };

  const getInitial = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  const userName =
    user?.name || (user?.firstName ? `${user.firstName} ${user.lastName || ''}` : 'User');
  const userEmail = user?.email || 'user@example.com';
  const userInitial = getInitial(userName);

  return (
    <SidebarFooter className='border-t border-sidebar-border'>
      <SidebarMenu>
        <SidebarMenuItem className={cn(isCollapsed && 'flex justify-center')}>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <SidebarMenuButton
                  size='lg'
                  className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
                />
              }
            >
              <Avatar className='size-8 rounded-lg'>
                <AvatarImage src={user?.avatar} alt={userName} />
                <AvatarFallback className='rounded-lg bg-sidebar-primary text-sidebar-primary-foreground text-sm font-semibold'>
                  {userInitial}
                </AvatarFallback>
              </Avatar>
              {!isCollapsed && (
                <>
                  <div className='grid flex-1 text-left text-sm leading-tight'>
                    <span className='truncate font-semibold'>{userName}</span>
                    <span className='truncate text-xs text-sidebar-foreground/60'>
                      {userEmail}
                    </span>
                  </div>
                  <ChevronsUpDown className='ml-auto size-4 text-sidebar-foreground/50' />
                </>
              )}
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className='w-[--radix-dropdown-menu-trigger-width] border min-w-64 rounded-lg'
              side={isCollapsed ? 'right' : 'top'}
              align={isCollapsed ? 'end' : 'start'}
              sideOffset={4}
            >
              {/* User Info Header */}
              <DropdownMenuGroup>
                <DropdownMenuLabel className='p-0 font-normal'>
                  <div className='flex items-center gap-3 px-2 py-2.5'>
                    <Avatar className='size-10 rounded-lg ring-2 ring-primary/20'>
                      <AvatarImage src={user?.avatar} alt={userName} />
                      <AvatarFallback className='rounded-lg bg-primary text-primary-foreground text-base font-semibold'>
                        {userInitial}
                      </AvatarFallback>
                    </Avatar>
                    <div className='grid flex-1 text-left leading-tight'>
                      <span className='truncate font-semibold text-sm'>{userName}</span>
                      <span className='truncate text-xs text-muted-foreground'>
                        {userEmail}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              {/* Profile & Settings */}
              <DropdownMenuItem
                render={<Link href={'/profile' as Route} />}
                className='cursor-pointer gap-2 hover:bg-sidebar-accent'
              >
                <UserIcon className='size-4' />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem
                render={<Link href={'/settings' as Route} />}
                className='cursor-pointer gap-2'
              >
                <SettingsIcon className='size-4' />
                Settings
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              {/* Theme Switcher */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger className='gap-2'>
                  {resolvedTheme === 'dark' ? (
                    <Moon className='size-4' />
                  ) : (
                    <Sun className='size-4' />
                  )}
                  Theme
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem
                    onClick={() => setTheme('light')}
                    className='cursor-pointer gap-2'
                  >
                    <Sun className='size-4' />
                    Light
                    {theme === 'light' && <Check className='ml-auto size-4' />}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setTheme('dark')}
                    className='cursor-pointer gap-2'
                  >
                    <Moon className='size-4' />
                    Dark
                    {theme === 'dark' && <Check className='ml-auto size-4' />}
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => setTheme('system')}
                    className='cursor-pointer gap-2'
                  >
                    <Monitor className='size-4' />
                    System
                    {theme === 'system' && <Check className='ml-auto size-4' />}
                  </DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              {/* Language Switcher */}
              <DropdownMenuSub>
                <DropdownMenuSubTrigger className='gap-2'>
                  <Languages className='size-4' />
                  Language
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  {i18n.locales.map((loc) => (
                    <DropdownMenuItem
                      key={loc}
                      onClick={() => handleLocaleChange(loc)}
                      className='cursor-pointer gap-2'
                      disabled={isPending}
                    >
                      <span>{localeConfig[loc].flag}</span>
                      {localeConfig[loc].name}
                      {locale === loc && <Check className='ml-auto size-4' />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>

              <DropdownMenuSeparator />

              {/* Keyboard Shortcuts */}
              {/* <DropdownMenuItem className='cursor-pointer gap-2'>
                <Keyboard className='size-4' />
                Keyboard shortcuts
                <span className='ml-auto text-xs text-muted-foreground'>?</span>
              </DropdownMenuItem> */}

              {/* Help & Support */}
              <DropdownMenuItem
                render={<Link href={'/help' as Route} />}
                className='cursor-pointer gap-2'
              >
                <HelpCircle className='size-4' />
                Help & support
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              {/* Logout */}
              <DropdownMenuItem
                onClick={handleLogout}
                className='cursor-pointer gap-2 text-destructive focus:text-destructive'
              >
                <LogOut className='size-4' />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );
}
