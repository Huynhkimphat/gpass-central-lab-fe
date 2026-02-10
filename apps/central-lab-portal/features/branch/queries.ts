import { cache } from 'react';

import { endOfMonth, format, startOfMonth, subDays } from 'date-fns';
import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { getConfig } from '@/lib/config';
import { CentralLabBranch } from '@/types/central-lab-form';
import type { QueryParamsFilter } from '@/types/common';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi } from '@/utils/fetch-api';

import {
  BRANCH_FILTERS_CACHE_TAG,
  BRANCH_METRICS_CACHE_TAG,
  BRANCH_OPTIONS,
  BRANCH_OVERVIEW_CACHE_TAG,
} from './config';
import type {
  ApplicationStatus,
  ApplicationTrendData,
  BranchFilterParams,
  BranchOverviewData,
  BranchOverviewResponse,
  BranchStats,
  EnhancedBranchOverviewData,
  EnhancedBranchStats,
  RevenueData,
  StaffWorkload,
  StatusDistribution,
} from './type';

const EMPTY_OVERVIEW: BranchOverviewData = {
  totalAllBranches: 0,
  branches: [],
};

const APPLICATION_STATUSES: ApplicationStatus[] = [
  'pending',
  'processing',
  'completed',
  'rejected',
  'cancelled',
];

/**
 * Generate status distribution for a branch
 */
function generateStatusDistribution(totalApplications: number): StatusDistribution[] {
  const distribution: StatusDistribution[] = [];
  let remaining = totalApplications;

  // Completed: 50-65%
  const completedCount = Math.floor(totalApplications * (0.5 + Math.random() * 0.15));
  distribution.push({
    status: 'completed',
    count: completedCount,
    percentage: (completedCount / totalApplications) * 100,
  });
  remaining -= completedCount;

  // Pending: 20-30%
  const pendingCount = Math.min(
    Math.floor(totalApplications * (0.2 + Math.random() * 0.1)),
    remaining
  );
  distribution.push({
    status: 'pending',
    count: pendingCount,
    percentage: (pendingCount / totalApplications) * 100,
  });
  remaining -= pendingCount;

  // Processing: 10-15%
  const processingCount = Math.min(
    Math.floor(totalApplications * (0.1 + Math.random() * 0.05)),
    remaining
  );
  distribution.push({
    status: 'processing',
    count: processingCount,
    percentage: (processingCount / totalApplications) * 100,
  });
  remaining -= processingCount;

  // Rejected: 2-5%
  const rejectedCount = Math.min(
    Math.floor(totalApplications * (0.02 + Math.random() * 0.03)),
    remaining
  );
  distribution.push({
    status: 'rejected',
    count: rejectedCount,
    percentage: (rejectedCount / totalApplications) * 100,
  });
  remaining -= rejectedCount;

  // Cancelled: Remaining
  distribution.push({
    status: 'cancelled',
    count: remaining,
    percentage: (remaining / totalApplications) * 100,
  });

  return distribution;
}

/**
 * Generate application trend data for the last 30 days
 */
function generateApplicationTrend(totalApplications: number): ApplicationTrendData[] {
  const trend: ApplicationTrendData[] = [];
  const dailyAvg = totalApplications / 30;

  for (let i = 29; i >= 0; i--) {
    const date = format(subDays(new Date(), i), 'yyyy-MM-dd');
    const count = Math.max(0, Math.floor(dailyAvg * (0.7 + Math.random() * 0.6)));
    const completed = Math.floor(count * (0.6 + Math.random() * 0.2));
    const pending = count - completed;

    trend.push({
      date,
      count,
      completed,
      pending,
    });
  }

  return trend;
}

/**
 * Generate revenue trend data for the last 30 days
 */
function generateRevenueTrend(): RevenueData[] {
  const trend: RevenueData[] = [];
  const baseAmount = 50000 + Math.random() * 50000;

  for (let i = 29; i >= 0; i--) {
    const date = format(subDays(new Date(), i), 'yyyy-MM-dd');
    const amount = Math.floor(baseAmount * (0.7 + Math.random() * 0.6));

    trend.push({
      date,
      amount,
    });
  }

  return trend;
}

