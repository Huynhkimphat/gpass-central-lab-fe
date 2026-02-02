import { BranchDetailsAnalytics } from '@/features/branch/components/branch-details-analytics';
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

  return <BranchDetailsAnalytics branch={branch} searchParams={searchParams} />;
}
