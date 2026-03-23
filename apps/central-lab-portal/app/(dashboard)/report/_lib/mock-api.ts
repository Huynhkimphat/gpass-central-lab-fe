/**
 * Mock API for the Report page.
 * Simulates realistic network delay and returns seeded data based on the date range.
 */
import {
  CentralLabFilter,
  CentralLabRecord,
  CompletionRateItem,
  MonthlyTrendPoint,
  ReportApiRequestParam,
  ReportSummary,
  RevenuePoint,
  ServiceDistributionItem,
  TurnaroundTrendPoint,
  VolumePoint,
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

export async function getMockTurnaroundTrend(
  params: Partial<ReportApiRequestParam>
): Promise<TurnaroundTrendPoint[]> {
  await fakeDelay(350);

  const months = getMonthRange(
    params.from_date ?? Math.floor(Date.now() / 1000) - 150 * 86400,
    params.to_date ?? Math.floor(Date.now() / 1000)
  );

  const displayMonths = months.slice(-6);

  return displayMonths.map((date, i) => {
    const seed = (params.from_date ?? 0) + i * 42;
    // Mock turnaround between 2 and 12 days
    const days = seededRand(seed, 12, 2);
    return {
      month: date.toLocaleString('en-US', { month: 'short', year: 'numeric' }),
      days,
    };
  });
}

export async function getMockServiceDistribution(
  params: Partial<ReportApiRequestParam>
): Promise<ServiceDistributionItem[]> {
  await fakeDelay(300);

  const seed = (params.from_date ?? 0) + (params.to_date ?? 0);
  const total = seededRand(seed, 450, 200);

  const durian = Math.floor(total * 0.45);
  const cadmium = Math.floor(total * 0.35);
  const pesticide = total - durian - cadmium;

  return [
    { name: 'Durian Check', value: durian, fill: 'var(--chart-1)' },
    { name: 'Cadmium', value: cadmium, fill: 'var(--chart-2)' },
    { name: 'Pesticide Fruits', value: pesticide, fill: 'var(--chart-5)' },
  ];
}

export async function getMockCompletionRate(
  params: Partial<ReportApiRequestParam>
): Promise<CompletionRateItem[]> {
  await fakeDelay(350);

  const months = getMonthRange(
    params.from_date ?? Math.floor(Date.now() / 1000) - 150 * 86400,
    params.to_date ?? Math.floor(Date.now() / 1000)
  );

  const comparisonKeys = params.service
    ? ['Bangkok Branch', 'Chonburi Branch', 'Hat Yai Branch']
    : ['Durian Check', 'Cadmium', 'Pesticide Fruits'];

  return months.slice(-6).map((date, i) => {
    const filterSeed = (params.service?.length ?? 0) + (params.branch?.length ?? 0);
    const dateSeed = (params.from_date ?? 0) + i * 99 + filterSeed;

    const point: CompletionRateItem = {
      label: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    };

    comparisonKeys.forEach((key, j) => {
      const keySeed = dateSeed + j * 55;
      point[key] = seededRand(keySeed, 98, 60);
    });

    return point;
  });
}

export async function getMockTestVolume(branch?: string): Promise<VolumePoint[]> {
  await fakeDelay(350);

  const months: VolumePoint[] = [];
  const now = new Date();
  const branchSeed = (branch?.length ?? 0) * 17;

  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    const baseSeed = d.getFullYear() * 100 + d.getMonth() + branchSeed;

    const durian = seededRand(baseSeed, 320, 80);
    const cadmium = seededRand(baseSeed + 7, 250, 60);
    const pesticide = seededRand(baseSeed + 13, 180, 40);

    months.push({
      month: label,
      durian,
      cadmium,
      pesticide,
      total: durian + cadmium + pesticide,
    });
  }

  return months;
}

