'use client';

import { useRouter } from 'next/navigation';
import { use, useActionState, useState } from 'react';

import { UserPlus } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from '@/components/ui/combobox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { BRANCH_OPTIONS } from '@/features/branch/config';
import { GetCurrentUserResult } from '@/utils/api.server';

import { inviteUser } from '../_lib/actions';
import { UserRole } from '../_lib/type';

export function InviteMemberDialog({
  currentUserPromise,
}: {
  currentUserPromise: Promise<GetCurrentUserResult>;
}) {
  const { user } = use(currentUserPromise);

  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('');
  const [state, formAction, isPending] = useActionState(inviteUser, null);
  const router = useRouter();

  const isSuperAdmin = user?.data.role === 'super_admin';
  const isFormValid =
    email.trim() !== '' && role !== '' && (!isSuperAdmin || selectedBranch !== '');

  // Handle success
  if (state?.success && open) {
    toast.success(state.message);
    setOpen(false);
    router.refresh();
  }

  // Handle error
  if (state?.error && open) {
    toast.error(state.error);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <UserPlus className='h-4 w-4 mr-2' />
            Invite Member
          </Button>
        }
      ></DialogTrigger>
      <DialogContent className='sm:max-w-[500px]'>
        <form action={formAction}>
          <DialogHeader>
            <DialogTitle className='text-lg font-medium'>Invite New Member</DialogTitle>
            <DialogDescription>
              Send an invitation to a new user to join the Central Lab System.
            </DialogDescription>
          </DialogHeader>

          <div className='grid gap-4 py-4'>
            <div className='space-y-2'>
              <Label htmlFor='email'>
                Email Address <span className='text-destructive'>*</span>
              </Label>
              <Input
                id='email'
                name='email'
                type='email'
                placeholder='john.doe@example.com'
                required
                disabled={isPending}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='role'>
                Role <span className='text-destructive'>*</span>
              </Label>
              <Select
                name='role'
                required
                disabled={isPending}
                onValueChange={(value: string | null) => setRole(value ?? '')}
              >
                <SelectTrigger>
                  <SelectValue placeholder='Select role' />
                </SelectTrigger>
                <SelectContent className='p-2'>
                  {isSuperAdmin && (
                    <SelectItem value={UserRole.MEMBER}>Member</SelectItem>
                  )}
                  <SelectItem value={UserRole.ADMIN}>Administrator</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Only for super admin: isSuperAdmin */}
            {isSuperAdmin && (
              <div className='space-y-2'>
                <Label htmlFor='labBranch'>
                  Lab Branch<span className='text-destructive'>*</span>
                </Label>
                <Combobox
                  required
                  items={BRANCH_OPTIONS.filter((b) => b.value !== 'all')}
                  onValueChange={(item) => setSelectedBranch(item.value ?? '')}
                >
                  <ComboboxTrigger
                    render={
                      <Button
                        size='lg'
                        variant='outline'
                        className='w-64 justify-between font-normal'
                      >
                        <ComboboxValue placeholder='Select branch' />
                      </Button>
                    }
                  />
                  <ComboboxContent className='p-2'>
                    <ComboboxInput showTrigger={false} placeholder='Search' />
                    <ComboboxEmpty>No items found.</ComboboxEmpty>
                    <ComboboxList>
                      {(item) => (
                        <ComboboxItem key={item.code} value={item}>
                          {item.label}
                        </ComboboxItem>
                      )}
                    </ComboboxList>
                  </ComboboxContent>
                </Combobox>
              </div>
            )}

            <div className='space-y-2'>
              <Label htmlFor='phoneNumber'>Phone Number</Label>
              <Input
                id='phoneNumber'
                name='phoneNumber'
                type='tel'
                placeholder='+66 XX XXX XXXX'
                disabled={isPending}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type='button'
              variant='outline'
              onClick={() => setOpen(false)}
              disabled={isPending}
            >
              Cancel
            </Button>
            <Button type='submit' disabled={isPending || !isFormValid}>
              {isPending ? 'Sending...' : 'Send Invitation'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
