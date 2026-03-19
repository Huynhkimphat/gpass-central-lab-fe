'use client';

import Image from 'next/image';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

interface PaymentImageDialogProps {
  imageUrl: string;
  trigger: React.ReactNode;
}

export function PaymentImageDialog({ imageUrl, trigger }: PaymentImageDialogProps) {
  return (
    <Dialog>
      <DialogTrigger render={trigger} />
      <DialogContent className='max-w-3xl p-0 overflow-hidden border-none bg-transparent shadow-none'>
        <DialogHeader className='sr-only'>
          <DialogTitle>Payment Proof</DialogTitle>
        </DialogHeader>
        <div className='relative w-full aspect-[3/4] sm:aspect-auto sm:h-[80vh] flex items-center justify-center bg-black/50 rounded-lg overflow-hidden'>
          <Image
            src={imageUrl}
            alt='Payment Proof'
            fill
            className='object-contain'
            sizes='(max-width: 768px) 100vw, 80vw'
            priority
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
