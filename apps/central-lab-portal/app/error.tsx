'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Check,
  ChevronRight,
  Copy,
  Home,
  LifeBuoy,
  RefreshCw,
} from 'lucide-react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [showTechnical, setShowTechnical] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // We'd log this to Sentry or a custom Lab Log here
    console.error('PORTAL_SYSTEM_ERROR:', error);
  }, [error]);

  const copyErrorId = () => {
    if (error.digest) {
      navigator.clipboard.writeText(error.digest);
      setCopied(true);
      toast.success('Error ID copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className='flex min-h-screen items-center justify-center p-4'>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card className='w-full max-w-xl shadow-xl overflow-hidden'>
          <CardHeader className='bg-destructive/5 border-b border-destructive/10 pb-6 text-center'>
            <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-background shadow-sm ring-1 ring-destructive/20'>
              <AlertTriangle className='h-8 w-8 text-destructive animate-pulse' />
            </div>
            <h1 className='text-2xl font-bold tracking-tight'>Diagnostic Interruption</h1>
            <p className='text-sm mt-1 uppercase tracking-widest font-semibold'>
              System Error {error.digest ? `#${error.digest.slice(0, 8)}` : '500'}
            </p>
          </CardHeader>

          <CardContent className='pt-8 pb-4'>
            <p className='text-center mb-8 leading-relaxed px-4'>
              The system encountered an unexpected condition while processing your lab
              data. No sample data has been lost, but your current session was
              interrupted.
            </p>

            {/* Quick Diagnostic ID */}
            {error.digest && (
              <div
                onClick={copyErrorId}
                className='group relative flex items-center justify-between rounded-xl borderp-3 cursor-pointer transition-colors'
              >
                <div className='flex flex-col'>
                  <span className='text-[10px] font-bolduppercase'>
                    Support Reference ID
                  </span>
                  <code className='text-sm font-mono'>{error.digest}</code>
                </div>
                {copied ? (
                  <Check className='h-4 w-4 text-green-500' />
                ) : (
                  <Copy className='h-4 w-4 group-hover:text-blue-500' />
                )}
              </div>
            )}

            {/* Toggle-able Technical Details */}
            <div className='mt-4'>
              <button
                onClick={() => setShowTechnical(!showTechnical)}
                className='flex items-center text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors'
              >
                <ChevronRight
                  className={`mr-1 h-3 w-3 transition-transform ${showTechnical ? 'rotate-90' : ''}`}
                />
                {showTechnical ? 'Hide' : 'Show'} technical diagnostic logs
              </button>

              <AnimatePresence>
                {showTechnical && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className='overflow-hidden'
                  >
                    <pre className='mt-2 max-h-40 overflow-auto rounded bg-slate-900 p-4 text-xs font-mono text-blue-300'>
                      {error.stack || error.message || 'No stack trace available.'}
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </CardContent>

          <Separator />

          <CardFooter className='p-6 flex flex-col gap-3'>
            <div className='grid grid-cols-2 gap-4 w-full'>
              <Button onClick={reset} size={'lg'}>
                <RefreshCw className='size-5' />
                Retry Process
              </Button>
              <Button variant='outline' size={'lg'}>
                <Link href='/' className='items-center gap-2 flex'>
                  <Home className='size-5' />
                  Dashboard
                </Link>
              </Button>
            </div>

            <Button variant='ghost' className='hover:text-blue-600'>
              <Link href='/help' className='items-center flex'>
                <LifeBuoy className='mr-2 size-5' />
                Report this to CLT IT Support
              </Link>
            </Button>
            <Button variant={'ghost'}>
              <Link href='/auth/login' className='items-center gap-2 flex'>
                <Home className='size-5' />
                Back to Login
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
