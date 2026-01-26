'use client';

import { useState } from 'react';

import { LinkIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

import InviteProfile from './invite-profile';

export default function InviteMemberButton() {
  return (
    <>
      <Dialog>
        <DialogTrigger
          render={
            <Button variant='outline'>
              <LinkIcon />
              Invite Members
            </Button>
          }
        />
        <DialogContent className='max-w-4xl sm:min-w-[500px]'>
          <InviteProfile />
        </DialogContent>
      </Dialog>
    </>
  );
}
