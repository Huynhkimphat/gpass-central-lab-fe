'use client';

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
        <DialogContent className='max-w-7xl max-h-[90vh] overflow-hidden flex flex-col'>
          <div className='overflow-y-auto flex-1 -mx-6 px-6'>
            <InviteProfile />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
