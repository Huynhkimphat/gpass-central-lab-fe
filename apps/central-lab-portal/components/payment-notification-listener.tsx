'use client';

import { useRouter } from 'next/navigation';

import { toast } from 'sonner';

import { updateApplicationStatus } from '@/app/(dashboard)/application/[id]/_lib/actions';
import { ApplicationStatus } from '@/app/(dashboard)/application/_lib/type';
import { useWebSocketEvent } from '@/providers/websocket-provider';
import { useQueryClient } from '@tanstack/react-query';

interface NewInvoiceData {
  event: string;
  timestamp_ms: number;
  version: string;
  data: {
    application_id: string;
    number: string;
    type: string;
  };
}

export function PaymentNotificationListener() {
  const router = useRouter();
const queryClient = useQueryClient();
  useWebSocketEvent('application.new_invoice', (data: NewInvoiceData) => {
    const applicationId = data?.data?.application_id;
    const number = data?.data?.number;
    if (!applicationId) return;

    queryClient.invalidateQueries({ queryKey: ['notifications', 'list'] });
    queryClient.invalidateQueries({ queryKey: ['notifications', 'unread-count'] });

    // Automatically update status to payment_submitted when notification is received
    updateApplicationStatus(applicationId, ApplicationStatus.PAYMENT_SUBMITTED).catch(
      (err) => {
        console.error('Failed to update application status to payment_submitted:', err);
      }
    );

    toast.info('A new payment is waiting for approval', {
      description: `Application #${number || applicationId}`,
      action: {
        label: 'View',
        onClick: () => {
          router.push(`/application/${applicationId}`);
        },
      },
      duration: 10000, // Show for 10 seconds
    });
  });

  return null;
}
