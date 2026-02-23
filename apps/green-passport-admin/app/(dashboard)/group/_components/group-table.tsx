'use client';

import { useState, useMemo } from 'react';
import { SortingState } from '@tanstack/react-table';
import { DataTable } from '@/components/data-table/data-table';
import { useNavigation } from '@/hooks/use-navigation';
import { useGroupColumns } from '../_hooks/use-group-columns';
import { GroupData } from '../_lib/type';
import { UserSelectionDialog } from '@/components/user-selection-dialog';
import { GroupFormDialog } from './group-form-dialog';
import { toast } from 'sonner';
import { useGroupStore } from '../_lib/store';
import { useGroupFilter } from '../_hooks/use-group-filter';

export function GroupTable() {
  const { groups, updateGroup, deleteGroup, isLoading, users } = useGroupStore();
  const { filters } = useGroupFilter();
  const { navigate } = useNavigation();

  const [isUserSelectionOpen, setIsUserSelectionOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectionTitle, setSelectionTitle] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<GroupData | null>(null);
  const [sorting, setSorting] = useState<SortingState>([]);

  // Apply filters and pagination locally for the demo
  const filteredAndSortedData = useMemo(() => {
    let result = [...groups];

    // Filter by keyword
    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase();
      result = result.filter(g => g.name.toLowerCase().includes(kw));
    }

    // Filter by status
    if (filters.status && filters.status !== 'all') {
      result = result.filter(g => g.status === filters.status);
    }

    // Filter by privacy
    if (filters.privacy && filters.privacy !== 'all') {
      result = result.filter(g => g.privacy === filters.privacy);
    }

    // Apply sorting
    if (sorting.length > 0) {
      const sort = sorting[0];
      const field = sort.id as keyof GroupData;
      result.sort((a, b) => {
        const aVal = a[field];
        const bVal = b[field];
        if (aVal === undefined || bVal === undefined) return 0;

        let comparison = 0;
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          comparison = aVal.localeCompare(bVal);
        } else if (typeof aVal === 'number' && typeof bVal === 'number') {
          comparison = aVal - bVal;
        }

        return sort.desc ? -comparison : comparison;
      });
    }

    return result;
  }, [groups, filters, sorting]);

  const page = filters.page ? parseInt(filters.page, 10) : 1;
  const limit = filters.limit ? parseInt(filters.limit, 10) : 10;

  const paginatedData = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredAndSortedData.slice(start, start + limit);
  }, [filteredAndSortedData, page, limit]);

  const totalPages = Math.ceil(filteredAndSortedData.length / limit);

  const handleSetAdmin = (group: GroupData) => {
    setSelectedGroup(group);
    setSelectionTitle(`Set Admin for ${group.name}`);
    setIsUserSelectionOpen(true);
  };

  const handleAddMember = (group: GroupData) => {
    setSelectedGroup(group);
    updateGroup(group.id, { memberCount: group.memberCount + 1 });
    toast.success(`Add member to ${group.name} (Count: ${group.memberCount + 1})`);
  };

  const handleDelete = (group: GroupData) => {
    deleteGroup(group.id);
    toast.success(`Group "${group.name}" marked as deleted`);
  };

  const handleEdit = (group: GroupData) => {
    setSelectedGroup(group);
    setIsEditOpen(true);
  };

  const { columns } = useGroupColumns({
    onSetAdmin: handleSetAdmin,
    onAddMember: handleAddMember,
    onDelete: handleDelete,
  });

  const handleRowClick = (row: GroupData) => {
    navigate(`/group/${row.id}`);
  };

  const handlePaginationChange = (newPageIndex: number, newPageSize: number) => {
    const params = new URLSearchParams(window.location.search);
    params.set('page', String(newPageIndex + 1));
    params.set('limit', String(newPageSize));
    navigate(`?${params.toString()}`, { scroll: false });
  };

  if (isLoading) {
    return (
      <div className='space-y-4 flex-1'>
        <div className='h-10 w-full bg-muted animate-pulse rounded-xl' />
        <div className='space-y-2'>
          {[...Array(5)].map((_, i) => (
            <div key={i} className='h-12 w-full bg-muted rounded-xl animate-pulse' />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <DataTable
        columns={columns}
        data={paginatedData}
        serverSide
        onRowClick={handleRowClick}
        pagination={{
          pageIndex: page - 1,
          pageSize: limit,
          pageCount: totalPages,
        }}
        onPaginationChange={handlePaginationChange}
        onSortingChange={setSorting}
      />

      <UserSelectionDialog
        open={isUserSelectionOpen}
        onOpenChange={setIsUserSelectionOpen}
        title={selectionTitle}
        users={users}
        onSelect={(user) => {
          if (selectedGroup) {
            updateGroup(selectedGroup.id, { admin: user });
            toast.success(`Updated admin for ${selectedGroup.name}`);
          }
        }}
      />

      {selectedGroup && (
        <GroupFormDialog
          open={isEditOpen}
          onOpenChange={setIsEditOpen}
          group={selectedGroup}
          onSuccess={() => toast.success('Group updated successfully!')}
        />
      )}
    </>
  );
}
