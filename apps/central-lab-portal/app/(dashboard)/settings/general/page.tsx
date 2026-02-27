'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';

import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { setLocale } from '@/lib/cookies';
import { i18n, localeConfig } from '@/lib/i18n';
import { Locale } from '@/lib/locale.server';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/providers/locale-context';

const themeOptions = [
  {
    value: 'system',
    label: 'System',
    description: 'Automatically match your system settings',
    icon: Monitor,
  },
  {
    value: 'light',
    label: 'Light',
    description: 'Light mode for daytime use',
    icon: Sun,
  },
  {
    value: 'dark',
    label: 'Dark',
    description: 'Dark mode for nighttime use',
    icon: Moon,
  },
];

export default function GeneralSettingsPage() {
  const { theme, setTheme } = useTheme();
  const { locale } = useTranslation();
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleLocaleChange = (newLocale: Locale) => {
    startTransition(async () => {
      await setLocale(newLocale);
      router.refresh();
    });
  };

  return (
    <div className='space-y-6'>
      {/* Theme Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
          <CardDescription>Choose how the application looks to you</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={theme}
            onValueChange={setTheme}
            className='grid gap-3 sm:grid-cols-3'
          >
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = theme === option.value;

              return (
                <Label
                  key={option.value}
                  htmlFor={`theme-${option.value}`}
                  className={cn(
                    'flex cursor-pointer flex-col items-center gap-3 rounded-lg border-2 p-4 transition-colors hover:bg-accent',
                    isSelected
                      ? 'border-primary bg-accent'
                      : 'border-transparent bg-muted/50'
                  )}
                >
                  <div
                    className={cn(
                      'flex size-12 items-center justify-center rounded-full',
                      isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted'
                    )}
                  >
                    <Icon className='size-6' />
                  </div>
                  <div className='flex items-center gap-2'>
                    <RadioGroupItem value={option.value} id={`theme-${option.value}`} />
                    <span className='font-medium'>{option.label}</span>
                  </div>
                  <span className='text-center text-xs text-muted-foreground'>
                    {option.description}
                  </span>
                  {isSelected && (
                    <Check className='absolute right-3 top-3 size-4 text-primary' />
                  )}
                </Label>
              );
            })}
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Language Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Language</CardTitle>
          <CardDescription>
            Select your preferred language for the interface
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup
            value={locale}
            onValueChange={(value) => handleLocaleChange(value as Locale)}
            disabled={isPending}
            className='grid gap-3 sm:grid-cols-2'
          >
            {i18n.locales.map((loc) => {
              const config = localeConfig[loc];
              const isSelected = locale === loc;

              return (
                <Label
                  key={loc}
                  htmlFor={`locale-${loc}`}
                  className={cn(
                    'flex cursor-pointer items-center gap-4 rounded-lg border-2 p-4 transition-colors hover:bg-accent',
                    isSelected
                      ? 'border-primary bg-accent'
                      : 'border-transparent bg-muted/50',
                    isPending && 'pointer-events-none opacity-50'
                  )}
                >
                  <span className='text-3xl'>{config.flag}</span>
                  <div className='flex flex-1 items-center gap-2'>
                    <RadioGroupItem value={loc} id={`locale-${loc}`} />
                    <span className='font-medium'>{config.name}</span>
                  </div>
                  {isSelected && <Check className='size-4 text-primary' />}
                </Label>
              );
            })}
          </RadioGroup>
          {isPending && (
            <p className='mt-3 text-sm text-muted-foreground'>Changing language...</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
