/**
 * Dummy Data Generator for Customer Management
 * Used in development environment for testing without API
 */
import {
  ApplicationSample,
  CustomerApplication,
  CustomerData,
  CustomerListParams,
  CustomerListResponse,
  CustomerStatsResponse,
  CustomerStatus,
  CustomerType,
  Province,
} from './type';

// Thai names for realistic data
const thaiFirstNames = [
  'Somchai',
  'Niran',
  'Prasert',
  'Wichai',
  'Sombat',
  'Somkid',
  'Surachai',
  'Tawee',
  'Pongpat',
  'Sarayut',
  'Apirak',
  'Chatchai',
  'Narong',
  'Wut',
  'Manop',
  'Anan',
  'Pichai',
  'Boonmee',
  'Chaiyo',
  'Somporn',
  'Somsak',
  'Thawee',
  'Vichit',
  'Chaiya',
  'Bundit',
];

const thaiLastNames = [
  'Thongchai',
  'Srisawat',
  'Piyawat',
  'Ruangrit',
  'Sawangpol',
  'Kaewkla',
  'Boonchom',
  'Charoen',
  'Wisitporn',
  'Tantiwat',
  'Somboon',
  'Wongsawat',
  'Prateep',
  'Srisopha',
  'Rattana',
  'Pongsak',
  'Mongkol',
  'Suwan',
  'Chaiwong',
  'Boonma',
];

const provinces: Province[] = [
  Province.BANGKOK,
  Province.CHIANG_MAI,
  Province.CHONBURI,
  Province.RAYONG,
  Province.TRAT,
  Province.CHANTHABURI,
];

const districts = [
  'Mueang',
  'Ban Pho',
  'Phanat Nikhom',
  'Sanamchaikhet',
  'Wang Thonglang',
  'Wangsombun',
  'Khlong Yai',
  'Bo Rai',
];

const certifications = ['GAP', 'Organic', 'Q Mark', 'GI'];

const scientistNames = [
  'Dr. Anong Petchara',
  'Dr. Surapong Wongsawat',
  'Dr. Wanida Chaiyaporn',
  'Dr. Prasit Kumsuwan',
  'Dr. Siriporn Rattana',
];

/**
 * Generate a single dummy customer
 */
