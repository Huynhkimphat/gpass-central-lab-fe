import { cache } from 'react';

import {
  getMockCentralLabList,
  getMockCompletionRate,
  getMockMonthlyTrend,
  getMockReportSummary,
  getMockRevenueData,
  getMockServiceDistribution,
  getMockTurnaroundTrend,
} from './mock-api';
import { CentralLabFilter, ReportApiRequestParam } from './type';

export const getReportSummary = cache(async (params: Partial<ReportApiRequestParam>) =>
  getMockReportSummary(params)
);

export const getMonthlyTrend = cache(async (params: Partial<ReportApiRequestParam>) =>
  getMockMonthlyTrend(params)
);

export const getTurnaroundTrend = cache(async (params: Partial<ReportApiRequestParam>) =>
  getMockTurnaroundTrend(params)
);

export const getServiceDistribution = cache(
  async (params: Partial<ReportApiRequestParam>) => getMockServiceDistribution(params)
);

export const getCentralLabList = cache(async (filter: CentralLabFilter) =>
  getMockCentralLabList(filter)
);

export const getCompletionRate = cache(async (params: Partial<ReportApiRequestParam>) =>
  getMockCompletionRate(params)
);

export const getRevenueData = cache(
  async (granularity: 'month' | 'quarter' | 'year', branch?: string) =>
    getMockRevenueData(granularity, branch)
);
