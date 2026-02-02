'use client';

import { useState, useTransition } from 'react';

import { IconBuilding, IconCheck, IconChevronDown } from '@tabler/icons-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

import { changeBranch } from '../actions';
import { BRANCH_OPTIONS, getBranchLabel } from '../config';
import { BranchValue } from '../type';

interface BranchSelectorProps {
  selectedBranch?: string | null;
  className?: string;
}

export function BranchSelector({ selectedBranch, className }: BranchSelectorProps) {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const currentBranch = (selectedBranch || 'all') as BranchValue;
  const currentLabel = getBranchLabel(currentBranch);

  const handleBranchChange = (value: BranchValue) => {
    if (value === currentBranch) {
      setOpen(false);
      return;
    }

    startTransition(async () => {
      await changeBranch(value);
      setOpen(false);
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant='ghost'
            size='lg'
            className={cn(
              'w-full justify-start gap-2 px-2 font-normal',
              isPending && 'opacity-50',
              className
            )}
            disabled={isPending}
          />
        }
      >
        <IconBuilding className='size-4 shrink-0' />
        <span className='truncate flex-1 text-left'>{currentLabel}</span>
        <IconChevronDown className='size-4 shrink-0 opacity-50' />
      </DialogTrigger>

      <DialogContent className='sm:max-w-[360px]' showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Select Branch</DialogTitle>
        </DialogHeader>

        <div className='flex flex-col gap-1 -mx-2'>
          {BRANCH_OPTIONS.map((option) => {
            const isSelected = option.value === currentBranch;

            return (
              <button
                key={option.value}
                onClick={() => handleBranchChange(option.value)}
                disabled={isPending}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors',
                  'hover:bg-accent focus:bg-accent focus:outline-none',
                  isSelected && 'bg-accent',
                  isPending && 'opacity-50 cursor-not-allowed'
                )}
              >
                <IconBuilding
                  className={cn(
                    'size-5 shrink-0',
                    isSelected ? 'text-primary' : 'text-muted-foreground'
                  )}
                />
                <div className='flex-1 min-w-0'>
                  <div className={cn('font-medium', isSelected && 'text-primary')}>
                    {option.label}
                  </div>
                  {option.labelTh && option.label !== option.labelTh && (
                    <div className='text-xs text-muted-foreground'>{option.labelTh}</div>
                  )}
                </div>
                {isSelected && <IconCheck className='size-5 shrink-0 text-primary' />}
              </button>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
