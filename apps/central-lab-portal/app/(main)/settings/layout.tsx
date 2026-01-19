'use client';

import { type Route } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Bell, Settings, Shield } from 'lucide-react';

import { cn } from '@/lib/utils';

const settingsNavItems = [
  {
    title: 'General',
    href: '/settings/general',
    icon: Settings,
    description: 'Theme, language, and display preferences',
  },
  {
    title: 'Notifications',
    href: '/settings/notifications',
    icon: Bell,
    description: 'Manage notification preferences',
  },
  {
    title: 'Security',
    href: '/settings/security',
    icon: Shield,
    description: 'Password and security settings',
  },
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-3xl font-bold tracking-tight'>Settings</h1>
        <p className='text-muted-foreground'>
          Manage your account settings and preferences
        </p>
      </div>

      <div className='flex flex-col gap-8 md:flex-row'>
        {/* Settings Navigation */}
        <aside className='w-full md:w-64 shrink-0'>
          <nav className='flex flex-col gap-1'>
            {settingsNavItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (pathname === '/settings' && item.href === '/settings/general');
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href as Route}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                    isActive
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                  )}
                >
                  <Icon className='size-4' />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Settings Content */}
        <div className='flex-1 min-w-0'>{children}</div>
      </div>
    </div>
  );
}
