'use client';

import { IconBuilding, IconCheck, IconMail } from '@tabler/icons-react';

import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

import { InvoiceStatusConfig } from '../../../transactions/_lib/config';
import type { InvoiceData } from '../../../transactions/_lib/type';
import { InvoiceStatus } from '../../../transactions/_lib/type';
import { formatCurrency, formatTransactionDate } from '../../../transactions/_lib/utils';

interface InvoiceDetailSheetProps {
  invoice: InvoiceData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InvoiceDetailSheet({
  invoice,
  open,
  onOpenChange,
}: InvoiceDetailSheetProps) {
  const statusConfig = InvoiceStatusConfig[invoice.status];
  const isPaid = invoice.status === InvoiceStatus.PAID;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side='right' className='md:min-w-lg overflow-y-auto'>
        <SheetHeader className='pb-4'>
          <div className='flex items-center gap-2'>
            {isPaid && (
              <div className='h-8 w-8 rounded-full bg-green-100 flex items-center justify-center'>
                <IconCheck className='h-5 w-5 text-green-600' />
              </div>
            )}
            <div>
              <SheetTitle className='text-xl'>
                {statusConfig.label}
                {invoice.paidAt && (
                  <span className='text-muted-foreground font-normal ml-2'>
                    {formatTransactionDate(invoice.paidAt)}
                  </span>
                )}
              </SheetTitle>
              <SheetDescription>{invoice.invoiceNumber}</SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <div className='p-3 space-y-6'>
          {/* Summary Section */}
          <div className='bg-muted/50 rounded-lg p-4 space-y-3'>
            <h3 className='text-sm font-semibold text-muted-foreground uppercase tracking-wider'>
              Summary
            </h3>

            <div className='space-y-2'>
              <div className='flex items-start gap-3'>
                <IconMail className='h-4 w-4 text-muted-foreground mt-0.5' />
                <div>
                  <p className='text-xs text-muted-foreground'>To</p>
                  <p className='text-sm font-medium'>{invoice.toName}</p>
                  <p className='text-sm text-muted-foreground'>{invoice.toEmail}</p>
                </div>
              </div>

              <div className='flex items-start gap-3'>
                <IconBuilding className='h-4 w-4 text-muted-foreground mt-0.5' />
                <div>
                  <p className='text-xs text-muted-foreground'>From</p>
                  <p className='text-sm font-medium'>{invoice.from}</p>
                  {invoice.fromAddress && (
                    <p className='text-sm text-muted-foreground'>{invoice.fromAddress}</p>
                  )}
                </div>
              </div>

              <div className='flex justify-between items-center'>
                <span className='text-sm text-muted-foreground'>Invoice</span>
                <span className='text-sm font-mono'>{invoice.invoiceNumber}</span>
              </div>

              {invoice.memo && (
                <div className='pt-2 border-t'>
                  <p className='text-xs text-muted-foreground'>Memo</p>
                  <p className='text-sm'>{invoice.memo}</p>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Items Section */}
          <div className='space-y-3'>
            <h3 className='text-sm font-semibold text-muted-foreground uppercase tracking-wider'>
              Items
            </h3>

            <div className='border rounded-lg overflow-hidden'>
              {/* Table Header */}
              <div className='grid grid-cols-12 gap-2 px-3 py-2 bg-muted/50 text-xs font-medium text-muted-foreground'>
                <div className='col-span-2'>Date</div>
                <div className='col-span-5'>Name</div>
                <div className='col-span-2 text-right'>Qty</div>
                <div className='col-span-3 text-right'>Price</div>
              </div>

              {/* Table Body */}
              <div className='divide-y'>
                {invoice.items.map((item) => (
                  <div
                    key={item.id}
                    className='grid grid-cols-12 gap-2 px-3 py-2.5 text-sm items-center'
                  >
                    <div className='col-span-2 text-muted-foreground text-xs'>
                      {formatTransactionDate(item.date)}
                    </div>
                    <div className='col-span-5'>
                      <p className='font-medium truncate'>{item.name}</p>
                      {item.description && (
                        <p className='text-xs text-muted-foreground truncate'>
                          {item.description}
                        </p>
                      )}
                    </div>
                    <div className='col-span-2 text-right text-muted-foreground'>
                      {item.quantity}
                    </div>
                    <div className='col-span-3 text-right font-medium'>
                      {formatCurrency(item.price)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Separator />

          {/* Totals Section */}
          <div className='space-y-2'>
            <div className='flex justify-between items-center text-sm'>
              <span className='text-muted-foreground'>Subtotal</span>
              <span>{formatCurrency(invoice.subtotal)}</span>
            </div>

            {invoice.tax !== undefined && invoice.tax > 0 && (
              <div className='flex justify-between items-center text-sm'>
                <span className='text-muted-foreground'>
                  Tax {invoice.taxRate ? `(${(invoice.taxRate * 100).toFixed(0)}%)` : ''}
                </span>
                <span>{formatCurrency(invoice.tax)}</span>
              </div>
            )}

            <Separator />

            <div className='flex justify-between items-center text-base font-semibold'>
              <span>Total Due</span>
              <span>{formatCurrency(invoice.totalDue)}</span>
            </div>

            <div className='flex justify-between items-center text-sm'>
              <span className='text-muted-foreground'>Amount Paid</span>
              <span className='text-green-600'>{formatCurrency(invoice.amountPaid)}</span>
            </div>

            {invoice.amountRemaining > 0 && (
              <div className='flex justify-between items-center text-sm'>
                <span className='text-muted-foreground'>Amount Remaining</span>
                <span className='text-orange-600 font-medium'>
                  {formatCurrency(invoice.amountRemaining)}
                </span>
              </div>
            )}
          </div>

          {/* Status Badge */}
          <div className='flex justify-center pt-4'>
            <Badge variant={statusConfig.variant} className='text-sm px-4 py-1.5'>
              {isPaid ? 'Payment Complete' : statusConfig.label}
            </Badge>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
