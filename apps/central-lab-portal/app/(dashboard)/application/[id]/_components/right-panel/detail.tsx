'use client';

import { Check } from 'lucide-react';
import { useState, useEffect } from 'react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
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
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  },
  {
    id: '2',
    name: 'Jane Smith',
    role: 'Lab Technician',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
  },
  {
    id: '3',
    name: 'Robert Brown',
    role: 'Quality Manager',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert',
  },
  {
    id: '4',
    name: 'Sarah Wilson',
    role: 'Lab Assistant',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    id: '5',
    name: 'Michael Chen',
    role: 'Senior Chemist',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
  },
];

export const ApplicationRightPanelDetail = () => {
  const [selectedUser, setSelectedUser] = useState<User>(USERS[0]);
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

  const filteredUsers = USERS.filter((user) =>
    user.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
  );

  const handleSelectUser = (user: User) => {
    setSelectedUser(user);
    setOpen(false);
  };

  return (
    <Card size='sm'>
      <CardContent className='pt-6'>
        <div className='space-y-4'>
          <div className='space-y-2'>
            <h4 className='text-xs font-bold uppercase tracking-wider text-muted-foreground/70'>
              Assigned Technician
            </h4>

            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger
                render={
                  <div
                    className={cn(
                      'group flex items-center gap-3 p-2 -mx-2 rounded-md cursor-pointer transition-colors hover:bg-muted/50',
                      open && 'bg-muted'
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
                    placeholder='Search technician...'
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
                            <AvatarFallback className='text-[10px] bg-primary/5 text-primary'>
                              {user.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className='flex flex-col flex-1 min-w-0'>
                            <span className='text-xs font-medium truncate'>
                              {user.name}
                            </span>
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
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
