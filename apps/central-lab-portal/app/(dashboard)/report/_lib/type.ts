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

export interface TurnaroundTrendPoint {
  month: string;
  days: number;
}

export interface ServiceDistributionItem {
  name: string;
  value: number;
  fill: string;
}

export interface CompletionRateItem {
  label: string;
  [key: string]: string | number;
}

export interface VolumePoint {
  month: string; // e.g. "Jan 2024"
  durian: number;
  cadmium: number;
  pesticide: number;
  total: number;
}

export interface RevenuePoint {
  label: string;
  durian: number;
  cadmium: number;
  pesticide: number;
  total: number;
}

export type CentralLabService =
  | 'durian-check'
  | 'cadmium'
  | 'pesticide-fruits'
  | 'general-fruits';

export const CentralLabServiceLabel: Record<CentralLabService, string> = {
  'durian-check': 'Durian Check',
  'pesticide-fruits': 'Pesticide Fruits',
  cadmium: 'Cadmium',
  'general-fruits': 'General Fruits',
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
  rejectedDate?: string | null;
  rejectedBy?: string | null;
  rejectReason?: string | null;
  receiptPaymentUrl: string | null;
  status: CentralLabStatus;
  method?: string;
  sampleType?: string;
  priority?: 'Normal' | 'High' | 'Urgent';
  testParameters?: string;
  resultValue?: string;
  unit?: string;
  complianceStatus?: 'Stable' | 'Critical' | 'Within MRL' | 'Exceeds MRL';
  farmName: string;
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
  granularity?: 'day' | 'week' | 'month' | 'year';
  service?: string;
  branch?: string;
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
