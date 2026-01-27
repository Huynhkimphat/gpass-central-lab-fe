export interface User {
  id: string;
  nickname: string;
  avatar: string;
  firstName: string;
  lastName: string;
  userName: string;
  isKol: boolean;
  status: string;
  followingCount: number;
  followerCount: number;
  lastActiveAt: string;
  createdAt: number;
}
