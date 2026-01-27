'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Edit, Lock, MoreVertical, Trash2, UserCheck, UserX } from 'lucide-react';
import { toast } from 'sonner';

import { updateUserStatus } from '@/app/actions/users';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface UserDetailActionsProps {
  userId: string;
  currentStatus: string;
}

export function UserDetailActions({ userId, currentStatus }: UserDetailActionsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleStatusChange = async (newStatus: string) => {
    setIsLoading(true);
    const result = await updateUserStatus(userId, newStatus);

    if (result.success) {
      toast.success(result.message);
      router.refresh();
    } else {
      toast.error(result.error || 'Failed to update status');
    }

    setIsLoading(false);
  };

  return (
    <div className='flex items-center gap-2'>
      <Button variant='outline' disabled={isLoading}>
        <Edit className='h-4 w-4 mr-2' />
        Edit Profile
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant='ghost' size='icon' disabled={isLoading}>
              <MoreVertical className='h-4 w-4' />
              <span className='sr-only'>Open menu</span>
            </Button>
          }
        />
        <DropdownMenuContent align='end'>
          {currentStatus !== 'active' && (
            <DropdownMenuItem onClick={() => handleStatusChange('active')}>
              <UserCheck className='mr-2 h-4 w-4' />
              Activate User
            </DropdownMenuItem>
          )}

          {currentStatus === 'active' && (
            <DropdownMenuItem onClick={() => handleStatusChange('inactive')}>
              <UserX className='mr-2 h-4 w-4' />
              Deactivate User
            </DropdownMenuItem>
          )}

          <DropdownMenuItem onClick={() => handleStatusChange('suspended')}>
            <Lock className='mr-2 h-4 w-4' />
            Suspend User
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem className='text-destructive'>
            <Trash2 className='mr-2 h-4 w-4' />
            Delete User
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
