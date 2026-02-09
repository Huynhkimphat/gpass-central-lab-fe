'use client';

import dynamic from 'next/dynamic';
import { Activity, useState } from 'react';

import { Edit } from 'lucide-react';

import { Button } from '@/components/ui/button';

const EditProfileDialog = dynamic(() =>
  import('./edit-profile-dialog').then((mod) => mod.EditProfileDialog)
);

interface ProfileActionsProps {
  user: {
    id: string;
    displayName?: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    avatarUrl?: string;
    email?: string;
  };
}

export function ProfileActions({ user }: ProfileActionsProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  return (
    <>
      <Button variant='outline' onClick={() => setIsEditDialogOpen(true)}>
        <Edit className='h-4 w-4 mr-2' />
        Edit Profile
      </Button>

      <Activity mode={isEditDialogOpen ? 'visible' : 'hidden'}>
        <EditProfileDialog
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          user={user}
        />
      </Activity>
    </>
  );
}