/**
 * Generate staff workload data
 */
function generateStaffWorkload(totalApplications: number): StaffWorkload[] {
  const staffCount = Math.floor(5 + Math.random() * 10);
  const workload: StaffWorkload[] = [];

  for (let i = 0; i < staffCount; i++) {
    const firstName = ['John', 'Jane', 'Mike', 'Sarah', 'David', 'Emma', 'Tom', 'Lisa'][
      Math.floor(Math.random() * 8)
    ];
    const lastName = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia'][
      Math.floor(Math.random() * 6)
    ];

    workload.push({
      staffId: `STAFF-${i + 1}`,
      staffName: `${firstName} ${lastName}`,
      applicationCount: Math.floor(
        (totalApplications / staffCount) * (0.7 + Math.random() * 0.6)
      ),
    });
  }

  return workload;
}

/**
 * Generate enhanced branch stats with all new metrics
 */
function generateEnhancedBranchStats(branch: CentralLabBranch): EnhancedBranchStats {
  const totalApplications = Math.floor(Math.random() * 500) + 100;
  const completedApplications = Math.floor(
    totalApplications * (0.6 + Math.random() * 0.3)
  );
  const pendingApplications = totalApplications - completedApplications;
  const thisMonthApplications = Math.floor(Math.random() * 80) + 20;
  const lastMonthApplications = Math.floor(Math.random() * 80) + 20;

  const branchOption = BRANCH_OPTIONS.find((opt) => opt.value === branch);

  // New metrics
  const avgProcessingTime = Math.floor(24 + Math.random() * 48);
  const activeStaff = Math.floor(5 + Math.random() * 10);
  const applicationsPerStaff = Math.floor(totalApplications / activeStaff);
  const totalRevenue = Math.floor(
    (50000 + Math.random() * 150000) * (totalApplications / 100)
  );
  const completionRate = (completedApplications / totalApplications) * 100;

  return {
    branch,
    branchLabel: branchOption?.label || branch,
    totalApplications,
    completedApplications,
    pendingApplications,
    thisMonthApplications,
    lastMonthApplications,
    avgProcessingTime,
    activeStaff,
    applicationsPerStaff,
    totalRevenue,
    completionRate,
    statusDistribution: generateStatusDistribution(totalApplications),
    applicationTrend: generateApplicationTrend(totalApplications),
    revenueTrend: generateRevenueTrend(),
    staffWorkload: generateStaffWorkload(totalApplications),
  };
}

/**
 * Generate dummy branch overview data for development
 */
function generateDummyBranchOverview(): BranchOverviewData {
  const branchValues = Object.values(CentralLabBranch);

  const branches: BranchStats[] = branchValues.map((branch) => {
    const totalApplications = Math.floor(Math.random() * 500) + 100;
    const completedApplications = Math.floor(
      totalApplications * (0.6 + Math.random() * 0.3)
    );
    const pendingApplications = totalApplications - completedApplications;
    const thisMonthApplications = Math.floor(Math.random() * 80) + 20;
    const lastMonthApplications = Math.floor(Math.random() * 80) + 20;

    const branchOption = BRANCH_OPTIONS.find((opt) => opt.value === branch);

    return {
      branch,
      branchLabel: branchOption?.label || branch,
      totalApplications,
      completedApplications,
      pendingApplications,
      thisMonthApplications,
      lastMonthApplications,
    };
  });

  const totalAllBranches = branches.reduce((sum, b) => sum + b.totalApplications, 0);

  return {
    totalAllBranches,
    branches,
  };
}

/**
 * Generate enhanced overview data with all metrics
 */
