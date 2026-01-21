import { type User } from '../types';

export function getUserDisplayName(user: User): string {
  return (
    user.nickname ||
    user.userName ||
    `${user.firstName} ${user.lastName}`.trim() ||
    'Anonymous'
  );
}

export function getAvatarUrl(
  avatar: string | null | undefined,
  fallback = '/default-avatar.png'
): string {
  return avatar || fallback;
}
