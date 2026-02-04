import { Route } from 'next';
import { redirect } from 'next/navigation';

import { isSuperAdmin } from '@/lib/auth-utils';
import { getSelectedBranch } from '@/lib/cookies';
import { getCurrentUserOrNull } from '@/utils/api.server';

export async function GET() {
  const user = await getCurrentUserOrNull();

  if (!user) {
    redirect(`/central-lab/auth/login` as Route);
  }

  // Redirect super admin to overview page when viewing all branches
  const selectedBranch = await getSelectedBranch();
  if (isSuperAdmin(user) && (!selectedBranch || selectedBranch === 'all')) {
    redirect(`/central-lab/overview` as Route);
  }

  redirect(`/central-lab/application` as Route);
}
