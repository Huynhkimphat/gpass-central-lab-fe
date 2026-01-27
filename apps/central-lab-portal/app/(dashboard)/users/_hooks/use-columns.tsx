'use client';

import { useRouter } from 'next/navigation';
import React from 'react';

import { ColumnDef } from '@tanstack/react-table';
import { MailIcon, MoreVertical } from 'lucide-react';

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

import { UserData } from '../_lib/type';
import {
  formatDateTime,
  getUserRoleLabel,
  getUserRoleVariant,
  getUserStatusLabel,
  getUserStatusVariant,
} from '../_lib/utils';

function getInitials(user: UserData) {
  if (user.name) {
    return user.name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
  return `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase();
}

export function useColumns() {
  const router = useRouter();

  const columns: ColumnDef<UserData>[] = [
    {
      id: 'index',
      header: '#',
      cell: ({ row }) => {
        return <div className='font-medium'>{row.index + 1}</div>;
      },
    },
    {
      accessorKey: 'name',
      header: 'User',
      cell: ({ row }) => {
        const user = row.original;
        return (
          <div className='flex items-center gap-3'>
            <Avatar className='h-8 w-8'>
              <AvatarImage src={user.avatar} alt={user.name || user.email} />
              <AvatarFallback className='text-xs'>{getInitials(user)}</AvatarFallback>
            </Avatar>
            <div>
              <div className='font-medium'>
                {user.name || `${user.firstName} ${user.lastName}`}
              </div>
              {user.position && (
                <div className='text-xs text-muted-foreground'>{user.position}</div>
              )}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: ({ row }) => {
        return (
          <div className='flex items-center gap-2'>
            <MailIcon className='h-3 w-3 text-muted-foreground' />
            <span className='text-sm'>{row.original.email}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'role',
      header: 'Role',
      cell: ({ row }) => {
        const role = row.original.role;
        return <Badge variant={getUserRoleVariant(role)}>{getUserRoleLabel(role)}</Badge>;
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const status = row.original.status || 'active';
        return (
          <Badge variant={getUserStatusVariant(status)}>
            {getUserStatusLabel(status)}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'department',
      header: 'Department',
      cell: ({ row }) => {
        return <span className='text-sm'>{row.original.department || 'N/A'}</span>;
      },
    },
    {
      accessorKey: 'lastLogin',
      header: 'Last Login',
      cell: ({ row }) => {
        return (
          <span className='text-sm text-muted-foreground'>
            {formatDateTime(row.original.lastLogin)}
          </span>
        );
      },
    },
    {
      id: 'actions',
      header: () => <div className='text-right'>Actions</div>,
      cell: ({ row }) => {
        const user = row.original;

        const handleViewUser = (e: React.MouseEvent) => {
          e.stopPropagation();
          router.push(`/users/${user.id}`);
        };

        return (
          <div className='text-right' onClick={(e) => e.stopPropagation()}>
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
                <DropdownMenuItem onClick={handleViewUser}>View Details</DropdownMenuItem>
                <DropdownMenuItem>Activate</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant='destructive'>Deactivate</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];

  return { columns };
}
