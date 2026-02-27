import { Route } from 'next';
import { redirect } from 'next/navigation';

import { isSuperAdmin } from '@/lib/auth-utils';
import { getSelectedBranch } from '@/lib/cookies';
import { getCurrentUserWithError } from '@/utils/api.server';

export default async function RootPage() {
  const { user, error } = await getCurrentUserWithError();

  if (!user) {
    const loginUrl = error
      ? (`/auth/login?error=${error}` as Route)
      : (`/auth/login` as Route);
    redirect(loginUrl);
  }

  if (!isSuperAdmin(user)) {
    redirect(`/application` as Route);
  }

  const selectedBranch = await getSelectedBranch();
  if (!selectedBranch || selectedBranch === 'all') {
    redirect(`/overview` as Route);
  } else {
    redirect(`/branch-details?branch=${selectedBranch}` as Route);
  }
}
