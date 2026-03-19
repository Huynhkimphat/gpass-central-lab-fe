'use client';

import { useRouter } from 'next/navigation';

import { toast } from 'sonner';

import { useWebSocketEvent } from '@/providers/websocket-provider';

export function PaymentNotificationListener() {
  const router = useRouter();

  useWebSocketEvent('new_payment', (data: any) => {
    const applicationId = data.applicationId;
    if (!applicationId) return;

    toast.info('A new payment is waiting for approval', {
      description: `Application #${applicationId}`,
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
