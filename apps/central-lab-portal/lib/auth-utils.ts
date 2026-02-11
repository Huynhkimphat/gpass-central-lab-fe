import { ProfileResponse } from '@dt/auth';

import { UserRole } from '@/app/(dashboard)/users/_lib/type';
import { User } from '@/types/user';

/**
 * Check if user is a super admin
 * Can be used on both client and server
 */
export function isSuperAdmin(userProfile?: ProfileResponse | null): boolean {
  return userProfile?.data?.role === UserRole.SUPER_ADMIN;
}

/**
 * Check if user can access all branches
 * Can be used on both client and server
 */
export function canAccessAllBranches(user?: User | null): boolean {
  return isSuperAdmin(user);
}
