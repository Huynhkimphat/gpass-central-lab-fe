import { BranchDetailsAnalytics } from '@/features/branch/components/branch-details-analytics';
import { CentralLabBranch } from '@/types/central-lab-form';

interface BranchDetailsPageProps {
  params: Promise<{
    branch: CentralLabBranch;
  }>;
}

export default async function BranchDetailsPage({ params }: BranchDetailsPageProps) {
  const { branch } = await params;

  return <BranchDetailsAnalytics branch={branch} />;
}
