import { Route } from 'next';
import { redirect } from 'next/navigation';

import { getAdminAssignedBranch } from '@/features/branch/queries';
import { isSuperAdmin } from '@/lib/auth-utils';
import { getCurrentUserOrNull } from '@/utils/api.server';

export default async function AdminOverviewPage() {
  const user = await getCurrentUserOrNull();

  // Super admin goes to all-branches overview
  if (isSuperAdmin(user)) {
    redirect('/overview');
  }

  // Admin goes to their assigned branch detail
  const assignedBranch = await getAdminAssignedBranch();
  redirect(`/branch-details/${assignedBranch}` as Route);
}