function generateEnhancedOverview(): EnhancedBranchOverviewData {
  const branchValues = Object.values(CentralLabBranch);
  const branches: EnhancedBranchStats[] = branchValues.map((branch) =>
    generateEnhancedBranchStats(branch)
  );

  const totalAllBranches = branches.length;
  const totalApplications = branches.reduce((sum, b) => sum + b.totalApplications, 0);
  const totalRevenue = branches.reduce((sum, b) => sum + b.totalRevenue, 0);
  const avgProcessingTime =
    branches.reduce((sum, b) => sum + b.avgProcessingTime, 0) / branches.length;
  const completionRate =
    branches.reduce((sum, b) => sum + b.completionRate, 0) / branches.length;

  // Calculate overall status distribution
  const overallStatusCounts = new Map<ApplicationStatus, number>();
  branches.forEach((branch) => {
    branch.statusDistribution.forEach((status) => {
      const current = overallStatusCounts.get(status.status) || 0;
      overallStatusCounts.set(status.status, current + status.count);
    });
  });

  const overallStatusDistribution: StatusDistribution[] = Array.from(
    overallStatusCounts.entries()
  ).map(([status, count]) => ({
    status,
    count,
    percentage: (count / totalApplications) * 100,
  }));

  return {
    totalAllBranches,
    totalApplications,
    totalRevenue,
    avgProcessingTime,
    completionRate,
    branches,
    overallStatusDistribution,
  };
}

/**
 * Get branch overview data for super admin dashboard
 * Request-level deduplication via React cache()
 */
export const getBranchOverview = cache(async () => {
  return getBranchOverviewCached();
});

/**
 * Cached function with "use cache" directive
 * Fetches branch overview from API
 */
async function getBranchOverviewCached(): Promise<BranchOverviewData> {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
    console.log('[DEV] Using dummy branch overview data');
    return generateDummyBranchOverview();
  }

  const url = apiCentralLab('/branches/overview', 'v1');

  try {
    const response = await fetchApi<BranchOverviewResponse>(url, {
      method: 'GET',
      cacheTags: [BRANCH_OVERVIEW_CACHE_TAG],
      logLabel: 'BranchOverview',
    });

    if (!response) {
      return EMPTY_OVERVIEW;
    }

    return response.data;
  } catch (error) {
    console.error('Failed to fetch branch overview:', error);
    return EMPTY_OVERVIEW;
  }
}

/**
 * Get enhanced branch overview data with all metrics and filters
 * Request-level deduplication via React cache()
 */
export const getBranchOverviewEnhanced = cache(async (filters?: BranchFilterParams) => {
  return getBranchOverviewEnhancedCached(filters);
});

/**
 * Cached function to get enhanced overview with filters
 */
async function getBranchOverviewEnhancedCached(
  filters?: BranchFilterParams
): Promise<EnhancedBranchOverviewData> {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
    console.log('[DEV] Using enhanced dummy branch overview data', filters);
    return generateEnhancedOverview();
  }

  const url = apiCentralLab('/branches/overview/enhanced', 'v1');

  try {
    const params: QueryParamsFilter = {};
    if (filters?.startDate) params.startDate = filters.startDate.toISOString();
    if (filters?.endDate) params.endDate = filters.endDate.toISOString();
    if (filters?.status) params.status = filters.status.join(',');

    const response = await fetchApi<{
      message: string;
      data: EnhancedBranchOverviewData;
    }>(url, {
      method: 'GET',
      params,
      cacheTags: [
        BRANCH_OVERVIEW_CACHE_TAG,
        BRANCH_METRICS_CACHE_TAG,
        BRANCH_FILTERS_CACHE_TAG,
      ],
      logLabel: 'EnhancedBranchOverview',
    });

    if (!response) {
      return generateEnhancedOverview();
    }

    return response.data;
  } catch (error) {
    console.error('Failed to fetch enhanced branch overview:', error);
    return generateEnhancedOverview();
  }
}

/**
 * Get details for a specific branch
 * Request-level deduplication via React cache()
 */
export const getBranchDetails = cache(async (branch: CentralLabBranch) => {
  return getBranchDetailsCached(branch);
});

