import { SearchParamsAsString } from '@/types/common';

export interface ReportSummary {
  totalApplications: number;
  completedApplications: number;
  canceledApplications: number;
  inProgressApplications: number;
  completionRate: number; // percentage 0–100
  avgTurnaroundDays: number;
}

export interface MonthlyTrendPoint {
  month: string; // e.g. "Jan 2025"
  submitted: number;
  completed: number;
}

export interface RevenueItem {
  month: string;
  revenue: number;
}

export interface CompletionRateItem {
  status: string;
  count: number;
  fill: string;
}

export type CentralLabService = 'durian_check' | 'cadmium' | 'pesticide_fruits';

export const CentralLabServiceLabel: Record<CentralLabService, string> = {
  durian_check: 'Durian Check',
  cadmium: 'Cadmium',
  pesticide_fruits: 'Pesticide Fruits',
};

export const CentralLabBranches = [
  'Bangkok Branch',
  'Chiang Mai Branch',
  'Chonburi Branch',
  'Khon Kaen Branch',
  'Hat Yai Branch',
] as const;

export type CentralLabStatus = 'pending' | 'approved' | 'rejected' | 'processing';

export const CentralLabStatusLabel: Record<CentralLabStatus, string> = {
  pending: 'Pending',
  approved: 'Approved',
  rejected: 'Rejected',
  processing: 'Processing',
};

export interface CentralLabRecord {
  id: string;
  applicationId: string;
  service: CentralLabService;
  farmerName: string;
  phoneNumber: string;
  createdDate: string; // ISO date string
  branch: string;
  amount: string; // e.g. "฿ 1,200"
  approvedDate: string | null;
  approvedBy: string | null;
  receiptPaymentUrl: string | null;
  status: CentralLabStatus;
}

export interface CentralLabFilter {
  q?: string;
  status?: CentralLabStatus;
  service?: CentralLabService | string;
  branch?: string;
  fromDate?: string;
  toDate?: string;
  page?: number;
  pageSize?: number;
}

export interface ReportApiRequestParam {
  from_date: number; // unix timestamp
  to_date: number; // unix timestamp
}

export interface ReportSearchParams {
  fromDate: string;
  toDate: string;
  page: string;
  size: string;
  q?: string;
  service?: string;
  branch?: string;
}

export interface ReportPageProps extends PageProps<'/report'> {
  searchParams: Promise<Partial<SearchParamsAsString<ReportSearchParams>>>;
}
