'use client';

import { useEffect, useState } from 'react';

import { Check } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface User {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

// Hardcoded user list
const USERS: User[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    role: 'Senior Lab Analyst',
    avatar: '',
  },
  {
    id: '2',
    name: 'Jane Smith',
    role: 'Lab Technician',
    avatar: '',
  },
  {
    id: '3',
    name: 'Robert Brown',
    role: 'Quality Manager',
    avatar: '',
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    role: 'Lab Assistant',
    avatar: '',
  },
  {
    id: '5',
    name: 'Michael Chen',
    role: 'Senior Chemist',
    avatar: '',
  },
];

export const AssigneeSelector = ({
  className,
  selectedUser: initialUser,
}: {
  className?: string;
  selectedUser?: number;
}) => {
  const [userList, setUserList] = useState<User[]>(() => {
    const initialIndex = initialUser ?? 0;
    const initial = USERS[initialIndex] || USERS[0];
    const others = USERS.filter((u) => u.id !== initial.id);
    return [initial, ...others];
  });
  const [selectedUser, setSelectedUser] = useState<User>(userList[0]);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');

  // Apply debounce for user searching input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  const filteredUsers = userList.filter((user) =>
    user.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
  );

  const handleSelectUser = (user: User) => {
    setSelectedUser(user);

    // Move the selected user to the first position in the list
    setUserList((prev) => {
      const remainingUsers = prev.filter((u) => u.id !== user.id);
      return [user, ...remainingUsers];
    });

    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        nativeButton={false}
        render={
          <div
            className={cn(
              'group max-w-[280px] flex items-center gap-3 p-2 -mx-2 rounded-md cursor-pointer transition-colors hover:bg-muted/50',
              open && 'bg-muted',
              className
            )}
            role='button'
            tabIndex={0}
            aria-label='Assign technician'
          >
            <Avatar className='size-10 border border-muted'>
              <AvatarImage src={selectedUser.avatar} alt={selectedUser.name} />
              <AvatarFallback className='text-sm font-medium bg-primary/5 text-primary'>
                {selectedUser.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </AvatarFallback>
            </Avatar>
            <div className='flex flex-col min-w-0'>
              <span className='text-sm font-semibold truncate text-foreground group-hover:text-primary transition-colors'>
                {selectedUser.name}
              </span>
              <span className='text-xs text-muted-foreground truncate'>
                {selectedUser.role}
              </span>
            </div>
          </div>
        }
      />
      <PopoverContent className='p-0 w-[280px]' align='start'>
        <Command shouldFilter={false}>
          <CommandInput
            placeholder='Search agent...'
            value={searchQuery}
            onValueChange={setSearchQuery}
          />
          <CommandList>
            <CommandEmpty>No technician found.</CommandEmpty>
            <CommandGroup>
              {filteredUsers.map((user) => (
                <CommandItem
                  key={user.id}
                  value={user.id}
                  onSelect={() => handleSelectUser(user)}
                  className='flex items-center gap-2 p-2 cursor-pointer'
                >
                  <Avatar className='size-8'>
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className='text-xs bg-primary/5 text-primary'>
                      {user.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className='flex flex-col flex-1 min-w-0'>
                    <span className='text-xs font-medium truncate'>{user.name}</span>
                    <span className='text-[10px] text-muted-foreground truncate'>
                      {user.role}
                    </span>
                  </div>
                  {selectedUser.id === user.id && (
                    <Check className='ml-auto size-4 text-primary' />
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
