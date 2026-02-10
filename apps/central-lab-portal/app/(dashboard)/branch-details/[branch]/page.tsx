import { logBranchDetailsView } from '@/features/audit/actions';
import { BranchDetailsAnalytics } from '@/features/branch/components/branch-details-analytics';
import { getBranchLabel } from '@/features/branch/config';
import ConfigWrapper from '@/providers/config-wrapper';
import { CentralLabBranch } from '@/types/central-lab-form';

interface BranchDetailsPageProps {
  params: Promise<{
    branch: CentralLabBranch;
  }>;
  searchParams: Promise<{ startDate?: string; endDate?: string }>;
}

export default async function BranchDetailsPage({
  params,
  searchParams,
}: BranchDetailsPageProps) {
  const { branch } = await params;
  const branchLabel = getBranchLabel(branch, 'en');

  // Log audit event (fire and forget - don't block rendering)
  const resolvedSearchParams = await searchParams;
  logBranchDetailsView(branch, branchLabel, {
    startDate: resolvedSearchParams.startDate,
    endDate: resolvedSearchParams.endDate,
  });

  return (
    <ConfigWrapper>
      <BranchDetailsAnalytics branch={branch} searchParams={searchParams} />
    </ConfigWrapper>
  );
}
