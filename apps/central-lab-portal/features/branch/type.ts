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

export type ApplicationStatus = 'pending' | 'processing' | 'completed' | 'rejected' | 'cancelled';

export interface BranchFilterParams {
  startDate?: Date;
  endDate?: Date;
  status?: ApplicationStatus[];
}

export interface StatusDistribution {
  status: ApplicationStatus;
  count: number;
  percentage: number;
}

export interface ApplicationTrendData {
  date: string;
  count: number;
  completed: number;
  pending: number;
}

export interface RevenueData {
  date: string;
  amount: number;
}

export interface StaffWorkload {
  staffId: string;
  staffName: string;
  applicationCount: number;
}

export interface EnhancedBranchStats extends BranchStats {
  avgProcessingTime: number;
  activeStaff: number;
  applicationsPerStaff: number;
  totalRevenue: number;
  completionRate: number;
  statusDistribution: StatusDistribution[];
  applicationTrend: ApplicationTrendData[];
  revenueTrend: RevenueData[];
  staffWorkload: StaffWorkload[];
}

export interface BranchLocation {
  branch: CentralLabBranch;
  lat: number;
  lng: number;
  address: string;
  addressTh?: string;
}

export interface EnhancedBranchOverviewData {
  totalAllBranches: number;
  totalApplications: number;
  totalRevenue: number;
  avgProcessingTime: number;
  completionRate: number;
  branches: EnhancedBranchStats[];
  overallStatusDistribution: StatusDistribution[];
}
