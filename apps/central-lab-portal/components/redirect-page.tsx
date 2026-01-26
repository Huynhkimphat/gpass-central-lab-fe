import { Loader, Loader2 } from 'lucide-react';

interface RedirectPageProps {
  message?: string;
}

export function RedirectPage({ message = 'Redirecting...' }: RedirectPageProps) {
  return (
    <div className='flex items-center justify-center min-h-screen bg-background'>
      <div className='flex flex-col items-center gap-3'>
        <Loader className='h-8 animate-spin text-muted-foreground' />
        <p className='text-muted-foreground text-lg font-medium'>{message}</p>
      </div>
    </div>
  );
}