export async function getMockRevenueData(
  granularity: 'day' | 'week' | 'month' | 'quarter' | 'year',
  branch?: string
): Promise<RevenuePoint[]> {
  await fakeDelay(350);

  const points: RevenuePoint[] = [];
  const now = new Date();
  const branchSeed = (branch?.length ?? 0) * 17;

  if (granularity === 'day') {
    for (let i = 14; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const baseSeed = d.getFullYear() * 1000 + d.getMonth() * 32 + d.getDate() + branchSeed;
      const durian = seededRand(baseSeed, 15000, 2000);
      const cadmium = seededRand(baseSeed + 7, 12000, 1500);
      const pesticide = seededRand(baseSeed + 13, 8000, 1000);
      points.push({
        label,
        durian,
        cadmium,
        pesticide,
        total: durian + cadmium + pesticide,
      });
    }
  } else if (granularity === 'week') {
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i * 7);
      const label = `W${12 - i} (${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})`;
      const baseSeed = d.getFullYear() * 100 + i + branchSeed + 100;
      const durian = seededRand(baseSeed, 85000, 15000);
      const cadmium = seededRand(baseSeed + 7, 65000, 12000);
      const pesticide = seededRand(baseSeed + 13, 45000, 9000);
      points.push({
        label,
        durian,
        cadmium,
        pesticide,
        total: durian + cadmium + pesticide,
      });
    }
  } else if (granularity === 'month') {
    for (let i = 11; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const label = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      const baseSeed = d.getFullYear() * 100 + d.getMonth() + branchSeed;
      const durian = seededRand(baseSeed, 320000, 80000);
      const cadmium = seededRand(baseSeed + 7, 250000, 60000);
      const pesticide = seededRand(baseSeed + 13, 180000, 40000);
      points.push({
        label,
        durian,
        cadmium,
        pesticide,
        total: durian + cadmium + pesticide,
      });
    }
  } else if (granularity === 'quarter') {
    for (let i = 7; i >= 0; i--) {
      const currentQuarter = Math.floor(now.getMonth() / 3);
      const qOffset = (currentQuarter - (i % 4) + 4) % 4;
      const yearOffset = Math.floor((currentQuarter - i) / 4);
      const targetYear = now.getFullYear() + yearOffset;
      const label = `Q${qOffset + 1} ${targetYear}`;
      const baseSeed = targetYear * 100 + qOffset + branchSeed + 200;
      const durian = seededRand(baseSeed, 960000, 240000);
      const cadmium = seededRand(baseSeed + 7, 750000, 180000);
      const pesticide = seededRand(baseSeed + 13, 540000, 120000);
      points.push({
        label,
        durian,
        cadmium,
        pesticide,
        total: durian + cadmium + pesticide,
      });
    }
  } else if (granularity === 'year') {
    for (let i = 4; i >= 0; i--) {
      const targetYear = now.getFullYear() - i;
      const label = `${targetYear}`;
      const baseSeed = targetYear * 100 + branchSeed + 400;
      const durian = seededRand(baseSeed, 3840000, 960000);
      const cadmium = seededRand(baseSeed + 7, 3000000, 720000);
      const pesticide = seededRand(baseSeed + 13, 2160000, 480000);
      points.push({
        label,
        durian,
        cadmium,
        pesticide,
        total: durian + cadmium + pesticide,
      });
    }
  }

  return points;
}

const mockNames = [
  'Somchai Saetang',
  'Somsri Rakthai',
  'Wichai Meesuk',
  'Malee Boonmee',
  'Prasert Somsak',
  'Nipa Jaroenkrung',
  'Anan Panyarachun',
  'Chalerm Yubamrung',
  'Damrong Rajanubhab',
  'Ekkachai Srivichai',
  'Fah Sai',
  'Gumpol Tansajja',
];
const mockApprovers = [
  'Dr. Kasem Wattanachai',
  'Prof. Prawase Wasi',
  'Dr. Sumet Tantivejkul',
  'Ms. Jirayong Anuman-Rajadhon',
  'Mr. Montri Rawanchaikul',
];
const mockMethods: Record<string, string[]> = {
  durian_check: ['Near-Infrared (NIR)', 'Acoustic Sensing', 'Digital Brix Refractometer'],
  cadmium: [
    'ICP-MS Analysis',
    'Atomic Absorption Spectroscopy',
    'Anodic Stripping Voltammetry',
  ],
  pesticide_fruits: [
    'Gas Chromatography (GC)',
    'Liquid Chromatography (LC-MS/MS)',
    'Thin Layer Chromatography',
  ],
};
const mockSampleTypes: Record<string, string[]> = {
  durian_check: ['Whole Fruit (Monthong)', 'Pulp Extract', 'Freeze-dried Tissue'],
  cadmium: ['Soil (0-15cm)', 'Agricultural Water', 'Leaf Tissue'],
  pesticide_fruits: ['Homogenized Peel', 'Fruit Flesh', 'Surface Wash'],
};
const mockParams: Record<string, string[]> = {
  durian_check: ['Starch Content', 'Total Soluble Solids', 'Dry Matter'],
  cadmium: ['Cd Trace Element', 'Heavy Metal Lead', 'Mercury (Hg)'],
  pesticide_fruits: ['Organophosphorus', 'Carbamates', 'Pyrethroids'],
};
const mockUnits: Record<string, string> = {
  durian_check: '%',
  cadmium: 'mg/kg',
  pesticide_fruits: 'ppb',
};
const mockPriorities = ['Normal', 'High', 'Urgent'] as const;
const mockCompliance = ['Stable', 'Critical', 'Within MRL', 'Exceeds MRL'] as const;
const mockServices = ['durian_check', 'cadmium', 'pesticide_fruits'] as const;
const mockBranches = [
  'Bangkok Branch',
  'Chiang Mai Branch',
  'Chonburi Branch',
  'Khon Kaen Branch',
  'Hat Yai Branch',
];
const mockStatuses = ['pending', 'approved', 'rejected', 'processing'] as const;

