'use client';

import { useState } from 'react';
import { Search, User } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface UserData {
  id: string;
  fullName: string;
  avatarUrl?: string;
  phoneNumber?: string;
  [key: string]: any;
}

interface UserSelectionDialogProps<T extends UserData> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  users: T[];
  onSelect: (user: T) => void;
  title?: string;
}

export function UserSelectionDialog<T extends UserData>({
  open,
  onOpenChange,
  users = [],
  onSelect,
  title = 'Select User',
}: UserSelectionDialogProps<T>) {
  const [search, setSearch] = useState('');

  const filteredUsers = users.filter((user) =>
    user.fullName.toLowerCase().includes(search.toLowerCase()) ||
    (user.phoneNumber && user.phoneNumber.includes(search))
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[425px] p-0 overflow-hidden rounded-[20px]'>
        <DialogHeader className='p-6 pb-0'>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className='p-6 flex flex-col gap-4'>
          <div className='relative'>
            <Search className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground' />
            <Input
              placeholder='Search by name or phone...'
              className='pl-10 rounded-xl'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <ScrollArea className='h-[300px] pr-4'>
            <div className='flex flex-col gap-2'>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <button
                    key={user.id}
                    type='button'
                    onClick={() => {
                      onSelect(user);
                      onOpenChange(false);
                      setSearch('');
                    }}
                    className='flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-colors text-left w-full group'
                  >
                    <Avatar className='border border-border'>
                      <AvatarImage src={user.avatarUrl} />
                      <AvatarFallback>
                        <User className='w-4 h-4 text-muted-foreground' />
                      </AvatarFallback>
                    </Avatar>
                    <div className='flex flex-col min-w-0'>
                      <span className='text-sm font-medium text-foreground group-hover:text-primary transition-colors'>
                        {user.fullName}
                      </span>
                      {user.phoneNumber && (
                        <span className='text-xs text-muted-foreground'>
                          {user.phoneNumber}
                        </span>
                      )}
                    </div>
                  </button>
                ))
              ) : (
                <div className='py-12 text-center text-muted-foreground text-sm'>
                  No users found
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
