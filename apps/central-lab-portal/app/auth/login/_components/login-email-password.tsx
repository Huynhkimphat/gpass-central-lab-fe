'use client';

import Form from 'next/form';
import { useActionState, useState } from 'react';

import { Info } from 'lucide-react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useTranslation } from '@/providers/locale-context';

import { loginEmailAction } from '../_lib/actions';
import type { PasswordLoginState } from '../_lib/type';

const DEMO_ACCOUNTS = [
  {
    roleLabel: 'Super Admin',
    role: 'super_admin',
    email: 'vien.pham@vnsilicon.net',
    password: '12345Aa@',
  },
  {
    roleLabel: 'Admin',
    role: 'admin',
    email: 'vien.pham@vnsilicon.net',
    password: '12345Aa@',
  },
];

export default function LoginWithPassword({ callbackUrl }: { callbackUrl?: string }) {
  const { t } = useTranslation();

  const [state, formAction, isPending] = useActionState<
    PasswordLoginState | null,
    FormData
  >(loginEmailAction, null);

  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const [selectedRole, setSelectedRole] = useState('');

  const fillCredentials = (email: string, password: string, role: string) => {
    const emailInput = document.getElementById('email') as HTMLInputElement;
    const passwordInput = document.getElementById('password') as HTMLInputElement;
    if (emailInput) emailInput.value = email;
    if (passwordInput) passwordInput.value = password;
    setSelectedRole(role);
    setIsPopoverOpen(false);
  };

  return (
    <Form action={formAction} className='space-y-4 bg-background p-3 rounded-xl'>
      <input type='hidden' name='role' value={selectedRole} />
      <input type='hidden' name='callbackUrl' value={callbackUrl ?? ''} />
      {/* Demo Account Hint */}
      <div className='flex items-center justify-center gap-2 text-sm text-muted-foreground'>
        <Info className='h-4 w-4' />
        <span>Demo environment:</span>
        <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
          <PopoverTrigger
            render={
              <button
                type='button'
                className='text-sm font-semibold text-primary hover:underline'
              >
                View demo accounts
              </button>
            }
          ></PopoverTrigger>
          <PopoverContent className='w-80' align='center'>
            <div className='space-y-3'>
              <div>
                <h4 className='font-semibold text-sm mb-1'>Demo Accounts</h4>
                <p className='text-xs text-muted-foreground'>
                  Click to auto-fill login credentials
                </p>
              </div>
              <div className='space-y-2'>
                {DEMO_ACCOUNTS.map((account) => (
                  <button
                    key={account.email}
                    type='button'
                    onClick={() =>
                      fillCredentials(account.email, account.password, account.role)
                    }
                    className='w-full text-left p-3 rounded-lg border hover:bg-accent transition-colors'
                  >
                    <div className='font-medium text-sm'>{account.roleLabel}</div>
                    <div className='text-xs text-muted-foreground mt-1'>
                      {account.email}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      {state?.error && !state?.fieldErrors && (
        <Alert variant='destructive'>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      <div className='space-y-2'>
        <Label htmlFor='email'>{t('login.email-label')}</Label>
        <Input
          id='email'
          name='email'
          type='email'
          placeholder={t('login.username-placeholder')}
          disabled={isPending}
          required
          className={state?.fieldErrors?.email ? 'border-red-500' : ''}
        />
        {state?.fieldErrors?.email && (
          <p className='text-sm text-red-500'>{state.fieldErrors.email[0]}</p>
        )}
      </div>

      <div className='space-y-2'>
        <Label htmlFor='password'>{t('login.password-label')}</Label>
        <Input
          id='password'
          name='password'
          type='password'
          placeholder={t('login.password-placeholder')}
          disabled={isPending}
          required
          className={state?.fieldErrors?.password ? 'border-red-500' : ''}
        />
        {state?.fieldErrors?.password && (
          <p className='text-sm text-red-500'>{state.fieldErrors.password[0]}</p>
        )}
      </div>

      <Button type='submit' size='lg' className='w-full h-12' disabled={isPending}>
        {isPending ? t('login.signing-in') : t('login.sign-in-button')}
      </Button>
    </Form>
  );
}
