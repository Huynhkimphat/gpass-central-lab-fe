'use client';

import Image from 'next/image';
import { useActionState } from 'react';

import { LoginState, loginAction } from '@/app/actions/login';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthTransition } from '@/providers/auth-transition-context';
import { useTranslation } from '@/providers/locale-context';

export default function FormLogin() {
  const { t } = useTranslation();
  const { startAuthTransition, isPending: isAuthPending } = useAuthTransition();

  const [state, formAction, isActionPending] = useActionState<
    LoginState | null,
    FormData
  >(loginAction, null);

  const isPending = isActionPending || isAuthPending;

  return (
    <div className='flex min-h-screen'>
      {/* Left side - Background image (3/10) */}
      <div className='hidden lg:flex lg:w-4/10 relative'>
        <Image
          src='/central-lab/login_background.png'
          alt='Login background'
          fill
          className='object-cover object-bottom'
          preload
        />
      </div>

      {/* Right side - Login form (7/10) */}
      <div className='w-full lg:w-6/10 flex flex-col items-center justify-center bg-white dark:bg-gray-900 p-8 lg:p-16'>
        {/* Form centered */}
        <div className='w-full max-w-md'>
          <div className='flex items-center gap-4 mb-1'>
            <Image
              src='/central-lab/central-lab-logo.png'
              alt='Central Lab logo'
              width={80}
              height={80}
              preload
            />
            <div>
              <h1 className='text-2xl font-bold'>{t('login.title')}</h1>
              <p className='text-muted-foreground mt-1'>{t('login.description')}</p>
            </div>
          </div>
          <div className='mb-8' />

          <form
            action={(formData) => {
              startAuthTransition(async () => {
                formAction(formData);
              }, '');
            }}
            className='space-y-4'
          >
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
                defaultValue='admin-user@example.com'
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
                defaultValue='password'
                required
                className={state?.fieldErrors?.password ? 'border-red-500' : ''}
              />
              {state?.fieldErrors?.password && (
                <p className='text-sm text-red-500'>{state.fieldErrors.password[0]}</p>
              )}
            </div>

            <Button
              type='submit'
              size='lg'
              className='w-full h-[48px]'
              disabled={isPending}
            >
              {isPending ? t('login.signing-in') : t('login.sign-in-button')}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
