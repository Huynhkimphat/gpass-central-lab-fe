'use client';

import { type ReactNode, createContext, useContext, useState } from 'react';

import { useIsMobile } from '@/components/ui/use-mobile';

import { DownloadAppDialog } from './download-app-dialog';
import { MobileOpenAppDialog } from './mobile-open-app-dialog';

interface DownloadAppDialogContextType {
  openDialog: () => void;
}

const DownloadAppDialogContext = createContext<DownloadAppDialogContextType | null>(null);

export function useDownloadAppDialog() {
  const context = useContext(DownloadAppDialogContext);
  if (!context) {
    throw new Error('useDownloadAppDialog must be used within DownloadAppDialogProvider');
  }
  return context;
}

interface DownloadAppDialogProviderProps {
  children: ReactNode;
}

export function DownloadAppDialogProvider({ children }: DownloadAppDialogProviderProps) {
  const [isDownloadDialogOpen, setIsDownloadDialogOpen] = useState(false);

  const isMobile = useIsMobile();

  const openDialog = () => {
    setIsDownloadDialogOpen(true);
  };

  return (
    <DownloadAppDialogContext.Provider value={{ openDialog }}>
      {isMobile && <MobileOpenAppDialog />}
      <DownloadAppDialog
        open={isDownloadDialogOpen}
        onOpenChange={setIsDownloadDialogOpen}
      />
      {children}
    </DownloadAppDialogContext.Provider>
  );
}
