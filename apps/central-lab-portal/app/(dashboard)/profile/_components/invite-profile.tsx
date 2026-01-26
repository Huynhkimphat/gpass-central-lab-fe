'use client';

import Link from 'next/link';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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

export default function InviteProfile() {
  const [activeTab, setActiveTab] = useState('single');
  return (
    <Card className='w-full'>
      <CardHeader>
        <CardTitle>Manage Users</CardTitle>
        <CardDescription>Invite and manage users for your organization.</CardDescription>
      </CardHeader>
      <CardContent>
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
          <div className='space-y-4 mt-6'>
            <div>
              <Label htmlFor='email'>Email</Label>
              <Input id='email' type='email' placeholder='Enter email address' />
            </div>
            <div>
              <Label htmlFor='role'>Role</Label>
              <Select id='role' defaultValue='viewer'>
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
            <Button>Invite User</Button>
          </div>
        )}
        {activeTab === 'multiple' && (
          <div className='space-y-4 mt-6'>
            <div>
              <Label htmlFor='emails'>Email Addresses</Label>
              <Textarea
                id='emails'
                placeholder='Enter email addresses separated by commas'
                className='min-h-[100px]'
              />
            </div>
            <div>
              <Label htmlFor='role'>Role</Label>
              <Select id='role' defaultValue='viewer'>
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
            <Button>Invite Users</Button>
          </div>
        )}
      </CardContent>
      <Card className='mt-8'>
        <CardHeader>
          <CardTitle>Invited Users</CardTitle>
        </CardHeader>
        <CardContent>
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4'>
            <Card className='relative'>
              <CardContent>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-sm font-medium'>John Doe</p>
                    <p className='text-sm text-muted-foreground'>john@example.com</p>
                  </div>
                  <Button variant='ghost' size='sm'>
                    <XIcon className='w-4 h-4' />
                  </Button>
                </div>
                <div className='mt-4 text-sm text-muted-foreground'>
                  Pending Invitation
                </div>
              </CardContent>
            </Card>
            <Card className='relative'>
              <CardContent>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-sm font-medium'>Jane Smith</p>
                    <p className='text-sm text-muted-foreground'>jane@example.com</p>
                  </div>
                  <div className='flex items-center gap-2'>
                    <Button variant='ghost' size='sm'>
                      <FilePenIcon className='w-4 h-4' />
                    </Button>
                    <Button variant='ghost' size='sm'>
                      <TrashIcon className='w-4 h-4' />
                    </Button>
                  </div>
                </div>
                <div className='mt-4 text-sm text-muted-foreground'>
                  <div className='flex items-center gap-2 text-green-500'>
                    <CheckIcon className='w-4 h-4' />
                    On board
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className='relative'>
              <CardContent>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-sm font-medium'>Bob Johnson</p>
                    <p className='text-sm text-muted-foreground'>bob@example.com</p>
                  </div>
                  <div className='flex items-center gap-2'>
                    <Button variant='ghost' size='sm'>
                      <FilePenIcon className='w-4 h-4' />
                    </Button>
                    <Button variant='ghost' size='sm'>
                      <TrashIcon className='w-4 h-4' />
                    </Button>
                  </div>
                </div>
                <div className='mt-4 text-sm text-muted-foreground'>
                  <div className='flex items-center gap-2 text-green-500'>
                    <CheckIcon className='w-4 h-4' />
                    On board
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </Card>
  );
}

function CheckIcon(props) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M20 6 9 17l-5-5' />
    </svg>
  );
}

function FilePenIcon(props) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M12 22h6a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v10' />
      <path d='M14 2v4a2 2 0 0 0 2 2h4' />
      <path d='M10.4 12.6a2 2 0 1 1 3 3L8 21l-4 1 1-4Z' />
    </svg>
  );
}

function TrashIcon(props) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M3 6h18' />
      <path d='M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6' />
      <path d='M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2' />
    </svg>
  );
}

function XIcon(props) {
  return (
    <svg
      {...props}
      xmlns='http://www.w3.org/2000/svg'
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    >
      <path d='M18 6 6 18' />
      <path d='m6 6 12 12' />
    </svg>
  );
}
