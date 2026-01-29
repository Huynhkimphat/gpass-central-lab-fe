'use client';

import Form from 'next/form';
import { useActionState } from 'react';

import { loginAction } from '@/app/actions/login';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useTranslation } from '@/providers/locale-context';

import { LoginState } from '../_lib/type';

export default function FormLogin() {
  const { t } = useTranslation();
  const [state, formAction, isPending] = useActionState<LoginState | null, FormData>(
    loginAction,
    null
  );

  const fieldErrors = state?.fieldErrors;

  return (
    <Form action={formAction} className='space-y-4'>
      {state?.error && !fieldErrors && (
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
          className={fieldErrors?.email ? 'border-red-500' : ''}
        />
        {fieldErrors?.email && (
          <p className='text-sm text-red-500'>{fieldErrors.email[0]}</p>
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
          className={fieldErrors?.password ? 'border-red-500' : ''}
        />
        {fieldErrors?.password && (
          <p className='text-sm text-red-500'>{fieldErrors.password[0]}</p>
        )}
      </div>

      <Button type='submit' size='lg' className='w-full h-[48px]' disabled={isPending}>
        {isPending ? t('login.signing-in') : t('login.sign-in-button')}
      </Button>
    </Form>
  );
}
