import { Route } from 'next';
import { redirect } from 'next/navigation';

import { isSuperAdmin } from '@/lib/auth-utils';
import { getSelectedBranch } from '@/lib/cookies';
import { getCurrentUserWithError } from '@/utils/api.server';

export async function GET() {
  const { user, error } = await getCurrentUserWithError();

  if (!user) {
    const loginUrl = error
      ? (`/central-lab/auth/login?error=${error}` as Route)
      : (`/central-lab/auth/login` as Route);
    redirect(loginUrl);
  }

  // Redirect super admin to overview page when viewing all branches
  const selectedBranch = await getSelectedBranch();
  if (isSuperAdmin(user) && (!selectedBranch || selectedBranch === 'all')) {
    redirect(`/central-lab/overview` as Route);
  }

  redirect(`/central-lab/application` as Route);
}
