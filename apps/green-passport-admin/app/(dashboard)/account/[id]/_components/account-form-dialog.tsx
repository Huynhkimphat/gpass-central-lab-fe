'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { AccountIdentityData } from '../../_lib/type';
import { toast } from 'sonner';

interface AccountFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  account: AccountIdentityData;
  onSuccess: (updatedData: Partial<AccountIdentityData>) => void;
}

export function AccountFormDialog({
  open,
  onOpenChange,
  account,
  onSuccess,
}: AccountFormDialogProps) {
  const [nickname, setNickname] = useState('');
  const [enFullname, setEnFullname] = useState('');
  const [thFullname, setThFullname] = useState('');

  useEffect(() => {
    if (open && account) {
      setNickname(account.nickname || '');
      setEnFullname(account.enFullName || '');
      setThFullname(account.thFullName || '');
    }
  }, [open, account]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Prepare the payload
    const updatedData: Partial<AccountIdentityData> = {
      nickname,
      enFullName: enFullname,
      thFullName: thFullname,
    };

    // Here we would normally call the API
    console.log('Updating account with data:', updatedData);

    // Simulate Success
    toast.success('Account updated successfully (Mock)');
    onSuccess(updatedData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[480px] rounded-[24px]'>
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className='space-y-6 pt-4'>
          <div className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='nickname'>Nickname</Label>
              <Input
                id='nickname'
                placeholder='Enter nickname'
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className='rounded-xl'
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='thFullname'>Full Name (Thai)</Label>
              <Input
                id='thFullname'
                placeholder='Enter Thai full name'
                value={thFullname}
                onChange={(e) => setThFullname(e.target.value)}
                className='rounded-xl'
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='enFullname'>Full Name (English)</Label>
              <Input
                id='enFullname'
                placeholder='Enter English full name'
                value={enFullname}
                onChange={(e) => setEnFullname(e.target.value)}
                className='rounded-xl'
              />
            </div>
          </div>

          <DialogFooter className='gap-2 sm:gap-0'>
            <Button
              type='button'
              variant='ghost'
              onClick={() => onOpenChange(false)}
              className='rounded-xl'
            >
              Cancel
            </Button>
            <Button type='submit' className='rounded-xl px-8'>
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
