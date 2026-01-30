import { redirect } from 'next/navigation';

import { getCurrentUserOrNull } from '@/app/actions/auth';
import { BranchOverviewDashboard } from '@/features/branch/components/branch-overview';
import { isSuperAdmin } from '@/lib/auth-utils';

export default async function CentralLabOverviewPage() {
  const user = await getCurrentUserOrNull();

  // Only super admin can access this page
  if (!isSuperAdmin(user)) {
    redirect('/application');
  }

  return <BranchOverviewDashboard />;
}
