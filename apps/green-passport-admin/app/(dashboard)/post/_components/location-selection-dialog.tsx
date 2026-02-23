'use client';

import { User, Globe } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { PostLocation } from '../_lib/type';
import { GroupData } from '../../group/_lib/type';

interface LocationSelectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groups: GroupData[];
  onSelect: (location: PostLocation) => void;
}

export function LocationSelectionDialog({
  open,
  onOpenChange,
  groups,
  onSelect,
}: LocationSelectionDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[420px] rounded-[24px] p-0 overflow-hidden'>
        <DialogHeader className='p-6 pb-0'>
          <DialogTitle>Select Destination</DialogTitle>
        </DialogHeader>
        <div className='p-6 flex flex-col gap-4'>
          <ScrollArea className='h-[300px]'>
            <div className='flex flex-col gap-2'>
              <button
                type='button'
                className='flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-muted transition-colors text-left'
                onClick={() => {
                  onSelect({ type: 'personal', name: 'Personal Board' });
                  onOpenChange(false);
                }}
              >
                <User className='size-5 text-primary' />
                <div className='flex flex-col'>
                  <span className='text-sm font-medium'>Personal Board</span>
                  <span className='text-xs text-muted-foreground'>Post to user's own timeline</span>
                </div>
              </button>

              {groups.map((group) => (
                <button
                  key={group.id}
                  type='button'
                  className='flex items-center gap-3 p-4 rounded-xl border border-border hover:bg-muted transition-colors text-left'
                  onClick={() => {
                    onSelect({ type: 'group', id: group.id, name: group.name });
                    onOpenChange(false);
                  }}
                >
                  <Globe className='size-5 text-primary' />
                  <div className='flex flex-col'>
                    <span className='text-sm font-medium'>{group.name}</span>
                    <span className='text-xs text-muted-foreground'>Post to group community</span>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
