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

  if (!isSuperAdmin(user)) {
    redirect(`/central-lab/application` as Route);
  }

  const selectedBranch = await getSelectedBranch();
  if (!selectedBranch || selectedBranch === 'all') {
    redirect(`/central-lab/overview` as Route);
  } else {
    redirect(`/central-lab/branch-details?branch=${selectedBranch}` as Route);
  }
}
