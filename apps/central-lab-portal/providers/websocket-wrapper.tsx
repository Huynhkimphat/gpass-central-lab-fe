import React from 'react';

import { PaymentNotificationListener } from '@/components/payment-notification-listener';
import ConfigWrapper from '@/providers/config-wrapper';
import { WebSocketProvider } from '@/providers/websocket-provider';

interface WebSocketWrapperProps {
  children: React.ReactNode;
  accessToken?: string;
}

export default function WebSocketWrapper({
  children,
  accessToken,
}: WebSocketWrapperProps) {
  return (
    <ConfigWrapper>
      <WebSocketProvider accessToken={accessToken}>
        <PaymentNotificationListener />
        {children}
      </WebSocketProvider>
    </ConfigWrapper>
  );
}
