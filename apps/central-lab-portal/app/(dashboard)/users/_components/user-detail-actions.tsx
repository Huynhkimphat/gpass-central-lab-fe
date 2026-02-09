'use client';

import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { Activity, useState } from 'react';

import { Edit, Lock, MoreVertical, Trash2, UserCheck, UserX } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import { updateUserStatus } from '../_lib/actions';
import type { UserData } from '../_lib/type';

const EditProfileDialog = dynamic(() =>
  import('./edit-profile-dialog').then((mod) => mod.EditProfileDialog)
);

interface UserDetailActionsProps {
  userId: string;
  currentStatus: string;
  userData: UserData;
}

export function UserDetailActions({
  userId,
  currentStatus,
  userData,
}: UserDetailActionsProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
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
      <Button variant='outline' disabled={isLoading} onClick={() => setIsEditDialogOpen(true)}>
        <Edit className='h-4 w-4 mr-2' />
        Edit Profile
      </Button>

      <Activity mode={isEditDialogOpen ? 'visible' : 'hidden'}>
        <EditProfileDialog
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          userId={userId}
          userData={userData}
        />
      </Activity>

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
