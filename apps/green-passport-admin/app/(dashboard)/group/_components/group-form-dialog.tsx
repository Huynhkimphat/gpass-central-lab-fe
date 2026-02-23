'use client';

import { useState, useEffect } from 'react';
import { User, Globe, Lock } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { GroupData, GroupPrivacy, GroupStatus, GroupAccount } from '../_lib/type';
import { useGroupStore } from '../_lib/store';
import { UserSelectionDialog } from '@/components/user-selection-dialog';

interface GroupFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  group?: GroupData; // If provided, it's Edit mode
  onSuccess: () => void;
}

export function GroupFormDialog({
  open,
  onOpenChange,
  group,
  onSuccess,
}: GroupFormDialogProps) {
  const { addGroup, updateGroup, users } = useGroupStore();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);
  const [admin, setAdmin] = useState<GroupAccount | null>(null);
  const [isUserPickerOpen, setIsUserPickerOpen] = useState(false);

  useEffect(() => {
    if (group) {
      setName(group.name);
      setDescription(group.description || '');
      setIsPrivate(group.privacy === GroupPrivacy.PRIVATE);
      setAdmin(group.admin);
    } else {
      setName('');
      setDescription('');
      setIsPrivate(false);
      setAdmin(null);
    }
  }, [group, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !admin) return;

    const data = {
      name,
      description,
      privacy: isPrivate ? GroupPrivacy.PRIVATE : GroupPrivacy.PUBLIC,
      status: GroupStatus.ACTIVE,
      admin,
      memberCount: group ? group.memberCount : 1, // Default to 1 member (the admin)
    };

    if (group) {
      updateGroup(group.id, data);
    } else {
      addGroup(data);
    }

    onSuccess();
    onOpenChange(false);
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className='sm:max-w-[480px] rounded-[24px]'>
          <DialogHeader>
            <DialogTitle>{group ? 'Edit Group' : 'Create New Group'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className='space-y-6 pt-4'>
            <div className='space-y-4'>
              <div className='space-y-2'>
                <Label htmlFor='name'>Group Name</Label>
                <Input
                  id='name'
                  placeholder='Enter group name'
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className='rounded-xl'
                  required
                />
              </div>

              <div className='space-y-2'>
                <Label htmlFor='description'>Description</Label>
                <Textarea
                  id='description'
                  placeholder='Describe what this group is about'
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className='rounded-xl min-h-[100px]'
                />
              </div>

              <div className='flex items-center justify-between p-4 rounded-xl border border-border bg-muted/5'>
                <div className='flex items-center gap-3'>
                  {isPrivate ? (
                    <Lock className='w-4 h-4 text-primary' />
                  ) : (
                    <Globe className='w-4 h-4 text-primary' />
                  )}
                  <div className='flex flex-col'>
                    <span className='text-sm font-medium'>Private Group</span>
                    <span className='text-xs text-muted-foreground'>
                      Only invited members can access
                    </span>
                  </div>
                </div>
                <Switch
                  checked={isPrivate}
                  onCheckedChange={setIsPrivate}
                />
              </div>

              <div className='space-y-2'>
                <Label>Group Administrator</Label>
                {admin ? (
                  <div className='flex items-center justify-between p-3 rounded-xl border border-border'>
                    <div className='flex items-center gap-3'>
                      <Avatar className='border border-border size-8'>
                        <AvatarImage src={admin.avatarUrl} />
                        <AvatarFallback>{admin.fullName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className='flex flex-col'>
                        <span className='text-sm font-medium'>{admin.fullName}</span>
                        <span className='text-xs text-muted-foreground'>{admin.phoneNumber}</span>
                      </div>
                    </div>
                    <Button
                      type='button'
                      variant='ghost'
                      size='sm'
                      className='text-xs'
                      onClick={() => setIsUserPickerOpen(true)}
                    >
                      Change
                    </Button>
                  </div>
                ) : (
                  <Button
                    type='button'
                    variant='outline'
                    className='w-full border-dashed rounded-xl h-12 flex gap-2'
                    onClick={() => setIsUserPickerOpen(true)}
                  >
                    <User className='w-4 h-4' />
                    Select Admin
                  </Button>
                )}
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
                {group ? 'Save Changes' : 'Create Group'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <UserSelectionDialog
        open={isUserPickerOpen}
        onOpenChange={setIsUserPickerOpen}
        title='Select Group Admin'
        users={users}
        onSelect={(user) => setAdmin(user)}
      />
    </>
  );
}
