import { Route } from 'next';
import { redirect } from 'next/navigation';

import { getCurrentUserOrNull } from '@/app/actions/auth';

import FormLogin from './_components/form-login';

export default async function LoginPage() {
  const user = await getCurrentUserOrNull();
  if (user) {
    redirect(`/application` as Route);
  }

  return <FormLogin />;
}
