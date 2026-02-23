'use client';

import { ColumnDef } from '@tanstack/react-table';
import { MoreVertical, UserPlus, UserCog, Trash2, Eye } from 'lucide-react';
import { DataTableColumnHeader } from '@/components/data-table/data-table-column-header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { GroupData, GroupPrivacy, GroupStatus } from '../_lib/type';
import { useNavigation } from '@/hooks/use-navigation';

interface UseGroupColumnsProps {
  onSetAdmin: (group: GroupData) => void;
  onAddMember: (group: GroupData) => void;
  onDelete: (group: GroupData) => void;
}

export function useGroupColumns({
  onSetAdmin,
  onAddMember,
  onDelete,
}: UseGroupColumnsProps) {
  const { navigate } = useNavigation();

  const columns: ColumnDef<GroupData>[] = [
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Group Name' />
      ),
      cell: ({ row }) => (
        <div
          className='font-medium text-sm text-primary cursor-pointer hover:underline'
          onClick={() => navigate(`/group/${row.original.id}`)}
        >
          {row.getValue('name')}
        </div>
      ),
    },
    {
      accessorKey: 'privacy',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Privacy' />
      ),
      cell: ({ row }) => {
        const privacy = row.getValue('privacy') as GroupPrivacy;
        return (
          <Badge
            variant={privacy === GroupPrivacy.PUBLIC ? 'secondary' : 'outline'}
            className='capitalize'
          >
            {privacy}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'status',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Status' />
      ),
      cell: ({ row }) => {
        const status = row.getValue('status') as GroupStatus;
        return (
          <Badge
            variant={status === GroupStatus.ACTIVE ? 'default' : 'destructive'}
            className='capitalize'
          >
            {status}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'admin',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Admin' />
      ),
      cell: ({ row }) => {
        const admin = row.original.admin;
        return (
          <div className='flex items-center gap-2'>
            <Avatar className='w-6 h-6 border border-border'>
              <AvatarImage src={admin.avatarUrl} />
              <AvatarFallback className='text-[10px]'>
                {admin.fullName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <span className='text-sm truncate max-w-[120px]'>
              {admin.fullName}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: 'memberCount',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Members' />
      ),
      cell: ({ row }) => (
        <div className='text-sm'>{row.getValue('memberCount')}</div>
      ),
    },
    {
      accessorKey: 'totalPosts',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Total Posts' />
      ),
      cell: ({ row }) => (
        <div className='text-sm'>{row.getValue('totalPosts')}</div>
      ),
    },
    {
      accessorKey: 'postsPerDay',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Posts / Day' />
      ),
      cell: ({ row }) => (
        <div className='text-sm'>{row.getValue('postsPerDay')}</div>
      ),
    },
    {
      id: 'actions',
      header: () => <div className='text-center'>Actions</div>,
      cell: ({ row }) => (
        <div className='flex justify-center' onClick={(e) => e.stopPropagation()}>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant='ghost' size='icon'>
                  <MoreVertical className='h-4 w-4' />
                </Button>
              }
            />
            <DropdownMenuContent align='end' className='rounded-xl'>
              <DropdownMenuItem onClick={() => navigate(`/group/${row.original.id}`)}>
                <Eye className='mr-2 h-4 w-4' />
                View Details
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => onSetAdmin(row.original)}>
                <UserCog className='mr-2 h-4 w-4' />
                Set Admin
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onAddMember(row.original)}>
                <UserPlus className='mr-2 h-4 w-4' />
                Add Member
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className='text-destructive'
                onClick={() => onDelete(row.original)}
                disabled={row.original.status === GroupStatus.DELETED}
              >
                <Trash2 className='mr-2 h-4 w-4' />
                Delete Group
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  return { columns };
}
