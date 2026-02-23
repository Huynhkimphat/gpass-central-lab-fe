'use client';

import { IconArrowRight, IconBell } from '@tabler/icons-react';
import { ColumnDef } from '@tanstack/react-table';
import { CheckCircle, Download, Eye, MoreVertical, XCircle } from 'lucide-react';

import { DataTableColumnHeader } from '@/components/data-table/data-table-column-header';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import useFormatDate from '@/hooks/use-format-date';
import { useNavigation } from '@/hooks/use-navigation';

import { getServiceConfig, getStatusConfig, getTypeConfig } from '../_lib/config';
import { AccountData, AccountStatus, AccountType } from '../_lib/type';

const DEFAULT_VALUE = '--';

// Random mock assignee index from 0 to 4 for demo
// TODO: Remove this after demo 29/01
const mockAssigneeIndex = () => Math.floor(Math.random() * 5);

export function useColumns() {
  'use memo';

  const { formatDate } = useFormatDate();
  const { navigate } = useNavigation();

  const handleViewClick = (account: AccountData) => {
    navigate(`/account/${account.id}`);
  };

  const columns = [
    {
      id: 'select',
      header: ({ table }) => (
        <div className='flex items-center justify-center'>
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={
              !table.getIsAllPageRowsSelected() && table.getIsSomePageRowsSelected()
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label='Select all'
          />
        </div>
      ),
      cell: ({ row }) => (
        <div
          className='flex items-center justify-center'
          onClick={(e) => e.stopPropagation()}
        >
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label='Select row'
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'thFullname',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Fullname' />
      ),
      cell: ({ row }) => (
        <div className='font-medium text-sm text-primary cursor-pointer'>
          {row.getValue('thFullname') || '--'}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    },
    {
      accessorKey: 'nickName',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Nickname' />
      ),
      cell: ({ row }) => (
        <div className='font-medium text-sm text-primary cursor-pointer'>
          {row.getValue('nickName') || '--'}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    },
    {
      accessorKey: 'role',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Tags' />,
      cell: ({ row }) => {
        return (
          <Badge variant='default' className='capitalize'>
            {row.getValue('role') || '--'}
          </Badge>
        );
      },
      enableSorting: true,
    },
    {
      accessorKey: 'methods',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Login Method' />
      ),
      cell: ({ row }) => (
        <div className='font-medium text-sm'>
          {'Phone Number'}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    },
    {
      accessorKey: 'phoneNumber',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Login Credential' />
      ),
      cell: ({ row }) => (
        <div className='font-medium text-sm text-primary cursor-pointer'>
          {row.getValue('phoneNumber') || '--'}
        </div>
      ),
      enableSorting: true,
      enableHiding: false,
    },
    {
      accessorKey: 'createdAt',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Created Date' />
      ),
      cell: ({ row }) => {
        const date = row.getValue('createdAt') as string;
        return <div>{formatDate(date)}</div>;
      },
      enableSorting: true,
    },

    {
      accessorKey: 'lastLogin',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Last Login' />
      ),
      cell: ({ row }) => {
        const date = row.getValue('lastLogin') as string;
        return <div>{formatDate(date)}</div>;
      },
      enableSorting: true,
    },
    {
      id: 'actions',
      header: () => <div className='text-center'>Actions</div>,
      cell: ({ row }) => {
        const status = row.original.status;

        if (status === AccountStatus.COMPLETED) {
          return (
            <div className='flex justify-center'>
              <Button
                variant='link'
                size='sm'
                onClick={(e) => {
                  e.stopPropagation();
                  // TODO: implement download document
                }}
              >
                <Download className='mr-2 h-4 w-4' />
                Download
              </Button>
            </div>
          );
        }

        if (status === AccountStatus.CANCELED) {
          return (
            <div className='flex justify-center' onClick={(e) => e.stopPropagation()}>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant='ghost' size='icon'>
                      <MoreVertical className='h-4 w-4' />
                      <span className='sr-only'>Open menu</span>
                    </Button>
                  }
                />
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem onClick={() => handleViewClick(row.original)}>
                    <Eye className='mr-2 h-4 w-4' />
                    View
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <XCircle className='mr-2 h-4 w-4' />
                    Cancel
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <CheckCircle className='mr-2 h-4 w-4' />
                    Confirm
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconBell className='mr-2 h-4 w-4' />
                    Alert Customer
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        }

        // Default: waiting, processing, new, accepted → view button
        return (
          <div className='flex justify-center'>
            <Button
              variant='ghost'
              size='sm'
              onClick={(e) => {
                e.stopPropagation();
                handleViewClick(row.original);
              }}
            >
              <IconArrowRight />
              View
            </Button>
          </div>
        );
      },
      enableSorting: false,
      enableHiding: false,
    },
  ] as ColumnDef<AccountData>[];

  return { columns };
}
