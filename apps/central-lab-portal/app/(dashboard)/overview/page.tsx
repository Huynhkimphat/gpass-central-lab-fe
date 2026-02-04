import { redirect } from 'next/navigation';

import { BranchOverviewDashboard } from '@/features/branch/components/branch-overview';
import { isSuperAdmin } from '@/lib/auth-utils';
import { getCurrentUserOrNull } from '@/utils/api.server';

type PageProps = {
  searchParams: Promise<{ startDate?: string; endDate?: string }>;
};

export default async function CentralLabOverviewPage({ searchParams }: PageProps) {
  const user = await getCurrentUserOrNull();

  // Only super admin can access this page
  if (!isSuperAdmin(user)) {
    redirect('/application');
  }

  return <BranchOverviewDashboard searchParams={searchParams} />;
}
