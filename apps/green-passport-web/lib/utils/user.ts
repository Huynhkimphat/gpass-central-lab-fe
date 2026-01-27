import { User } from '../types/user';

export function getUserDisplayName(user: User): string {
  return (
    user.nickname ||
    user.userName ||
    `${user.firstName} ${user.lastName}`.trim() ||
    'Anonymous'
  );
}