export function generateDummyCustomer(index: number): CustomerData {
  const statuses: CustomerStatus[] = [
    CustomerStatus.ACTIVE,
    CustomerStatus.ACTIVE,
    CustomerStatus.ACTIVE,
    CustomerStatus.ACTIVE,
    CustomerStatus.INACTIVE,
    CustomerStatus.PENDING,
  ];

  const types: CustomerType[] = [
    CustomerType.INDIVIDUAL,
    CustomerType.INDIVIDUAL,
    CustomerType.INDIVIDUAL,
    CustomerType.COOPERATIVE,
    CustomerType.ENTERPRISE,
  ];

  const firstName = thaiFirstNames[index % thaiFirstNames.length];
  const lastName = thaiLastNames[index % thaiLastNames.length];
  const name = `${firstName} ${lastName}`;
  const customerId = `FM-2026-${String(index + 1).padStart(4, '0')}`;
  const status = statuses[index % statuses.length];
  const type = types[index % types.length];
  const province = provinces[index % provinces.length];

  // Generate realistic statistics
  const totalApplications = Math.floor(Math.random() * 30) + 1;
  const pendingApplications = Math.floor(Math.random() * 5);
  const completedApplications = totalApplications - pendingApplications;
  const failedApplications = Math.floor(Math.random() * 3);

  // Random certifications (0-3)
  const customerCertifications: string[] = [];
  const certCount = Math.floor(Math.random() * 4);
  for (let i = 0; i < certCount; i++) {
    const cert = certifications[Math.floor(Math.random() * certifications.length)];
    if (!customerCertifications.includes(cert)) {
      customerCertifications.push(cert);
    }
  }

  const createdDate = new Date(2024, 0, 1 + (index % 365));
  const lastAppDate = new Date(2026, 0, 1 + (index % 27));

  return {
    id: `customer-${index + 1}`,
    customerId,
    name,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
    phoneNumber: `08${Math.floor(Math.random() * 90000000) + 10000000}`,
    avatar: undefined,
    status,
    type,
    province,
    district: districts[index % districts.length],
    subDistrict: `${districts[index % districts.length]} Nuea`,
    address: `${Math.floor(Math.random() * 999) + 1} Moo ${Math.floor(Math.random() * 20) + 1}`,
    postalCode: `${10000 + (index % 90000)}`,
    farmSize: Math.floor(Math.random() * 500) + 10,
    farmLocation: {
      lat: 13.7 + Math.random() * 5,
      lng: 100.5 + Math.random() * 5,
    },
    certifications:
      customerCertifications.length > 0 ? customerCertifications : undefined,
    lineId: `@${firstName.toLowerCase()}${lastName.toLowerCase()}`,
    nationalId: `${Math.floor(Math.random() * 9000000000000) + 1000000000000}`,
    taxId:
      type === CustomerType.ENTERPRISE
        ? `${Math.floor(Math.random() * 9000000000000) + 1000000000000}`
        : undefined,
    totalApplications,
    pendingApplications,
    completedApplications,
    failedApplications,
    createdAt: createdDate.toISOString(),
    updatedAt: new Date(
      createdDate.getTime() + Math.random() * 30000000000
    ).toISOString(),
    lastApplicationDate: lastAppDate.toISOString(),
    assignedScientist: {
      id: `scientist-${(index % 5) + 1}`,
      name: scientistNames[index % scientistNames.length],
      email: scientistNames[index % scientistNames.length]
        .toLowerCase()
        .replace('dr. ', '')
        .replace(' ', '.')
        .concat('@centrallab.go.th'),
    },
    notes:
      index % 5 === 0
        ? 'High priority customer. Contact before testing.'
        : index % 7 === 0
          ? 'Prefers Line OA communication.'
          : undefined,
    tags:
      index % 3 === 0
        ? ['VIP', 'Regular']
        : index % 4 === 0
          ? ['New Customer']
          : undefined,
  };
}

/**
 * Generate a list of dummy customers with filters and pagination
 */
export function generateDummyCustomerList(
  page: number = 1,
  pageSize: number = 20,
  filters?: Partial<CustomerListParams>
): CustomerListResponse {
  // Generate all customers (100 total)
  let customers: CustomerData[] = [];
  for (let i = 0; i < 100; i++) {
    customers.push(generateDummyCustomer(i));
  }

  // Apply search filter
  if (filters?.q) {
    const query = filters.q.toLowerCase();
    customers = customers.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.customerId.toLowerCase().includes(query) ||
        c.email?.toLowerCase().includes(query) ||
        c.phoneNumber.includes(query)
    );
  }

  // Apply status filter
  if (filters?.status && filters.status !== 'all') {
    customers = customers.filter((c) => c.status === filters.status);
  }

  // Apply type filter
  if (filters?.type && filters.type !== 'all') {
    customers = customers.filter((c) => c.type === filters.type);
  }

  // Apply province filter
  if (filters?.province && filters.province !== 'all') {
    customers = customers.filter((c) => c.province === filters.province);
  }

  // Apply certifications filter
  if (filters?.certifications) {
    const certList = filters.certifications.split(',').map((c) => c.trim());
    customers = customers.filter((c) =>
      certList.some((cert) => c.certifications?.includes(cert))
    );
  }

  // Apply sorting
  if (filters?.sortBy) {
    customers.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (filters.sortBy) {
        case 'name':
          aValue = a.name;
          bValue = b.name;
          break;
        case 'customerId':
          aValue = a.customerId;
          bValue = b.customerId;
          break;
        case 'totalApplications':
          aValue = a.totalApplications || 0;
          bValue = b.totalApplications || 0;
          break;
        case 'createdAt':
          aValue = new Date(a.createdAt || 0).getTime();
          bValue = new Date(b.createdAt || 0).getTime();
          break;
        case 'lastApplicationDate':
          aValue = new Date(a.lastApplicationDate || 0).getTime();
          bValue = new Date(b.lastApplicationDate || 0).getTime();
          break;
        default:
          aValue = a.customerId;
          bValue = b.customerId;
      }

      if (aValue < bValue) return filters.sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return filters.sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }

  // Paginate
  const total = customers.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedCustomers = customers.slice(start, end);

  return {
    message: 'Success',
    data: paginatedCustomers,
    pagination: {
      page,
      pageSize,
      total,
      totalPages,
    },
  };
}

