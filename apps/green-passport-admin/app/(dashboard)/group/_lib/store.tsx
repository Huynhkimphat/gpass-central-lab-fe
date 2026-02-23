'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { GroupData, GroupAccount, GroupStatus } from './type';
import { INITIAL_MOCK_GROUPS, MOCK_USERS } from './mock-data';

// Storage keys
const GROUPS_STORAGE_KEY = 'gp_admin_groups_v3'; // Bumped version
const USERS_STORAGE_KEY = 'gp_admin_users_v3';

interface GroupStoreContextType {
  groups: GroupData[];
  users: GroupAccount[];
  addGroup: (group: Omit<GroupData, 'id' | 'createdAt' | 'updatedAt' | 'totalPosts' | 'postsPerDay' | 'memberIds'>) => void;
  updateGroup: (id: string, updates: Partial<GroupData>) => void;
  deleteGroup: (id: string) => void;
  getGroupById: (id: string) => GroupData | undefined;
  isLoading: boolean;
}

const GroupStoreContext = createContext<GroupStoreContextType | undefined>(undefined);

export function GroupStoreProvider({ children }: { children: React.ReactNode }) {
  const [groups, setGroups] = useState<GroupData[]>([]);
  const [users, setUsers] = useState<GroupAccount[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data (Simulating a fetch)
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 800));

      const savedGroups = localStorage.getItem(GROUPS_STORAGE_KEY);
      const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);

      if (savedGroups) {
        setGroups(JSON.parse(savedGroups));
      } else {
        setGroups(INITIAL_MOCK_GROUPS);
        localStorage.setItem(GROUPS_STORAGE_KEY, JSON.stringify(INITIAL_MOCK_GROUPS));
      }

      if (savedUsers) {
        setUsers(JSON.parse(savedUsers));
      } else {
        setUsers(MOCK_USERS);
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(MOCK_USERS));
      }

      setIsLoading(false);
    };

    fetchData();
  }, []);

  // Persistence - Save to LocalStorage whenever groups change
  useEffect(() => {
    if (!isLoading && groups.length > 0) {
      localStorage.setItem(GROUPS_STORAGE_KEY, JSON.stringify(groups));
    }
  }, [groups, isLoading]);

  const addGroup = useCallback((data: Omit<GroupData, 'id' | 'createdAt' | 'updatedAt' | 'totalPosts' | 'postsPerDay' | 'memberIds'>) => {
    const newGroup: GroupData = {
      ...data,
      id: `g-${Date.now()}`,
      totalPosts: 0,
      postsPerDay: 0,
      memberIds: [data.admin.id], // Admin is the first member
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setGroups(prev => [newGroup, ...prev]);
  }, []);

  const updateGroup = useCallback((id: string, updates: Partial<GroupData>) => {
    setGroups(prev => prev.map(g => (g.id === id ? { ...g, ...updates, updatedAt: new Date().toISOString() } : g)));
  }, []);

  const deleteGroup = useCallback((id: string) => {
    setGroups(prev => prev.map(g => (g.id === id ? { ...g, status: GroupStatus.DELETED, updatedAt: new Date().toISOString() } : g)));
  }, []);

  const getGroupById = useCallback((id: string) => {
    return groups.find(g => g.id === id);
  }, [groups]);

  const value = useMemo(() => ({
    groups,
    users,
    addGroup,
    updateGroup,
    deleteGroup,
    getGroupById,
    isLoading,
  }), [groups, users, addGroup, updateGroup, deleteGroup, getGroupById, isLoading]);

  return (
    <GroupStoreContext.Provider value={value}>
      {children}
    </GroupStoreContext.Provider>
  );
}

export function useGroupStore() {
  const context = useContext(GroupStoreContext);
  if (context === undefined) {
    throw new Error('useGroupStore must be used within a GroupStoreProvider');
  }
  return context;
}
