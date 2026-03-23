'use client';

import React, { createContext, useContext, useEffect, useMemo } from 'react';

import { useConfig } from '@/providers/config-context';

import { useWebSocket } from '@/hooks/use-websocket';

interface WebSocketContextType {
  isConnected: boolean;
  subscribe: (action: string, callback: (data: any) => void) => () => void;
  sendMessage: (data: any) => boolean;
}

const WebSocketContext = createContext<WebSocketContextType | null>(null);

export function WebSocketProvider({
  children,
  accessToken,
}: {
  children: React.ReactNode;
  accessToken?: string;
}) {
  const config = useConfig();
  
  // Append token if available
  const wsUrl = useMemo(() => {
    if (!config.wsUrl) return null;
    if (!accessToken) return config.wsUrl;
    
    const url = new URL(config.wsUrl);
    url.searchParams.append('token', accessToken);
    return url.toString();
  }, [config.wsUrl, accessToken]);

  const { isConnected, subscribe, sendMessage } = useWebSocket(wsUrl);

  const value = useMemo(
    () => ({
      isConnected,
      subscribe,
      sendMessage,
    }),
    [isConnected, subscribe, sendMessage]
  );

  return <WebSocketContext.Provider value={value}>{children}</WebSocketContext.Provider>;
}

export function useWebSocketContext() {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocketContext must be used within WebSocketProvider');
  }
  return context;
}

/**
 * Hook to subscribe to a specific WebSocket event type
 */
export function useWebSocketEvent(action: string, callback: (data: any) => void) {
  const { subscribe } = useWebSocketContext();

  useEffect(() => {
    return subscribe(action, callback);
  }, [action, callback, subscribe]);
}
