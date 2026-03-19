import type { Route } from 'next';
import Link from 'next/link';

import { IconArrowLeft } from '@tabler/icons-react';

import { Button } from '@/components/ui/button';

import { getInvoiceDetail } from '../../transactions/_lib/queries';
import type { InvoiceDetailPageProps } from '../../transactions/_lib/type';
import { InvoiceInfoCard } from './_components/invoice-info-card';

export const metadata = {
  title: 'Invoice Detail | Central Lab Portal',
  description: 'View invoice details and download PDF',
};

export default async function InvoiceDetailPage({ params }: InvoiceDetailPageProps) {
  const { id } = await params;
  const invoice = await getInvoiceDetail(id);

  if (!invoice || !invoice.id) {
    return (
      <div className='flex flex-col items-center justify-center h-full gap-4'>
        <h1 className='text-2xl font-bold'>Invoice Not Found</h1>
        <p className='text-muted-foreground'>
          The invoice you are looking for does not exist or has been deleted.
        </p>
        <Button
          nativeButton={false}
          render={<Link href={'/billing/transactions' as Route} />}
        >
          <IconArrowLeft className='mr-2 h-4 w-4' />
          Back to Transactions
        </Button>
      </div>
    );
  }

  return (
    <div className='flex flex-col h-full gap-6'>
      {/* Header */}
      <div className='flex items-center gap-4'>
        <Button
          nativeButton={false}
          variant='ghost'
          size='icon'
          render={<Link href={'/billing/transactions' as Route} />}
        >
          <IconArrowLeft className='h-5 w-5' />
          <span className='sr-only'>Back to transactions</span>
        </Button>
        <div>
          <h1 className='text-2xl font-bold tracking-tight'>Invoice Details</h1>
          <p className='text-sm text-muted-foreground'>
            View and download invoice information
          </p>
        </div>
      </div>

      {/* Content */}
      <div className='flex-1 flex items-start justify-center pt-8'>
        <InvoiceInfoCard invoice={invoice} />
      </div>
    </div>
  );
}
