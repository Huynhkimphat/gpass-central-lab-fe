'use client';

import Link from 'next/link';
import { useState } from 'react';

import { CheckIcon, FilePenIcon, TrashIcon, XIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

type InvitedUser = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'pending' | 'onboard';
};

export default function InviteProfile() {
  const [activeTab, setActiveTab] = useState('single');
  const [singleEmail, setSingleEmail] = useState('');
  const [singleRole, setSingleRole] = useState('viewer');
  const [multipleEmails, setMultipleEmails] = useState('');
  const [multipleRole, setMultipleRole] = useState('viewer');
  const [invitedUsers, setInvitedUsers] = useState<InvitedUser[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'viewer',
      status: 'pending',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'editor',
      status: 'onboard',
    },
    {
      id: '3',
      name: 'Bob Johnson',
      email: 'bob@example.com',
      role: 'admin',
      status: 'onboard',
    },
  ]);

  const handleInviteSingleUser = () => {
    if (!singleEmail) return;

    const emailName = singleEmail.split('@')[0];
    const name = emailName
      .split('.')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

    const newUser: InvitedUser = {
      id: Date.now().toString(),
      name: name || 'New User',
      email: singleEmail,
      role: singleRole,
      status: 'pending',
    };

    setInvitedUsers([newUser, ...invitedUsers]);
    setSingleEmail('');
    setSingleRole('viewer');
  };

  const handleInviteMultipleUsers = () => {
    if (!multipleEmails) return;

    const emails = multipleEmails
      .split(',')
      .map((email) => email.trim())
      .filter((email) => email.includes('@'));

    const newUsers: InvitedUser[] = emails.map((email) => {
      const emailName = email.split('@')[0];
      const name = emailName
        .split('.')
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');

      return {
        id: Date.now().toString() + Math.random(),
        name: name || 'New User',
        email,
        role: multipleRole,
        status: 'pending',
      };
    });

    setInvitedUsers([...newUsers, ...invitedUsers]);
    setMultipleEmails('');
    setMultipleRole('viewer');
  };

  const handleRemoveUser = (id: string) => {
    setInvitedUsers(invitedUsers.filter((user) => user.id !== id));
  };
  return (
    <div className='w-full space-y-6'>
      <div>
        <h2 className='text-lg font-semibold'>Manage Users</h2>
        <p className='text-sm text-muted-foreground mt-1'>
          Invite and manage users for your organization.
        </p>
      </div>

      <div className='space-y-6'>
        <div className='flex border-b'>
          <Link
            href='#'
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'single'
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-muted-foreground'
            }`}
            onClick={() => setActiveTab('single')}
            prefetch={false}
          >
            Invite Single User
          </Link>
          <Link
            href='#'
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'multiple'
                ? 'border-b-2 border-primary text-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-muted-foreground'
            }`}
            onClick={() => setActiveTab('multiple')}
            prefetch={false}
          >
            Invite Multiple Users
          </Link>
        </div>

        {activeTab === 'single' && (
          <div className='space-y-4'>
            <div className='space-y-1'>
              <Label htmlFor='email'>Email</Label>
              <Input
                id='email'
                type='email'
                placeholder='Enter email address'
                value={singleEmail}
                onChange={(e) => setSingleEmail(e.target.value)}
              />
            </div>
            <div className='space-y-1'>
              <Label htmlFor='role'>Role</Label>
              <Select value={singleRole} onValueChange={setSingleRole}>
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder='Select role' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='viewer'>Viewer</SelectItem>
                  <SelectItem value='editor'>Editor</SelectItem>
                  <SelectItem value='admin'>Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleInviteSingleUser} disabled={!singleEmail}>
              Invite User
            </Button>
          </div>
        )}

        {activeTab === 'multiple' && (
          <div className='space-y-4'>
            <div className='space-y-1'>
              <Label htmlFor='emails'>Email Addresses</Label>
              <Textarea
                id='emails'
                placeholder='Enter email addresses separated by commas'
                className='min-h-[100px]'
                value={multipleEmails}
                onChange={(e) => setMultipleEmails(e.target.value)}
              />
            </div>
            <div className='space-y-1'>
              <Label htmlFor='role'>Role</Label>
              <Select value={multipleRole} onValueChange={setMultipleRole}>
                <SelectTrigger className='w-full'>
                  <SelectValue placeholder='Select role' />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='viewer'>Viewer</SelectItem>
                  <SelectItem value='editor'>Editor</SelectItem>
                  <SelectItem value='admin'>Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleInviteMultipleUsers} disabled={!multipleEmails}>
              Invite Users
            </Button>
          </div>
        )}
      </div>

      <div className='space-y-4 pt-6 border-t'>
        <h3 className='text-base font-semibold'>Invited Users ({invitedUsers.length})</h3>
        {invitedUsers.length === 0 ? (
          <div className='text-center py-8 text-muted-foreground'>
            No invited users yet. Start by inviting someone above.
          </div>
        ) : (
          <div className='space-y-2'>
            {invitedUsers.map((user) => (
              <div
                key={user.id}
                className='flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors'
              >
                <div className='flex items-center gap-4 flex-1 min-w-0'>
                  <div className='min-w-0 flex-1'>
                    <p className='text-sm font-medium truncate'>{user.name}</p>
                    <p className='text-sm text-muted-foreground truncate'>{user.email}</p>
                  </div>
                  <div className='text-xs text-muted-foreground uppercase whitespace-nowrap px-2'>
                    {user.role}
                  </div>
                  {user.status === 'pending' ? (
                    <div className='text-sm text-muted-foreground whitespace-nowrap'>
                      Pending Invitation
                    </div>
                  ) : (
                    <div className='flex items-center gap-2 text-green-500 text-sm whitespace-nowrap'>
                      <CheckIcon className='w-4 h-4' />
                      On board
                    </div>
                  )}
                </div>
                <div className='flex items-center gap-1 shrink-0 ml-2'>
                  {user.status === 'pending' ? (
                    <Button
                      variant='ghost'
                      size='sm'
                      onClick={() => handleRemoveUser(user.id)}
                    >
                      <XIcon className='w-4 h-4' />
                    </Button>
                  ) : (
                    <>
                      <Button variant='ghost' size='sm'>
                        <FilePenIcon className='w-4 h-4' />
                      </Button>
                      <Button
                        variant='ghost'
                        size='sm'
                        onClick={() => handleRemoveUser(user.id)}
                      >
                        <TrashIcon className='w-4 h-4' />
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
