'use client';

import Image from 'next/image';

import {
  ApplicationData,
  ApplicationStatus,
} from '@/app/(dashboard)/application/_lib/type';
import { Button } from '@/components/ui/button';

import { DetailList } from './detail-list';
import { PaymentApprovalActions } from './payment-approval-actions';
import { PaymentImageDialog } from './payment-image-dialog';

export function PaymentDetail({ application }: { application: ApplicationData }) {
  const invoice = application.invoice;
  const paymentProofUrl = invoice ? `${invoice.host}/${invoice.path}` : null;

  return (
    <div className='ml-11 p-4 bg-muted/30 rounded-lg border-l-2 border-primary'>
      <div className='flex flex-col sm:flex-row gap-4'>
        <div className='flex-1'>
          <h4 className='text-sm font-semibold mb-3'>Payment Information</h4>
          <DetailList
            items={[
              { label: 'Transaction ID', value: application.paymentId || 'N/A' },
              // Mocking some values as they might not be in the current ApplicationData interface
              { label: 'Payment Method', value: 'Bank Transfer' },
            ]}
          />
        </div>

        {paymentProofUrl && (
          <div className='shrink-0'>
            <p className='text-[10px] font-medium text-muted-foreground mb-1.5 uppercase tracking-wider'>
              Payment Proof
            </p>
            <PaymentImageDialog
              imageUrl={paymentProofUrl}
              trigger={
                <Button className='relative size-20 rounded-md overflow-hidden border bg-background hover:ring-2 hover:ring-primary transition-all group'>
                  <Image
                    src={paymentProofUrl}
                    alt='Payment Proof Thumbnail'
                    fill
                    className='object-cover'
                    sizes='80px'
                  />
                  <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity'>
                    <span className='text-[10px] text-white font-medium'>View</span>
                  </div>
                </Button>
              }
            />
          </div>
        )}
      </div>

      {application.status === ApplicationStatus.PAYMENT_SUBMITTED && (
        <PaymentApprovalActions applicationId={application.id} />
      )}
    </div>
  );
}
