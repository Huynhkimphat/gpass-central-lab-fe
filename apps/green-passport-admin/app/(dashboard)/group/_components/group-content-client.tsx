'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DataTable } from '@/components/data-table/data-table';
import { GroupFilters } from './group-filters';
import { useGroupColumns } from '../_hooks/use-group-columns';
import { GroupData, GroupTableResponse } from '../_lib/type';
import { UserSelectionDialog } from '@/components/user-selection-dialog';
import { useGroupStore } from '../_lib/store';
import { toast } from 'sonner';

interface GroupContentClientProps {
  initialData: GroupTableResponse;
}

export function GroupContentClient({ initialData }: GroupContentClientProps) {
  const { users } = useGroupStore();
  const [data, setData] = useState(initialData.data);
  const [isUserSelectionOpen, setIsUserSelectionOpen] = useState(false);
  const [selectionTitle, setSelectionTitle] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<GroupData | null>(null);

  const handleSetAdmin = (group: GroupData) => {
    setSelectedGroup(group);
    setSelectionTitle(`Set Admin for ${group.name}`);
    setIsUserSelectionOpen(true);
  };

  const handleAddMember = (group: GroupData) => {
    setSelectedGroup(group);
    setSelectionTitle(`Add Member to ${group.name}`);
    setIsUserSelectionOpen(true);
  };

  const handleDelete = (group: GroupData) => {
    toast.success(`Group "${group.name}" deleted successfully (mock)`);
    setData((prev) => prev.filter((g) => g.id !== group.id));
  };

  const { columns } = useGroupColumns({
    onSetAdmin: handleSetAdmin,
    onAddMember: handleAddMember,
    onDelete: handleDelete,
  });

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl font-bold'>Group Management</h1>
        <Button className='rounded-xl gap-2'>
          <Plus className='w-4 h-4' /> Create Group
        </Button>
      </div>

      <GroupFilters />

      <Card className='shadow-sm border-border rounded-[20px] overflow-hidden'>
        <CardContent className='p-0'>
          <DataTable
            columns={columns}
            data={data}
            pagination={{
              pageIndex: (initialData.pagination.page ?? 1) - 1,
              pageSize: initialData.pagination.pageSize ?? 10,
              pageCount: initialData.pagination.totalPages ?? 1,
            }}
            onPaginationChange={(page, pageSize) =>
              console.log('Pagination:', page, pageSize)
            }
          />
        </CardContent>
      </Card>

      <UserSelectionDialog
        open={isUserSelectionOpen}
        onOpenChange={setIsUserSelectionOpen}
        title={selectionTitle}
        users={users}
        onSelect={(user) => {
          toast.success(`Selected user: ${user.fullName} for ${selectedGroup?.name}`);
        }}
      />
    </div>
  );
}
