/**
 * Mock API for the Report page.
 * Simulates realistic network delay and returns seeded data based on the date range.
 */
import {
  CompletionRateItem,
  MonthlyTrendPoint,
  ReportApiRequestParam,
  ReportSummary,
  RevenueItem,
  CentralLabFilter,
  CentralLabRecord,
} from './type';

/** Simulate a realistic network delay */
function fakeDelay(ms = 400) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

/** Simple seeded pseudo-random (deterministic from date range) */
function seededRand(seed: number, max: number, min = 0): number {
  const x = Math.sin(seed + 1) * 10000;
  return Math.floor((Math.abs(x) % 1) * (max - min + 1)) + min;
}

/** Generate month labels between two unix timestamps */
function getMonthRange(fromUnix: number, toUnix: number): Date[] {
  const months: Date[] = [];
  const start = new Date(fromUnix * 1000);
  const end = new Date(toUnix * 1000);
  start.setDate(1);
  const current = new Date(start);
  while (current <= end) {
    months.push(new Date(current));
    current.setMonth(current.getMonth() + 1);
  }
  return months;
}

export async function getMockReportSummary(
  params: Partial<ReportApiRequestParam>
): Promise<ReportSummary> {
  await fakeDelay(380);

  const seed = (params.from_date ?? 0) + (params.to_date ?? 0);
  const total = seededRand(seed, 520, 180);
  const completed = seededRand(
    seed + 1,
    Math.floor(total * 0.85),
    Math.floor(total * 0.55)
  );
  const canceled = seededRand(
    seed + 2,
    Math.floor(total * 0.12),
    Math.floor(total * 0.03)
  );
  const inProgress = total - completed - canceled;
  const completionRate = Math.round((completed / total) * 100);
  const avgTurnaround = seededRand(seed + 3, 8, 2);

  return {
    totalApplications: total,
    completedApplications: completed,
    canceledApplications: canceled,
    inProgressApplications: Math.max(0, inProgress),
    completionRate,
    avgTurnaroundDays: avgTurnaround,
  };
}

export async function getMockMonthlyTrend(
  params: Partial<ReportApiRequestParam>
): Promise<MonthlyTrendPoint[]> {
  await fakeDelay(420);

  const months = getMonthRange(
    params.from_date ?? Math.floor(Date.now() / 1000) - 90 * 86400,
    params.to_date ?? Math.floor(Date.now() / 1000)
  );

  return months.map((date, i) => {
    const seed = (params.from_date ?? 0) + i * 31;
    const submitted = seededRand(seed, 95, 20);
    const completed = seededRand(
      seed + 7,
      Math.floor(submitted * 0.9),
      Math.floor(submitted * 0.5)
    );
    return {
      month: date.toLocaleString('en-US', { month: 'short', year: 'numeric' }),
      submitted,
      completed,
    };
  });
}

export async function getMockRevenueData(
  params: Partial<ReportApiRequestParam>
): Promise<RevenueItem[]> {
  await fakeDelay(350);

  const months = getMonthRange(
    params.from_date ?? Math.floor(Date.now() / 1000) - 150 * 86400,
    params.to_date ?? Math.floor(Date.now() / 1000)
  );

  // Take up to 6 months for the chart
  const displayMonths = months.slice(-6);

  return displayMonths.map((date, i) => {
    const seed = (params.from_date ?? 0) + i * 42;
    // Mock revenue between $12,000 and $85,000
    const revenue = seededRand(seed, 85000, 12000);
    return {
      month: date.toLocaleString('en-US', { month: 'short', year: 'numeric' }),
      revenue,
    };
  });
}

export async function getMockCompletionRate(
  params: Partial<ReportApiRequestParam>
): Promise<CompletionRateItem[]> {
  await fakeDelay(300);

  const seed = (params.from_date ?? 0) + (params.to_date ?? 0);
  const total = seededRand(seed, 400, 150);
  const completed = seededRand(
    seed + 1,
    Math.floor(total * 0.85),
    Math.floor(total * 0.55)
  );
  const canceled = seededRand(seed + 2, Math.floor(total * 0.12), 10);
  const inProgress = Math.max(0, total - completed - canceled);

  return [
    { status: 'Completed', count: completed, fill: 'var(--chart-4)' },
    { status: 'In Progress', count: inProgress, fill: 'var(--chart-2)' },
    { status: 'Canceled', count: canceled, fill: 'var(--chart-5)' },
  ];
}

const mockNames = ['Somchai', 'Somsri', 'Wichai', 'Malee', 'Prasert', 'Nipa'];
const mockServices = ['durian_check', 'cadmium', 'pesticide_fruits'] as const;
const mockBranches = ['Bangkok Branch', 'Chiang Mai Branch', 'Chonburi Branch', 'Khon Kaen Branch', 'Hat Yai Branch'];
const mockStatuses = ['pending', 'approved', 'rejected', 'processing'] as const;

export async function getMockCentralLabList(filter: CentralLabFilter): Promise<{ data: CentralLabRecord[]; total: number; page: number; pageSize: number }> {
  await fakeDelay(300);
  const total = 145; // Fixed total mock data
  const page = filter.page ?? 1;
  const pageSize = filter.pageSize ?? 10;
  
  const records: CentralLabRecord[] = Array.from({ length: pageSize }, (_, i) => {
    const globalIndex = (page - 1) * pageSize + i;
    const seed = globalIndex * 123;
    
    return {
      id: `app-cl-${globalIndex + 1}`,
      applicationId: `APP-CL-${String(globalIndex + 1000).padStart(4, '0')}`,
      service: mockServices[seededRand(seed, 2)],
      farmerName: mockNames[seededRand(seed, 5)],
      phoneNumber: `08${seededRand(seed, 99999999, 10000000)}`,
      createdDate: new Date(Date.now() - seededRand(seed, 30) * 86400000).toISOString(),
      branch: mockBranches[seededRand(seed, 4)],
      amount: `฿ ${seededRand(seed, 5000, 500).toLocaleString()}`,
      approvedDate: null,
      approvedBy: null,
      receiptPaymentUrl: null,
      status: mockStatuses[seededRand(seed, 3)],
    };
  });

  return { data: records, total, page, pageSize };
}
