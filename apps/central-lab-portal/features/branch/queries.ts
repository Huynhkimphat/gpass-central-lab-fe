import { cache } from 'react';

import { cacheLife } from 'next/dist/server/use-cache/cache-life';

import { getConfig } from '@/lib/config';
import { CentralLabBranch } from '@/types/central-lab-form';
import type { QueryParamsFilter } from '@/types/common';
import { apiCentralLab } from '@/utils/api.config';
import { fetchApi } from '@/utils/fetch-api';

import { BRANCH_OPTIONS, BRANCH_OVERVIEW_CACHE_TAG } from './config';
import type { BranchOverviewData, BranchOverviewResponse, BranchStats } from './type';

const EMPTY_OVERVIEW: BranchOverviewData = {
  totalAllBranches: 0,
  branches: [],
};

/**
 * Generate dummy branch overview data for development
 */
function generateDummyBranchOverview(): BranchOverviewData {
  const branchValues = Object.values(CentralLabBranch);

  const branches: BranchStats[] = branchValues.map((branch) => {
    const totalApplications = Math.floor(Math.random() * 500) + 100;
    const completedApplications = Math.floor(totalApplications * (0.6 + Math.random() * 0.3));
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

  const config = getConfig();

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

  const config = getConfig();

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
