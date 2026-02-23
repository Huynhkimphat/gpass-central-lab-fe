'use client';

import {
  Users,
  Globe,
  Lock,
  Edit,
  Trash2,
  ChevronLeft
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { GroupData, GroupPrivacy } from '../../_lib/type';
import { ROUTES } from '@/lib/routes';

interface GroupHeaderProps {
  group: GroupData;
  onEdit: () => void;
  onDelete: () => void;
  isDeleted: boolean;
}

export function GroupHeader({ group, onEdit, onDelete, isDeleted }: GroupHeaderProps) {
  const router = useRouter();

  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-4'>
        <Button
          variant='ghost'
          size='icon'
          className='rounded-xl'
          onClick={() => router.push(ROUTES.GROUP.LIST as any)}
        >
          <ChevronLeft className='size-5' />
        </Button>
        <div className='w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center'>
          <Users className='w-6 h-6 text-primary' />
        </div>
        <div>
          <h1 className='text-2xl font-bold'>{group.name}</h1>
          <p className='text-muted-foreground text-sm flex items-center gap-2'>
            {group.privacy === GroupPrivacy.PUBLIC ? (
              <><Globe className='w-3 h-3' /> Public Group</>
            ) : (
              <><Lock className='w-3 h-3' /> Private Group</>
            )}
            <span>•</span>
            {group.memberCount} Members
          </p>
        </div>
      </div>
      <div className='flex items-center gap-3'>
        <Button variant='outline' className='rounded-xl gap-2' onClick={onEdit}>
          <Edit className='w-4 h-4' /> Edit Group
        </Button>
        <Button
          variant='destructive'
          className='rounded-xl gap-2'
          onClick={onDelete}
          disabled={isDeleted}
        >
          <Trash2 className='w-4 h-4' /> Delete
        </Button>
      </div>
    </div>
  );
}
