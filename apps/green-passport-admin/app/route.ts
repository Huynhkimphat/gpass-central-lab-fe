import { Route } from 'next';
import { redirect } from 'next/navigation';

import { getCurrentUserWithError } from '@/utils/api.server';

export async function GET() {
  const { user, error } = await getCurrentUserWithError();

  if (!user) {
    const loginUrl = error
      ? (`/green-passport-admin/auth/login?error=${error}` as Route)
      : (`/green-passport-admin/auth/login` as Route);
    redirect(loginUrl);
  }

  redirect(`/green-passport-admin/account` as Route);

}
