'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import {
  ArrowLeft,
  ChevronDown,
  Home,
  LogIn,
  RefreshCw,
  ServerCrash,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface DefaultCatchBoundaryProps {
  error: Error & { digest?: string };
  reset?: () => void;
}

function getUserFriendlyMessage(error: Error): string {
  const message = error.message || '';

  if (message.includes('503')) {
    return 'The service is temporarily unavailable. Please try again in a moment.';
  }
  if (message.includes('404')) {
    return "The page you're looking for could not be found.";
  }
  if (message.includes('500')) {
    return 'Something unexpected happened on our end.';
  }
  if (message.includes('Network') || message.includes('fetch')) {
    return 'Unable to connect to the server. Please check your connection.';
  }

  return 'We encountered an unexpected issue. Please try again.';
}

export default function Error({ error, reset }: DefaultCatchBoundaryProps) {
  const router = useRouter();
  const [showDetails, setShowDetails] = useState(false);

  console.error(error);

  const handleRetry = () => {
    if (reset) {
      reset();
    } else {
      router.refresh();
    }
  };

  return (
    <div className='flex min-w-0 flex-1 flex-col items-center justify-center p-6 text-center'>
      {/* Icon */}
      <div className='mb-4 flex size-16 items-center justify-center rounded-full bg-destructive/10'>
        <ServerCrash className='size-8 text-destructive' />
      </div>

      {/* Title */}
      <h2 className='mb-2 text-xl font-semibold'>Oops! Something went wrong</h2>

      {/* User-friendly message */}
      <p className='mb-4 max-w-md text-muted-foreground'>
        {getUserFriendlyMessage(error)}
      </p>

      {/* Collapsible technical details */}
      <button
        type='button'
        onClick={() => setShowDetails(!showDetails)}
        className='mb-2 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground'
      >
        View details
        <ChevronDown
          className={cn('size-4 transition-transform', showDetails && 'rotate-180')}
        />
      </button>

      {showDetails && (
        <div className='mb-4 max-w-md rounded-md bg-muted p-3 text-left text-xs'>
          <p className='break-all font-mono text-muted-foreground'>
            {error.message || 'Unknown error'}
          </p>
          {error.digest && (
            <p className='mt-2 text-muted-foreground'>Error ID: {error.digest}</p>
          )}
        </div>
      )}

      {/* Action buttons */}
      <div className='mt-4 flex flex-wrap items-center justify-center gap-3'>
        <Button size='lg' className='min-w-32' onClick={handleRetry}>
          <RefreshCw className='size-5' />
          Try Again
        </Button>
        <Button
          size='lg'
          className='min-w-32'
          variant='outline'
          render={<Link href='/' />}
        >
          <Home className='size-5' />
          Go Home
        </Button>
        <Button
          size='lg'
          className='min-w-32'
          variant='ghost'
          onClick={() => window.history.back()}
        >
          <ArrowLeft className='size-5' />
          Go Back
        </Button>
        <Button
          size='lg'
          className='min-w-32'
          variant='ghost'
          render={<Link href='/auth/login' />}
        >
          <LogIn className='size-5' />
          Back to Login
        </Button>
      </div>
    </div>
  );
}
