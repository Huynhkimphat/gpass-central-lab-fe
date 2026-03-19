import { cache } from 'react';

import {
  getMockCompletionRate,
  getMockMonthlyTrend,
  getMockReportSummary,
  getMockRevenueData,
  getMockCentralLabList,
} from './mock-api';
import { CentralLabFilter, ReportApiRequestParam } from './type';

export const getReportSummary = cache(async (params: Partial<ReportApiRequestParam>) =>
  getMockReportSummary(params)
);

export const getMonthlyTrend = cache(async (params: Partial<ReportApiRequestParam>) =>
  getMockMonthlyTrend(params)
);

export const getRevenueData = cache(async (params: Partial<ReportApiRequestParam>) =>
  getMockRevenueData(params)
);

export const getCompletionRate = cache(async (params: Partial<ReportApiRequestParam>) =>
  getMockCompletionRate(params)
);

export const getCentralLabList = cache(async (filter: CentralLabFilter) => 
  getMockCentralLabList(filter)
);
