'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { setLocale } from '@/lib/cookies';
import { i18n, localeConfig } from '@/lib/i18n';
import { type Locale } from '@/lib/locale.server';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/providers/locale-context';

interface SettingsGroupButtonProps {
  className?: string;
}

export const SettingsGroupButton = ({ className }: SettingsGroupButtonProps) => {
  const { locale } = useTranslation();
  const { setTheme, theme } = useTheme();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleLocaleChange = (newLocale: Locale) => {
    startTransition(async () => {
      await setLocale(newLocale);
      router.refresh();
    });
  };

  return (
    <div className={cn('flex items-center gap-1', className)}>
      {/* Language Switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant='ghost'
              size='sm'
              className='h-9 w-9 p-0 flex items-center justify-center font-bold text-sm'
              aria-label='Select language'
            >
              <span className='uppercase'>{locale}</span>
            </Button>
          }
        ></DropdownMenuTrigger>
        <DropdownMenuContent align='end'>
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
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Theme Switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant='ghost'
              size='sm'
              className='h-9 w-9 p-0 flex items-center justify-center'
              aria-label='Select theme'
            >
              <Sun className='size-6 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
              <Moon className='absolute size-6 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
            </Button>
          }
        ></DropdownMenuTrigger>
        <DropdownMenuContent align='end'>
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
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
