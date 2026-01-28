'use client';

import Image from 'next/image';
import * as React from 'react';

import { IconX } from '@tabler/icons-react';
import { Check, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPaymentSuccess: () => void;
  onPayLater?: () => void;
  payerName?: string;
  totalAmount?: number;
  serviceFee?: number;
}

export const PaymentDialog = ({
  open,
  onOpenChange,
  onPaymentSuccess,
  totalAmount = 26.0,
  serviceFee = 1.0,
}: PaymentDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='p-0 border-none rounded-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-2xl '>
        <div className='bg-white'>
          {/* Header */}
          <div className='flex items-start justify-between p-4 sm:p-6 pb-2'>
            <DialogHeader className='gap-1'>
              <DialogTitle className='text-xl sm:text-2xl font-bold text-gray-800'>
                Make Your Payment
              </DialogTitle>
              <DialogDescription className='text-xs sm:text-base text-gray-500'>
                Please scan the QR code to complete your transaction
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className='grid grid-cols-1 gap-6 sm:gap-8 p-4 sm:p-6 md:grid-cols-2'>
            {/* Left: QR Code Section */}
            <div className='flex flex-col items-center justify-center space-y-4'>
              <div className='relative p-4 bg-white border border-gray-100 rounded-2xl shadow-2xl'>
                <div className='relative w-40 h-40 sm:w-48 sm:h-48 overflow-hidden rounded-xl'>
                  {/* Placeholder for QR Code */}
                  <div className='flex items-center justify-center w-full h-full bg-gray-50'>
                    <Image
                      src='/central-lab/qr-app.png'
                      alt='Payment QR Code'
                      width={200}
                      height={200}
                      className='object-contain'
                    />
                  </div>
                </div>
              </div>
              <div className='text-center'>
                <p className='text-sm font-bold tracking-wider text-primary uppercase'>
                  SCAN WITH BANKING APP
                </p>
                <p className='mt-1 text-xs italic text-gray-400'>
                  Scan will expire in 14:59
                </p>
              </div>
            </div>

            {/* Right: Payment Info Section */}
            <div className='flex flex-col space-y-4 sm:space-y-6'>
              <div className='space-y-3 sm:space-y-4'>
                <h3 className='text-base font-bold tracking-widest text-gray-800 uppercase'>
                  PAYMENT INFORMATION
                </h3>
                <div className='space-y-2 sm:space-y-3'>
                  <div className='flex justify-between text-base'>
                    <span className='text-gray-500'>Item</span>
                    <span className='font-semibold text-gray-800'>Lab test service</span>
                  </div>
                  <div className='flex justify-between text-base'>
                    <span className='text-gray-500'>Service Fee</span>
                    <span className='font-semibold text-gray-800'>฿ 25.00</span>
                  </div>
                  <div className='flex justify-between text-base'>
                    <span className='text-gray-500'>Discount</span>
                    <span className='font-semibold text-red-500'>- ฿2.00</span>
                  </div>
                  <div className='flex justify-between text-base'>
                    <span className='text-gray-500'>Tax</span>
                    <span className='font-semibold text-gray-800'>฿ 1.00</span>
                  </div>
                </div>
              </div>

              <div className='pt-4 border-t border-gray-200'>
                <div className='flex items-center justify-between'>
                  <span className='text-base sm:text-lg font-bold text-gray-800'>
                    Total Amount
                  </span>
                  <span className='text-xl sm:text-2xl font-bold text-primary'>
                    ฿ 24.00
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className='p-4 sm:p-6 pt-2 bg-gray-50/50'>
            <div className='flex flex-col items-center gap-4'>
              <Button
                onClick={onPaymentSuccess}
                className='w-full h-12 sm:h-14 text-base sm:text-lg font-semibold bg-primary hover:bg-primary/80 text-white rounded-xl shadow-[0_4px_14px_rgba(6,78,59,0.3)] transition-all active:scale-[0.98]'
              >
                <Check className='mr-2' size={20} />
                Payment Successful
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
