'use client';

import Image from 'next/image';
import * as React from 'react';

import {
  ClockIcon,
  CreditCard,
  Loader2,
  QrCode,
  ShieldCheck,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldContent, FieldLabel } from '@/components/ui/field';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPaymentSuccess: () => void;
  onPayLater?: () => void;
  payerName?: string;
  totalAmount?: number;
  serviceFee?: number;
  isSubmitting?: boolean;
}

const supportedBanks = [
  {
    id: 'scb',
    name: 'SCB Easy',
    logo: '/central-lab/bank-logos/scb.png',
  },
  {
    id: 'kbank',
    name: 'KBank',
    logo: '/central-lab/bank-logos/kbank.png',
  },
  {
    id: 'krungthai-next',
    name: 'Krungthai NEXT',
    logo: '/central-lab/bank-logos/krungthai-next.png',
  },
  {
    id: 'bangkok-bank',
    name: 'Bangkok Bank',
    logo: '/central-lab/bank-logos/bangkok-bank.png',
  },
];

export const PaymentDialog = ({
  open,
  onOpenChange,
  onPaymentSuccess,
  totalAmount = 26.0,
  serviceFee = 1.0,
  isSubmitting = false,
}: PaymentDialogProps) => {
  const [selectedBank, setSelectedBank] = React.useState<string>('');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='p-0 border-none rounded-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-4xl '>
        <div className='bg-background'>
          {/* Header */}
          <div className='flex items-start justify-between p-4 sm:p-6 pb-2'>
            <DialogHeader className='gap-1'>
              <DialogTitle className='text-xl sm:text-2xl font-bold text-foreground'>
                Make Your Payment
              </DialogTitle>
              <DialogDescription className='text-xs sm:text-base text-muted-foreground'>
                Please scan the QR code to complete your transaction
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className='grid grid-cols-1 gap-6 sm:gap-8 p-4 sm:p-6 md:grid-cols-3'>
            {/* Left: QR Code Section */}
            <div className='flex flex-col items-center justify-center space-y-4 col-span-1 md:col-span-2'>
              <Tabs defaultValue='promptpay' className='w-full'>
                <TabsList className='grid w-full grid-cols-2 h-14 py-1 px-2 mb-6'>
                  <TabsTrigger
                    value='promptpay'
                    className='text-base font-semibold py-2 h-10'
                  >
                    <QrCode className='mr-2 h-5 w-5' />
                    E-wallet Payment
                  </TabsTrigger>
                  <TabsTrigger value='card' className='text-base font-semibold py-2 h-10'>
                    <CreditCard className='mr-2 h-5 w-5' />
                    Bank Account Payment
                  </TabsTrigger>
                </TabsList>
                <TabsContent value='promptpay' className='mt-0'>
                  <Card className='border-2 border-primary/10 shadow-sm overflow-hidden pt-0'>
                    <CardHeader className='bg-primary/5 pb-2 pt-2'>
                      <CardTitle className='text-lg flex items-center gap-2'>
                        <Image
                          src='/central-lab/qr-app.png'
                          alt='PromptPay'
                          width={24}
                          height={24}
                          className='rounded'
                        />
                        E-wallet Payment
                      </CardTitle>
                      <CardDescription>
                        Scan this QR code with any mobile banking app to pay securely.
                        (PromptPay, TrueMoney, etc.)
                      </CardDescription>
                    </CardHeader>
                    <CardContent className='flex flex-col items-center py-2'>
                      <div className='relative p-2 bg-background border-2 border-border rounded-2xl shadow-xl mb-6'>
                        <div className='relative w-56 h-56 sm:w-64 sm:h-64 overflow-hidden rounded-xl shadow-lg'>
                          <Image
                            src='/central-lab/qr-app.png'
                            alt='Payment QR Code'
                            fill
                            className='object-contain'
                          />
                        </div>
                      </div>
                      <div className='text-center space-y-2'>
                        <div className='inline-flex items-center gap-2 px-4 py-2 bg-primary/5 text-primary rounded-full font-bold text-sm'>
                          <span className='flex h-2 w-2 rounded-full bg-primary animate-pulse' />
                          WAITING FOR SCAN
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className='bg-background flex flex-col gap-3 py-4'>
                      <div className='flex items-center gap-2 text-xs text-muted-foreground'>
                        <ShieldCheck className='h-4 w-4 text-primary' />
                        Your transaction is encrypted and secure.
                      </div>
                    </CardFooter>
                  </Card>
                </TabsContent>

                <TabsContent value='card' className='mt-0'>
                  <Card className='border-2 border-primary/10 shadow-sm overflow-hidden pt-0'>
                    <CardHeader className='bg-primary/5 pb-2 pt-2'>
                      <CardTitle className='text-lg'>Bank Account Payment</CardTitle>
                      <CardDescription>
                        Select a supported bank below to pay securely.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className='p-4'>
                      <RadioGroup
                        value={selectedBank}
                        onValueChange={setSelectedBank}
                        className='w-full'
                      >
                        <div className='grid grid-cols-2 gap-4'>
                          {supportedBanks.map((bank) => (
                            <FieldLabel htmlFor={bank.id} className='w-full'>
                              <Field orientation='horizontal' className='w-full'>
                                <FieldContent
                                  className={cn(
                                    'w-full',
                                    selectedBank === bank.id
                                      ? 'border-primary/50 bg-primary/5'
                                      : 'border-border'
                                  )}
                                >
                                  <div
                                    className={cn(
                                      'w-full border-none h-20 flex items-center justify-center p-3 rounded-lg border-2 transition-all cursor-pointer'
                                    )}
                                  >
                                    <Image
                                      src={bank.logo}
                                      alt={bank.name}
                                      width={100}
                                      height={50}
                                      className='object-contain'
                                    />
                                  </div>
                                </FieldContent>
                                <RadioGroupItem value={bank.id} id={bank.id} />
                              </Field>
                            </FieldLabel>
                          ))}
                        </div>
                      </RadioGroup>
                    </CardContent>
                    <CardFooter className='border-t border-border flex justify-end pt-4'>
                      <Button
                        disabled={!selectedBank || isSubmitting}
                        className='h-10 px-6 font-semibold rounded-lg'
                        onClick={() => {
                          onPaymentSuccess();
                        }}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className='mr-2 size-4 animate-spin' />
                            Processing...
                          </>
                        ) : (
                          'Proceed'
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Right: Payment Info Section */}
            <div className='flex flex-col space-y-4 sm:space-y-6 col-span-1 md:col-span-1'>
              <div className='space-y-3 sm:space-y-4'>
                <h3 className='text-base font-bold tracking-widest text-foreground uppercase'>
                  PAYMENT INFORMATION
                </h3>
                <div className='space-y-2 sm:space-y-3'>
                  <div className='flex justify-between text-base'>
                    <span className='text-muted-foreground'>Item</span>
                    <span className='font-semibold text-foreground'>
                      Lab test service
                    </span>
                  </div>
                  <div className='flex justify-between text-base'>
                    <span className='text-muted-foreground'>Service Fee</span>
                    <span className='font-semibold text-foreground'>฿ 25.00</span>
                  </div>
                  <div className='flex justify-between text-base'>
                    <span className='text-muted-foreground'>Discount</span>
                    <span className='font-semibold text-destructive'>- ฿2.00</span>
                  </div>
                  <div className='flex justify-between text-base'>
                    <span className='text-muted-foreground'>Tax</span>
                    <span className='font-semibold text-foreground'>฿ 1.00</span>
                  </div>
                </div>
              </div>

              <div className='pt-4 border-t border-border'>
                <div className='flex items-center justify-between'>
                  <span className='text-base sm:text-lg font-bold text-foreground'>
                    Total Amount
                  </span>
                  <span className='text-xl sm:text-2xl font-bold text-primary'>
                    ฿ 24.00
                  </span>
                </div>
              </div>
              <Button
                onClick={onPaymentSuccess}
                variant='outline'
                disabled={isSubmitting}
                className='w-full h-12 text-base sm:text-lg font-semibold rounded-xl'
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className='mr-2 size-6 animate-spin' />
                    Processing...
                  </>
                ) : (
                  <>
                    <ClockIcon className='mr-2 size-6' />
                    I&apos;ll pay later
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
