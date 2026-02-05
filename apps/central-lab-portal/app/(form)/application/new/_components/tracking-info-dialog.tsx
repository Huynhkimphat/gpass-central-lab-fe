'use client';

import Image from 'next/image';
import * as React from 'react';

import { ChevronLeft, Copy } from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface TrackingInfoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trackingId: string;
}

export const TrackingInfoDialog = ({
  open,
  onOpenChange,
  trackingId,
}: TrackingInfoDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          'p-0 border-none rounded-3xl bg-background shadow-xl',
          'max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-2xl'
        )}
      >
        {/* Header */}
        <div className='relative flex items-center justify-center p-4 border-b border-border'>
          <DialogTitle className='text-lg font-bold text-foreground'>
            Labeling Instructions
          </DialogTitle>
        </div>

        <div className='p-4 sm:p-6 pt-2 flex flex-col items-center text-center space-y-6 sm:space-y-8'>
          {/* Illustration Container */}
          <div className='relative w-full aspect-4/3 rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center'>
            <Image
              src='/central-lab/central-lab-shipping-mobile.png'
              alt='Labeling instruction illustration'
              fill
              className='object-cover'
              priority
            />
          </div>

          {/* Text Content */}
          <div className='space-y-2 sm:space-y-3'>
            <h2 className='text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight'>
              Label Your Sample
            </h2>
            <p className='text-sm sm:text-base text-muted-foreground leading-relaxed px-2 sm:px-4'>
              Please write the Application ID clearly on your sample package before
              shipping to <span className='font-bold text-foreground'>Central Lab</span>.
            </p>
          </div>

          {/* Application ID Box */}
          <div
            className='w-full p-4 sm:p-6 bg-primary/10 rounded-xl flex flex-col items-center justify-center space-y-1 sm:space-y-2 cursor-pointer transition-colors hover:bg-gray-100'
            role='button'
            tabIndex={0}
          >
            <span className='text-xs font-semibold text-muted-foreground uppercase tracking-widest'>
              APPLICATION ID
            </span>
            <div className='flex items-center justify-center gap-2 w-full'>
              <span className='text-2xl sm:text-4xl font-bold text-primary tracking-tight break-all'>
                {trackingId || 'BK69/02187'}
              </span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
