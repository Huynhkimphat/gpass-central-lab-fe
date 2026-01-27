import { UserData, UserListResponse, UserRole, UserStats, UserStatus } from './type';

/**
 * Generate dummy user data for development and testing
 */

const firstNames = [
  'Somchai',
  'Niran',
  'Kulap',
  'Apinya',
  'Narong',
  'Panida',
  'Wichai',
  'Siriwan',
  'Prasert',
  'Malee',
  'Anuwat',
  'Busaba',
  'Chalerm',
  'Duangjai',
  'Ekachai',
  'Fatima',
  'Ganda',
  'Hiran',
  'Itsara',
  'Jidapa',
];

const lastNames = [
  'Srisawat',
  'Pongsakul',
  'Chaiwong',
  'Boonyarat',
  'Thongchai',
  'Sukhum',
  'Rattana',
  'Nakarin',
  'Maneerat',
  'Kosol',
  'Jirayu',
  'Inthira',
  'Hongthong',
  'Gaewmanee',
  'Farida',
  'Eiamurai',
  'Dejakaisaya',
  'Charoensuk',
  'Boonmee',
  'Amnuay',
];

const departments = [
  'Laboratory Analysis',
  'Quality Control',
  'Sample Processing',
  'Research & Development',
  'Administration',
  'Field Operations',
  'Technical Support',
  'Compliance',
];

const labBranches = [
  'Bangkok Central',
  'Chiang Mai',
  'Phuket',
  'Khon Kaen',
  'Rayong',
  'Nakhon Ratchasima',
  'Songkhla',
  'Ubon Ratchathani',
];

const positions = {
  [UserRole.ADMIN]: ['System Administrator', 'Senior Administrator', 'IT Manager'],
  [UserRole.SCIENTIST]: [
    'Senior Scientist',
    'Lab Scientist',
    'Research Scientist',
    'Quality Analyst',
  ],
  [UserRole.CLT_ADMIN]: ['Lab Manager', 'Operations Manager', 'Quality Manager'],
  [UserRole.FARMER]: ['Farm Owner', 'Agricultural Producer', 'Grower'],
  [UserRole.VIEWER]: ['Auditor', 'Consultant', 'Observer'],
};

/**
 * Generate a random date between start and end
 */
function randomDate(start: Date, end: Date): string {
  return new Date(
    start.getTime() + Math.random() * (end.getTime() - start.getTime())
  ).toISOString();
}

/**
 * Generate a single dummy user
 */
export function generateDummyUser(index: number, role?: UserRole): UserData {
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[Math.floor(index / firstNames.length) % lastNames.length];
  const userRole =
    role ||
    [
      UserRole.SCIENTIST,
      UserRole.CLT_ADMIN,
      UserRole.FARMER,
      UserRole.VIEWER,
      UserRole.ADMIN,
    ][index % 5];
  const status = [
    UserStatus.ACTIVE,
    UserStatus.ACTIVE,
    UserStatus.ACTIVE,
    UserStatus.PENDING,
    UserStatus.INACTIVE,
  ][index % 5];

  const createdDate = randomDate(new Date(2023, 0, 1), new Date(2024, 11, 31));
  const lastLoginDate =
    status === UserStatus.ACTIVE
      ? randomDate(new Date(2025, 0, 1), new Date())
      : undefined;

  return {
    id: `user-${index + 1}`,
    firstName,
    lastName,
    name: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@central-lab.com`,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${firstName}${lastName}`,
    role: userRole,
    roleLabel: {
      en: userRole,
      th: userRole,
    },
    status,
    phoneNumber: `+66 ${Math.floor(Math.random() * 90 + 10)} ${Math.floor(Math.random() * 900 + 100)} ${Math.floor(Math.random() * 9000 + 1000)}`,
    department: departments[index % departments.length],
    position: positions[userRole][index % positions[userRole].length],
    labBranch: labBranches[index % labBranches.length],
    permissions: [
      userRole === UserRole.ADMIN ? 'full_access' : '',
      userRole === UserRole.SCIENTIST ? 'submit_results' : '',
      userRole === UserRole.CLT_ADMIN ? 'approve_reports' : '',
    ].filter(Boolean),
    createdAt: createdDate,
    updatedAt: randomDate(new Date(createdDate), new Date()),
    lastLogin: lastLoginDate,
    profile: {
      nickname: firstName,
    },
  };
}

/**
 * Generate dummy user list with pagination
 */
export function generateDummyUserList(
  page: number = 1,
  pageSize: number = 20,
  filters?: {
    q?: string;
    role?: string;
    status?: string;
    department?: string;
  }
): UserListResponse {
  const totalUsers = 87; // Total dummy users
  let users: UserData[] = [];

  // Generate all users
  for (let i = 0; i < totalUsers; i++) {
    users.push(generateDummyUser(i));
  }

  // Apply filters
  if (filters?.q) {
    const searchLower = filters.q.toLowerCase();
    users = users.filter(
      (user) =>
        user.name?.toLowerCase().includes(searchLower) ||
        user.email?.toLowerCase().includes(searchLower) ||
        user.firstName.toLowerCase().includes(searchLower) ||
        user.lastName.toLowerCase().includes(searchLower)
    );
  }

  if (filters?.role && filters.role !== 'all') {
    users = users.filter((user) => user.role === filters.role);
  }

  if (filters?.status) {
    const statuses = filters.status.split(',');
    if (statuses.length > 0 && statuses[0] !== 'all') {
      users = users.filter((user) => statuses.includes(user.status || ''));
    }
  }

  if (filters?.department && filters.department !== 'all') {
    users = users.filter((user) => user.department === filters.department);
  }

  // Calculate pagination
  const total = users.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedUsers = users.slice(start, end);

  return {
    message: 'Success',
    data: paginatedUsers,
    pagination: {
      page,
      pageSize,
      total,
      totalPages,
    },
  };
}

/**
 * Generate dummy user statistics
 */
export function generateDummyUserStats(): UserStats {
  return {
    total: 87,
    active: 68,
    pending: 12,
    byRole: [
      { role: UserRole.SCIENTIST, count: 32 },
      { role: UserRole.CLT_ADMIN, count: 18 },
      { role: UserRole.FARMER, count: 25 },
      { role: UserRole.ADMIN, count: 5 },
      { role: UserRole.VIEWER, count: 7 },
    ],
    byDepartment: [
      { department: 'Laboratory Analysis', count: 25 },
      { department: 'Quality Control', count: 18 },
      { department: 'Sample Processing', count: 15 },
      { department: 'Research & Development', count: 12 },
      { department: 'Administration', count: 8 },
      { department: 'Field Operations', count: 5 },
      { department: 'Technical Support', count: 3 },
      { department: 'Compliance', count: 1 },
    ],
  };
}

/**
 * Generate dummy user detail
 */
export function generateDummyUserDetail(userId: string): UserData {
  const index = parseInt(userId.replace('user-', '')) - 1;
  return generateDummyUser(index);
}