/**
 * Cached function to get specific branch details
 */
async function getBranchDetailsCached(branch: CentralLabBranch): Promise<BranchStats> {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
    console.log(`[DEV] Using dummy data for ${branch} branch details`);
    const overview = generateDummyBranchOverview();
    const branchData = overview.branches.find((b) => b.branch === branch);
    if (!branchData) {
      throw new Error(`Branch ${branch} not found`);
    }
    return branchData;
  }

  const url = apiCentralLab(`/branches/${branch}/details`, 'v1');

  try {
    const response = await fetchApi<{ message: string; data: BranchStats }>(url, {
      method: 'GET',
      cacheTags: [`branch-${branch}`],
      logLabel: `BranchDetails-${branch}`,
    });

    if (!response) {
      throw new Error(`Failed to fetch ${branch} branch details`);
    }

    return response.data;
  } catch (error) {
    console.error(`Failed to fetch branch details for ${branch}:`, error);
    throw error;
  }
}

/**
 * Get enhanced details for a specific branch with filters
 * Request-level deduplication via React cache()
 */
export const getBranchDetailsEnhanced = cache(
  async (branch: CentralLabBranch, filters?: BranchFilterParams) => {
    return getBranchDetailsEnhancedCached(branch, filters);
  }
);

/**
 * Cached function to get enhanced branch details
 */
async function getBranchDetailsEnhancedCached(
  branch: CentralLabBranch,
  filters?: BranchFilterParams
): Promise<EnhancedBranchStats> {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use dummy data in development
  if (config.appEnv === 'development') {
    console.log(`[DEV] Using enhanced dummy data for ${branch} branch details`, filters);
    return generateEnhancedBranchStats(branch);
  }

  const url = apiCentralLab(`/branches/${branch}/details/enhanced`, 'v1');

  try {
    const params: QueryParamsFilter = {};
    if (filters?.startDate) params.startDate = filters.startDate.toISOString();
    if (filters?.endDate) params.endDate = filters.endDate.toISOString();
    if (filters?.status) params.status = filters.status.join(',');

    const response = await fetchApi<{ message: string; data: EnhancedBranchStats }>(url, {
      method: 'GET',
      params,
      cacheTags: [`branch-${branch}`, BRANCH_METRICS_CACHE_TAG, BRANCH_FILTERS_CACHE_TAG],
      logLabel: `EnhancedBranchDetails-${branch}`,
    });

    if (!response) {
      throw new Error(`Failed to fetch enhanced ${branch} branch details`);
    }

    return response.data;
  } catch (error) {
    console.error(`Failed to fetch enhanced branch details for ${branch}:`, error);
    return generateEnhancedBranchStats(branch);
  }
}

/**
 * Get admin's assigned branch from user profile
 * For now, this returns a default branch - can be enhanced with real API
 */
export const getAdminAssignedBranch = cache(async (): Promise<CentralLabBranch> => {
  return getAdminAssignedBranchCached();
});

/**
 * Cached function to get admin's assigned branch
 */
async function getAdminAssignedBranchCached(): Promise<CentralLabBranch> {
  'use cache';
  cacheLife('minutes');

  const config = await getConfig();

  // Use default branch in development
  if (config.appEnv === 'development') {
    console.log('[DEV] Using default branch assignment: Bangkok');
    return CentralLabBranch.BANGKOK;
  }

  const url = apiCentralLab('/user/assigned-branch', 'v1');

  try {
    const response = await fetchApi<{
      message: string;
      data: { branch: CentralLabBranch };
    }>(url, {
      method: 'GET',
      cacheTags: ['user-branch-assignment'],
      logLabel: 'AdminBranchAssignment',
    });

    if (!response) {
      return CentralLabBranch.BANGKOK;
    }

    return response.data.branch;
  } catch (error) {
    console.error('Failed to fetch admin assigned branch:', error);
    return CentralLabBranch.BANGKOK;
  }
}
