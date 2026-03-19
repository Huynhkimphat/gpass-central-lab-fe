'use client';

import { type Route } from 'next';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useMemo } from 'react';

import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  type NavigationItem,
  shouldShowItem,
  sidebarNavigationSections,
} from '@/lib/sidebar.config';
import { useTranslation } from '@/providers/locale-context';
import { User } from '@/types/user';

interface CommandPaletteProps {
  user?: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface FlattenedItem {
  title: string;
  href: string;
  icon: NavigationItem['icon'];
  group: string;
}

export function CommandPalette({ user, open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onOpenChange]);

  const items = useMemo(() => {
    const result: { group: string; items: FlattenedItem[] }[] = [];

    for (const section of sidebarNavigationSections) {
      const flatItems: FlattenedItem[] = [];

      for (const item of section.items) {
        if (!shouldShowItem(item, user)) continue;

        if (item.children?.length) {
          for (const child of item.children) {
            if (!shouldShowItem(child, user)) continue;
            flatItems.push({
              title: child.title,
              href: child.href,
              icon: child.icon,
              group: section.label,
            });
          }
        } else {
          flatItems.push({
            title: item.title,
            href: item.href,
            icon: item.icon,
            group: section.label,
          });
        }
      }

      if (flatItems.length > 0) {
        result.push({ group: section.label, items: flatItems });
      }
    }

    return result;
  }, [user]);

  const handleSelect = useCallback(
    (href: string) => {
      onOpenChange(false);
      router.push(href as Route);
    },
    [router, onOpenChange]
  );

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <Command>
        <CommandInput placeholder='Search pages...' />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          {items.map((group) => (
            <CommandGroup key={group.group} heading={t(group.group)}>
              {group.items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={`${t(item.group)} ${t(item.title)}`}
                  onSelect={() => handleSelect(item.href)}
                >
                  <item.icon className='mr-2 size-4' />
                  <span>{t(item.title)}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
