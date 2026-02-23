'use client';

import { IconArrowRight } from '@tabler/icons-react';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Edit, Eye, MoreVertical, ShieldCheck, ShieldOff } from 'lucide-react';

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
import { useNavigation } from '@/hooks/use-navigation';

import { PostData, PostStatus } from '../_lib/type';

interface UsePostColumnsProps {
  onEdit: (post: PostData) => void;
  onToggleStatus: (post: PostData) => void;
  onView: (post: PostData) => void;
}

export function usePostColumns({ onEdit, onToggleStatus, onView }: UsePostColumnsProps) {
  const { navigate } = useNavigation();

  const columns: ColumnDef<PostData>[] = [
    {
      accessorKey: 'id',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Post ID' />,
      cell: ({ row }) => (
        <div className='text-xs font-mono text-muted-foreground'>
          {row.getValue('id')}
        </div>
      ),
    },
    {
      accessorKey: 'content',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Content' />,
      cell: ({ row }) => (
        <div className='max-w-[200px] truncate text-sm'>{row.getValue('content')}</div>
      ),
    },
    {
      accessorKey: 'author',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Created By' />
      ),
      cell: ({ row }) => {
        const author = row.original.author;
        return (
          <div className='flex items-center gap-2'>
            <Avatar className='w-6 h-6 border border-border'>
              <AvatarImage src={author.avatarUrl} />
              <AvatarFallback className='text-[10px]'>
                {author.fullName.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <span className='text-sm truncate max-w-[100px]'>{author.fullName}</span>
          </div>
        );
      },
    },
    {
      accessorKey: 'location',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Create In' />,
      cell: ({ row }) => {
        const location = row.original.location;
        return (
          <div className='flex flex-col gap-0.5'>
            <span className='text-sm font-medium'>{location.name}</span>
            <span className='text-[10px] text-muted-foreground capitalize'>
              {location.type}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: 'status',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Post Visibility' />
      ),
      cell: ({ row }) => {
        const status = row.getValue('status') as PostStatus;
        return (
          <Badge
            variant={status === PostStatus.ACTIVE ? 'success' : 'destructive'}
            className='capitalize'
          >
            {status === 'active' ? 'visible' : status}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'createdAt',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Created At' />
      ),
      cell: ({ row }) => {
        const date = row.getValue('createdAt') as string;
        return (
          <div className='text-sm text-muted-foreground'>
            {format(new Date(date), 'dd MMM yyyy')}
          </div>
        );
      },
    },
    {
      accessorKey: 'commentCount',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Comments' />,
      cell: ({ row }) => (
        <div className='text-sm text-center'>{row.getValue('commentCount')}</div>
      ),
    },
    {
      accessorKey: 'likeCount',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Likes' />,
      cell: ({ row }) => (
        <div className='text-sm text-center'>{row.getValue('likeCount')}</div>
      ),
    },
    {
      accessorKey: 'shareCount',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Shares' />,
      cell: ({ row }) => (
        <div className='text-sm text-center'>{row.getValue('shareCount')}</div>
      ),
    },
    {
      accessorKey: 'reportCount',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Reports' />,
      cell: ({ row }) => {
        const count = row.getValue('reportCount') as number;
        return (
          <div className='flex justify-center'>
            {count > 0 ? (
              <Badge
                variant='destructive'
                className='font-bold h-5 px-1.5 min-w-[20px] justify-center'
              >
                {count}
              </Badge>
            ) : (
              <span className='text-muted-foreground text-sm'>0</span>
            )}
          </div>
        );
      },
    },
    {
      id: 'actions',
      header: () => <div className='text-center'>Actions</div>,
      cell: ({ row }) => (
        <div className='flex justify-center' onClick={(e) => e.stopPropagation()}>
          <Button
            variant='ghost'
            size='default'
            onClick={(e) => {
              e.stopPropagation();
              onView(row.original);
            }}
          >
            <IconArrowRight className='mt-0.5' />
            View
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant='ghost' size='icon'>
                  <MoreVertical className='h-4 w-4' />
                </Button>
              }
            />
            <DropdownMenuContent align='end' className='rounded-xl'>
              <DropdownMenuItem onClick={() => onEdit(row.original)}>
                <Edit className='mr-2 h-4 w-4' />
                Edit Post
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onToggleStatus(row.original)}>
                {row.original.status === PostStatus.ACTIVE ? (
                  <>
                    <ShieldOff className='mr-2 h-4 w-4 mt-0.5 text-destructive' />
                    <span className='text-destructive'>Hide Post</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className='mr-2 h-4 w-4' />
                    Show Post
                  </>
                )}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  return { columns };
}