let cachedRecords: CentralLabRecord[] | null = null;
function getAllMockRecords(): CentralLabRecord[] {
  if (cachedRecords) return cachedRecords;
  
  cachedRecords = Array.from({ length: 145 }, (_, i) => {
    const seed = i * 123;

    const status = mockStatuses[seededRand(seed, 3)];
    const createdDateObj = new Date(Date.now() - seededRand(seed, 30) * 86400000);
    const isApproved = status === 'approved';
    const service = mockServices[seededRand(seed, 2)];

    const approvedDateObj = isApproved
      ? new Date(createdDateObj.getTime() + seededRand(seed, 3, 1) * 86400000)
      : null;

    return {
      id: `app-cl-${i + 1}`,
      applicationId: `APP-CL-${String(i + 1000).padStart(4, '0')}`,
      service: service,
      farmerName: mockNames[seededRand(seed, mockNames.length - 1)],
      phoneNumber: `08${seededRand(seed, 99999999, 10000000)}`,
      createdDate: createdDateObj.toISOString(),
      branch: mockBranches[seededRand(seed, 4)],
      amount: `฿ ${seededRand(seed, 5000, 500).toLocaleString()}`,
      approvedDate: approvedDateObj?.toISOString() ?? null,
      approvedBy: isApproved
        ? mockApprovers[seededRand(seed, mockApprovers.length - 1)]
        : null,
      receiptPaymentUrl: null,
      status: status,
      method: mockMethods[service][seededRand(seed, 2)],
      sampleType: mockSampleTypes[service][seededRand(seed, 2)],
      priority: mockPriorities[seededRand(seed, 2)],
      testParameters: mockParams[service][seededRand(seed, 2)],
      resultValue: (seededRand(seed, 99) / 10).toFixed(2),
      unit: mockUnits[service],
      complianceStatus: mockCompliance[seededRand(seed, 3)],
    };
  });
  
  return cachedRecords;
}

export async function getMockCentralLabList(
  filter: CentralLabFilter
): Promise<{ data: CentralLabRecord[]; total: number; page: number; pageSize: number }> {
  await fakeDelay(300);
  
  let records = getAllMockRecords();

  if (filter.q) {
    const q = filter.q.toLowerCase();
    records = records.filter(
      (r) =>
        r.farmerName.toLowerCase().includes(q) ||
        r.applicationId.toLowerCase().includes(q) ||
        r.phoneNumber.includes(q)
    );
  }

  if (filter.service) { // e.g., 'cadmium' or 'cadmium,durian_check'
    const services = filter.service.split(',');
    records = records.filter((r) => services.includes(r.service));
  }

  if (filter.branch) { // e.g., 'Bangkok Branch'
    const branches = filter.branch.split(',');
    records = records.filter((r) => branches.includes(r.branch));
  }

  if (filter.fromDate) {
    const fromTime = new Date(filter.fromDate).getTime();
    if (!isNaN(fromTime)) {
      records = records.filter((r) => new Date(r.createdDate).getTime() >= fromTime);
    }
  }

  if (filter.toDate) {
    const toTime = new Date(filter.toDate).getTime();
    if (!isNaN(toTime)) {
      // Add 1 day to make the 'toDate' inclusive
      records = records.filter((r) => new Date(r.createdDate).getTime() <= toTime + 86400000);
    }
  }

  const total = records.length;
  const page = filter.page ?? 1;
  const pageSize = filter.pageSize ?? 10;

  const start = (page - 1) * pageSize;
  const paginatedRecords = records.slice(start, start + pageSize);

  return { data: paginatedRecords, total, page, pageSize };
}
