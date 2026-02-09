'use client';

import { useRouter } from 'next/navigation';
import { useActionState, useState } from 'react';

import { UserPlus } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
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

import { inviteUser } from '../_lib/actions';
import { UserRole } from '../_lib/type';

export function InviteMemberDialog() {
  const [open, setOpen] = useState(false);
  const [state, formAction, isPending] = useActionState(inviteUser, null);
  const router = useRouter();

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
            {/* <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label htmlFor='firstName'>First Name *</Label>
                <Input
                  id='firstName'
                  name='firstName'
                  placeholder='John'
                  required
                  disabled={isPending}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='lastName'>Last Name *</Label>
                <Input
                  id='lastName'
                  name='lastName'
                  placeholder='Doe'
                  required
                  disabled={isPending}
                />
              </div>
            </div> */}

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
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='role'>
                Role <span className='text-destructive'>*</span>
              </Label>
              <Select name='role' required disabled={isPending}>
                <SelectTrigger>
                  <SelectValue placeholder='Select role' />
                </SelectTrigger>
                <SelectContent className='p-2'>
                  {/* <SelectItem value={UserRole.SCIENTIST}>Lab Scientist</SelectItem> */}
                  {/* <SelectItem value={UserRole.CLT_ADMIN}>CLT Admin</SelectItem> */}
                  <SelectItem value={UserRole.MEMBER}>Member</SelectItem>
                  {/* <SelectItem value={UserRole.VIEWER}>Viewer</SelectItem> */}
                  <SelectItem value={UserRole.ADMIN}>Administrator</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Only for super admin: isSuperAdmin */}
            {/* <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label htmlFor='department'>Department</Label>
                <Input
                  id='department'
                  name='department'
                  placeholder='Laboratory'
                  disabled={isPending}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='labBranch'>Lab Branch</Label>
                <Input
                  id='labBranch'
                  name='labBranch'
                  placeholder='Bangkok'
                  disabled={isPending}
                />
              </div>
            </div> */}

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
            <Button type='submit' disabled={isPending}>
              {isPending ? 'Sending...' : 'Send Invitation'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
