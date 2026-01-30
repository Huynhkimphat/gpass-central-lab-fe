'use client';

import { useState } from 'react';

import {
  IconCalendar,
  IconCreditCard,
  IconFileInvoice,
  IconHash,
  IconReceipt,
} from '@tabler/icons-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { InvoiceStatusConfig, PaymentMethodConfig } from '../../../transactions/_lib/config';
import type { InvoiceData } from '../../../transactions/_lib/type';
import { formatCurrency, formatTransactionDate } from '../../../transactions/_lib/utils';
import { InvoiceDetailSheet } from './invoice-detail-sheet';
import { InvoicePdfDownload } from './invoice-pdf-download';

interface InvoiceInfoCardProps {
  invoice: InvoiceData;
}

export function InvoiceInfoCard({ invoice }: InvoiceInfoCardProps) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const statusConfig = InvoiceStatusConfig[invoice.status];
  const paymentMethodConfig = invoice.paymentMethod
    ? PaymentMethodConfig[invoice.paymentMethod]
    : null;

  const infoItems = [
    {
      icon: IconHash,
      label: 'Invoice Number',
      value: invoice.invoiceNumber,
    },
    {
      icon: IconCalendar,
      label: 'Payment Date',
      value: invoice.paymentDate ? formatTransactionDate(invoice.paymentDate) : 'Not paid',
    },
    {
      icon: IconCreditCard,
      label: 'Payment Method',
      value: paymentMethodConfig?.label || 'N/A',
    },
    {
      icon: IconReceipt,
      label: 'Order Reference',
      value: invoice.orderRef || 'N/A',
    },
  ];

  return (
    <>
      <Card className='w-full max-w-2xl'>
        <CardHeader className='pb-4'>
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center'>
                <IconFileInvoice className='h-6 w-6 text-primary' />
              </div>
              <div>
                <CardTitle className='text-xl'>Invoice</CardTitle>
                <p className='text-sm text-muted-foreground'>{invoice.invoiceNumber}</p>
              </div>
            </div>
            <Badge variant={statusConfig.variant} className='text-sm px-3 py-1'>
              {statusConfig.label}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className='space-y-6'>
          {/* Amount */}
          <div className='bg-muted/50 rounded-lg p-4'>
            <p className='text-sm text-muted-foreground mb-1'>Total Amount</p>
            <p className='text-3xl font-bold'>{formatCurrency(invoice.amount)}</p>
            {invoice.amountRemaining > 0 && (
              <p className='text-sm text-orange-600 mt-1'>
                {formatCurrency(invoice.amountRemaining)} remaining
              </p>
            )}
          </div>

          {/* Info Grid */}
          <div className='grid grid-cols-2 gap-4'>
            {infoItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className='flex items-start gap-3'>
                  <div className='h-8 w-8 rounded-md bg-muted flex items-center justify-center shrink-0'>
                    <Icon className='h-4 w-4 text-muted-foreground' />
                  </div>
                  <div>
                    <p className='text-xs text-muted-foreground'>{item.label}</p>
                    <p className='text-sm font-medium'>{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className='flex gap-3 pt-2'>
            <Button variant='outline' className='flex-1' onClick={() => setIsSheetOpen(true)}>
              View Details
            </Button>
            <InvoicePdfDownload invoice={invoice} />
          </div>
        </CardContent>
      </Card>

      <InvoiceDetailSheet invoice={invoice} open={isSheetOpen} onOpenChange={setIsSheetOpen} />
    </>
  );
}
