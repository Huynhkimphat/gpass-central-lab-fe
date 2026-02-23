'use client';

import { ChevronLeft, User, Edit } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { AccountIdentityData } from '../../_lib/type';
import { ROUTES } from '@/lib/routes';

interface AccountHeaderProps {
  account: AccountIdentityData;
  onEdit: () => void;
}

export function AccountHeader({ account, onEdit }: AccountHeaderProps) {
  const router = useRouter();

  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-4'>
        <Button
          variant='ghost'
          size='icon'
          className='rounded-xl'
          onClick={() => router.push(ROUTES.ACCOUNT.LIST as any)}
        >
          <ChevronLeft className='size-5' />
        </Button>
        <div className='w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center'>
          <User className='w-6 h-6 text-primary' />
        </div>
        <div>
          <h1 className='text-2xl font-bold'>Account Detail</h1>
        </div>
      </div>
      <div className='flex items-center gap-3'>
        <Button variant='outline' className='rounded-xl gap-2' onClick={onEdit}>
          <Edit className='w-4 h-4' /> Edit Profile
        </Button>
      </div>
    </div>
  );
}
