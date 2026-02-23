import { cache } from 'react';
import { GroupData, GroupPrivacy, GroupStatus, GroupTableResponse } from './type';

/** Mock data for groups */
const MOCK_GROUPS: GroupData[] = [
  {
    id: '1',
    name: 'Durian Farming – Chumphon',
    privacy: GroupPrivacy.PUBLIC,
    status: GroupStatus.ACTIVE,
    admin: {
      id: 'a1',
      fullName: 'Somchai Ruangdet',
      phoneNumber: '+66812345678',
      avatarUrl: '',
    },
    memberCount: 156,
    totalPosts: 4520,
    postsPerDay: 15,
    createdAt: '2026-01-30T06:22:39Z',
    updatedAt: '2026-01-30T06:22:39Z',
  },
  {
    id: '2',
    name: 'Pest & Disease Control (Durian)',
    privacy: GroupPrivacy.PRIVATE,
    status: GroupStatus.ACTIVE,
    admin: {
      id: 'a2',
      fullName: 'Somsak Jaien',
      phoneNumber: '+66898765432',
      avatarUrl: '',
    },
    memberCount: 42,
    totalPosts: 840,
    postsPerDay: 4,
    createdAt: '2026-02-01T10:00:00Z',
    updatedAt: '2026-02-01T10:00:00Z',
  },
];

/**
 * Fetch group list (mocked)
 */
export const getGroupList = cache(async (params: any): Promise<GroupTableResponse> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    message: 'SUCCESS',
    pagination: {
      page: params.page || 1,
      pageSize: params.limit || 10,
      total: MOCK_GROUPS.length,
      totalPages: 1,
    },
    data: MOCK_GROUPS,
  };
});

/**
 * Fetch group by ID (mocked)
 */
export const getGroupById = cache(async (id: string): Promise<GroupData | null> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return MOCK_GROUPS.find((g) => g.id === id) || null;
});

/** Mock users for selection */
export const MOCK_USERS = [
  { id: 'u1', fullName: 'Alice Johnson', phoneNumber: '+66811112222', avatarUrl: '' },
  { id: 'u2', fullName: 'Bob Smith', phoneNumber: '+66833334444', avatarUrl: '' },
  { id: 'u3', fullName: 'Charlie Brown', phoneNumber: '+66855556666', avatarUrl: '' },
  { id: 'u4', fullName: 'David Wilson', phoneNumber: '+66877778888', avatarUrl: '' },
];
