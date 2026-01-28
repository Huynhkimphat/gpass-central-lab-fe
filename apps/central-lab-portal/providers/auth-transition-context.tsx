'use client';

import { createContext, useContext, useRef, useTransition } from 'react';

import { RedirectPage } from '@/components/redirect-page';

export interface AuthTransitionContextType {
  isPending: boolean;
  startAuthTransition: (callback: () => Promise<void>, actionName: string) => void;
}

const AuthTransitionContext = createContext<AuthTransitionContextType | undefined>(
  undefined
);

export const AuthTransitionProvider = ({ children }: { children: React.ReactNode }) => {
  const [isPending, startTransition] = useTransition();
  const currentActionName = useRef('');

  const startAuthTransition = async (
    callback: () => Promise<void>,
    actionName: string
  ) => {
    currentActionName.current = actionName;
    startTransition(async () => {
      await callback();
    });
  };

  return (
    <AuthTransitionContext.Provider value={{ isPending, startAuthTransition }}>
      {isPending && (
        <RedirectPage
          message={
            currentActionName.current
              ? `${currentActionName.current}...`
              : 'Redirecting...'
          }
        />
      )}
      <div hidden={isPending}>{children}</div>
    </AuthTransitionContext.Provider>
  );
};

export function useAuthTransition() {
  const context = useContext(AuthTransitionContext);
  if (context === undefined) {
    throw new Error('useAuthTransition must be used within an AuthTransitionProvider');
  }
  return context;
}
