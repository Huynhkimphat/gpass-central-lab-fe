'use client';

import { useActionState } from 'react';

import { LoginState, loginAction } from '@/app/actions/login';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
    <div className='flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-900 p-4'>
      <Card className='w-full max-w-md'>
        <CardHeader className='space-y-1'>
          <CardTitle className='text-2xl font-bold text-center'>
            {t('login.title')}
          </CardTitle>
          <CardDescription className='text-center'>
            {t('login.description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            action={(formData) => {
              startAuthTransition(async () => {
                formAction(formData);
              }, '');
            }}
            className='space-y-4'
          >
            {/* Show error alert if there's a general error */}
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

            <Button type='submit' size='lg' className='w-full' disabled={isPending}>
              {isPending ? t('login.signing-in') : t('login.sign-in-button')}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
