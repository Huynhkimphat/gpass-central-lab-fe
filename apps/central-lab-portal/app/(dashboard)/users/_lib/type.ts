import { User } from '@/types/user';

/**
 * User role types for LIMS system
 * Based on domain: CLT Admin, Lab Scientist
 */
export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  // MEMBER = 'member',
  SCIENTIST = 'scientist',
  CLT_ADMIN = 'clt_admin',
  VIEWER = 'Member',
}

/**
 * User status types
 */
export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PENDING = 'pending',
  SUSPENDED = 'suspended',
}

/**
 * Extended user type for user management
 */
export interface UserData extends User {
  status?: UserStatus;
  phoneNumber?: string;
  department?: string;
  position?: string;
  labBranch?: string;
  permissions?: string[];
  createdAt?: string;
  updatedAt?: string;
  lastLogin?: string;
}

/**
 * User list API request parameters
 */
export interface UserListParams {
  page?: number;
  size?: number;
  q?: string;
  role?: UserRole | string;
  status?: UserStatus | string;
  department?: string;
  labBranch?: string;
  sortBy?: 'name' | 'email' | 'role' | 'createdAt' | 'lastLogin';
  sortOrder?: 'asc' | 'desc';
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/**
 * User list API response
 */
export interface UserListResponse {
  message: string;
  data: UserData[];
  pagination: PaginationMeta;
}

/**
 * User detail API response
 */
export interface UserDetailResponse {
  message: string;
  data: UserData;
}

/**
 * Invite user request payload
 */
export interface InviteUserPayload {
  email: string;
  firstName?: string;
  lastName?: string;
  role: UserRole | string;
  department?: string;
  labBranch?: string;
  phoneNumber?: string;
  permissions?: string[];
}

/**
 * Invite user response
 */
export interface InviteUserResponse {
  message: string;
  data: {
    id: string;
    email: string;
    invitationSent: boolean;
  };
}

/**
 * User statistics for dashboard
 */
export interface UserStats {
  total: number;
  active: number;
  pending: number;
  byRole: {
    role: UserRole | string;
    count: number;
  }[];
  byDepartment: {
    department: string;
    count: number;
  }[];
}

/**
 * Props for user list page
 */
export interface UserPageProps {
  searchParams: Promise<{
    page?: string;
    size?: string;
    q?: string;
    role?: string;
    status?: string;
    department?: string;
    sortBy?: string;
    sortOrder?: string;
  }>;
}
