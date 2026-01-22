import { type User } from '../types';

export function getUserDisplayName(user: User): string {
  return (
    user.nickname ||
    user.userName ||
    `${user.firstName} ${user.lastName}`.trim() ||
    'Anonymous'
  );
}
