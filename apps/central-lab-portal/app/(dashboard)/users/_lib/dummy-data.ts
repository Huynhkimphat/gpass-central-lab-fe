import {
  departmentOptions,
  labBranchOptions,
  positionOptions,
} from '@/app/auth/onboarding/_lib/options';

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

// Use onboarding options for consistent data
const departments = departmentOptions.map((opt) => opt.value);
const labBranches = labBranchOptions.map((opt) => opt.value);
const positionValues = positionOptions.map((opt) => opt.value);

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
    [UserRole.SCIENTIST, UserRole.CLT_ADMIN, UserRole.MEMBER, UserRole.ADMIN][index % 4];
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
    position: positionValues[index % positionValues.length],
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
        user?.data.email?.toLowerCase().includes(searchLower) ||
        user?.data.firstName?.toLowerCase().includes(searchLower) ||
        user?.data.lastName?.toLowerCase().includes(searchLower)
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
    total: 62,
    active: 50,
    pending: 8,
    byRole: [
      { role: UserRole.SCIENTIST, count: 32 },
      { role: UserRole.CLT_ADMIN, count: 18 },
      { role: UserRole.ADMIN, count: 5 },
      { role: UserRole.MEMBER, count: 7 },
    ],
    byDepartment: departmentOptions.map((dept, index) => ({
      department: dept.value,
      count: Math.max(1, 25 - index * 3),
    })),
  };
}

/**
 * Generate dummy user detail
 */
export function generateDummyUserDetail(userId: string): UserData {
  const index = parseInt(userId.replace('user-', '')) - 1;
  return generateDummyUser(index);
}
