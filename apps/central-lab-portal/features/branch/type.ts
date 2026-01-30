import { CentralLabBranch } from '@/types/central-lab-form';

export type BranchValue = CentralLabBranch | 'all';

export interface BranchOption {
  value: BranchValue;
  label: string;
  labelTh?: string;
}

export interface BranchStats {
  branch: CentralLabBranch;
  branchLabel: string;
  totalApplications: number;
  completedApplications: number;
  pendingApplications: number;
  thisMonthApplications: number;
  lastMonthApplications: number;
}

export interface BranchOverviewData {
  totalAllBranches: number;
  branches: BranchStats[];
}

export interface BranchOverviewResponse {
  message: string;
  data: BranchOverviewData;
}
