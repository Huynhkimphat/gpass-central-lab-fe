import { PageProps, PaginationData, Sort } from '@/types/common';
import { User } from '@/types/user';

export enum GroupPrivacy {
  PUBLIC = 'public',
  PRIVATE = 'private',
}

export enum GroupStatus {
  ACTIVE = 'active',
  DELETED = 'deleted',
}

export interface GroupAccount {
  id: string;
  fullName: string;
  phoneNumber: string;
  avatarUrl?: string;
}

export interface GroupData {
  id: string;
  name: string;
  privacy: GroupPrivacy;
  status: GroupStatus;
  admin: GroupAccount;
  memberCount: number;
  memberIds: string[];
  totalPosts: number;
  postsPerDay: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GroupTableResponse {
  message: string;
  pagination: PaginationData;
  data: GroupData[];
}

export interface GroupSearchParams {
  keyword?: string;
  status?: GroupStatus;
  privacy?: GroupPrivacy;
  page: number;
  limit: number;
  sort?: Sort;
}

export interface GroupPageProps extends PageProps<'/group'> {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export interface GroupDetailPageProps extends PageProps<'/group/[id]'> {
  params: Promise<{ id: string }>;
}