/**
 * Generate dummy customer statistics
 */
export function generateDummyCustomerStats(): CustomerStatsResponse {
  const allCustomers = Array.from({ length: 100 }, (_, i) => generateDummyCustomer(i));

  const active = allCustomers.filter((c) => c.status === CustomerStatus.ACTIVE).length;
  const inactive = allCustomers.filter(
    (c) => c.status === CustomerStatus.INACTIVE
  ).length;
  const pending = allCustomers.filter((c) => c.status === CustomerStatus.PENDING).length;
  const suspended = allCustomers.filter(
    (c) => c.status === CustomerStatus.SUSPENDED
  ).length;

  const byProvince: Record<string, number> = {};
  const byType: Record<string, number> = {};

  allCustomers.forEach((c) => {
    if (c.province) {
      byProvince[c.province] = (byProvince[c.province] || 0) + 1;
    }
    byType[c.type] = (byType[c.type] || 0) + 1;
  });

  const totalApplications = allCustomers.reduce(
    (sum, c) => sum + (c.totalApplications || 0),
    0
  );
  const avgApplicationsPerCustomer = totalApplications / allCustomers.length;

  return {
    message: 'Success',
    data: {
      total: allCustomers.length,
      active,
      inactive,
      pending,
      suspended,
      byProvince,
      byType,
      totalApplications,
      avgApplicationsPerCustomer,
    },
  };
}

/**
 * Generate dummy customer applications for detail page
 */
export function generateDummyCustomerApplications(
  customerId: string
): CustomerApplication[] {
  const count = Math.floor(Math.random() * 20) + 5;
  const applications: CustomerApplication[] = [];

  const statuses: CustomerApplication['status'][] = [
    'pending',
    'in_progress',
    'completed',
    'completed',
    'completed',
    'failed',
  ];

  const types: CustomerApplication['type'][] = [
    'soil',
    'water',
    'fertilizer',
    'pesticide',
    'product',
  ];

  const results: ('pass' | 'fail' | 'pending')[] = [
    'pass',
    'pass',
    'pass',
    'fail',
    'pending',
  ];

  for (let i = 0; i < count; i++) {
    const submittedDate = new Date(2025, 0, 1 + (i % 365));
    const status = statuses[i % statuses.length];
    const type = types[i % types.length];
    const result = status === 'completed' ? results[i % 4] : 'pending';

    // Generate samples (1-5 samples per application)
    const sampleCount = Math.floor(Math.random() * 5) + 1;
    const samples: ApplicationSample[] = [];

    for (let j = 0; j < sampleCount; j++) {
      const normalCount = Math.floor(Math.random() * 500) + 50;
      const defectCount = Math.floor(Math.random() * 50);
      const basePrice = Math.floor(Math.random() * 5000) + 1000;

      samples.push({
        sampleCode: String(j + 1).padStart(3, '0'),
        normal: normalCount,
        defect: defectCount,
        price: basePrice + Math.random() * 500,
      });
    }

    applications.push({
      id: `app-${i + 1}`,
      applicationId: `CLT-2026-${String(1000 + i).padStart(4, '0')}`,
      submittedDate: submittedDate.toISOString(),
      status,
      type,
      sampleId: `SMP-${String(5000 + i).padStart(4, '0')}`,
      samples,
      completionPercentage:
        status === 'completed'
          ? 100
          : status === 'in_progress'
            ? 50 + Math.random() * 40
            : 0,
      assignedScientist: {
        id: `scientist-${(i % 5) + 1}`,
        name: scientistNames[i % scientistNames.length],
      },
      result: status === 'completed' ? result : undefined,
      resultDate:
        status === 'completed'
          ? new Date(submittedDate.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString()
          : undefined,
    });
  }

  // Sort by submitted date (newest first)
  applications.sort(
    (a, b) => new Date(b.submittedDate).getTime() - new Date(a.submittedDate).getTime()
  );

  return applications;
}
