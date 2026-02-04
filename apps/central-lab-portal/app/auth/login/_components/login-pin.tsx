'use client';

import Form from 'next/form';
import { useActionState, useState } from 'react';

import { PinLoginState } from '@dt/auth';
import { Info } from 'lucide-react';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useTranslation } from '@/providers/locale-context';

import { loginPinAction } from '../_lib/actions';

const DEMO_ACCOUNTS = [
  {
    role: 'Super Admin',
    email: 'vien.pham@vnsilicon.net',
    password: '12345Aa@',
  },
  {
    role: 'Admin',
    email: 'vien.pham@vnsilicon.net',
    password: '12345Aa@',
  },
];

export default function LoginWithPIN() {
  const { t } = useTranslation();
  const [state, formAction, isPending] = useActionState<PinLoginState | null, FormData>(
    loginPinAction,
    null
  );
  // const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const fieldErrors = state?.fieldErrors;

  // const fillCredentials = (email: string, password: string) => {
  //   const emailInput = document.getElementById('email') as HTMLInputElement;
  //   const passwordInput = document.getElementById('password') as HTMLInputElement;
  //   if (emailInput) emailInput.value = email;
  //   if (passwordInput) passwordInput.value = password;
  //   setIsPopoverOpen(false);
  // };

  return (
    <Form action={formAction} className='space-y-4'>
      {/* Demo Account Hint */}
      {/* <div className='flex items-center justify-center gap-2 text-sm text-muted-foreground'>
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
                    onClick={() => fillCredentials(account.email, account.password)}
                    className='w-full text-left p-3 rounded-lg border hover:bg-accent transition-colors'
                  >
                    <div className='font-medium text-sm'>{account.role}</div>
                    <div className='text-xs text-muted-foreground mt-1'>
                      {account.email}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div> */}

      {state?.error && !fieldErrors && (
        <Alert variant='destructive'>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      <div className='space-y-2'>
        <Label htmlFor='phone'>Phone</Label>
        <Input
          id='phone'
          name='phone'
          type='text'
          placeholder={'Enter your phone number'}
          disabled={isPending}
          required
          className={fieldErrors?.phone ? 'border-red-500' : ''}
        />
        {fieldErrors?.phone && (
          <p className='text-sm text-red-500'>{fieldErrors.phone[0]}</p>
        )}
      </div>

      <div className='space-y-2'>
        <Label htmlFor='pin'>PIN</Label>
        <Input
          id='pin'
          name='pin'
          type='pin'
          placeholder={'Enter your PIN'}
          disabled={isPending}
          required
          className={fieldErrors?.pin ? 'border-red-500' : ''}
        />
        {fieldErrors?.pin && <p className='text-sm text-red-500'>{fieldErrors.pin[0]}</p>}
      </div>

      <Button type='submit' size='lg' className='w-full h-12' disabled={isPending}>
        {isPending ? t('login.signing-in') : t('login.sign-in-button')}
      </Button>
    </Form>
  );
}
