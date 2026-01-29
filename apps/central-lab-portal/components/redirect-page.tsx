'use client';

import { Route } from 'next';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

import { Loader } from 'lucide-react';

interface RedirectPageProps {
  message?: string;
  redirectTo: Route;
  delay?: number;
}

export function RedirectPage({
  message = 'Redirecting...',
  redirectTo,
  delay = 500,
}: RedirectPageProps) {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace(redirectTo);
    }, delay);

    return () => clearTimeout(timer);
  }, [redirectTo, delay]);

  return (
    <div className='flex items-center justify-center min-h-screen bg-background'>
      <div className='flex flex-col items-center gap-3'>
        <Loader className='h-8 animate-spin text-muted-foreground' />
        <p className='text-muted-foreground text-lg font-medium'>{message}</p>
      </div>
    </div>
  );
}
