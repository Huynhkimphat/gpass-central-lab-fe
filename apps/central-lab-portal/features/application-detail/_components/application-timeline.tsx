import {
  IconCalendar,
  IconCheck,
  IconFileSpark,
  IconPackages,
  IconProgress,
  IconTir,
  IconWallet,
} from '@tabler/icons-react';

import { cn } from '@/lib/utils';

// TODO: Replace with actual data when API is ready
const data = [
  {
    title: 'Waiting for payment',
    date: '2025-03-01 at 10:15 AM',
    icon: IconWallet,
    completed: true,
  },
  {
    title: 'New',
    date: '2025-03-01 at 02:14 PM',
    icon: IconFileSpark,
    completed: true,
  },
  {
    title: 'Processing',
    date: '2025-04-01 at 09:58 AM',
    icon: IconProgress,
    completed: true,
  },
  {
    title: 'Waiting for sample',
    date: '2025-04-01 at 09:58 AM',
    icon: IconTir,
    completed: true,
    isSub: true,
  },

  {
    title: 'Sample received',
    date: '2025-10-01 at 04:43 PM',
    icon: IconPackages,
    completed: false,
    isSub: true,
  },
  {
    title: 'Completed',
    date: '2025-15-01 at 05:12 PM',
    icon: IconCheck,
    completed: false,
  },
];

export function ApplicationTimeline() {
  return (
    <div className='max-w-(--breakpoint-sm) mx-auto py-2 px-6'>
      <div className='relative ml-4'>
        {data.map(({ date, title, icon: Icon, completed, isSub }, index) => (
          <div
            key={index}
            className={cn('relative pl-10 pb-8 last:pb-0', isSub && 'pb-8 ml-px')}
          >
            {/* Timeline line segment */}
            {index < data.length - 1 && (
              <div
                className={cn(
                  'absolute left-0 bottom-0 border-l-2 border-dashed',
                  isSub ? 'top-6' : 'top-12',
                  data[index + 1].completed ? 'border-primary' : 'border-muted'
                )}
              />
            )}

            {/* Timeline Icon */}
            <div
              className={cn(
                'absolute left-px -translate-x-1/2 flex items-center justify-center rounded-full ring-8 ring-background',
                isSub ? 'size-8' : 'size-12',
                completed
                  ? 'bg-primary/10 border-2 border-primary/80 text-primary hover:bg-primary/20'
                  : 'bg-accent text-muted-foreground'
              )}
            >
              <Icon className={cn(isSub ? 'size-4' : 'size-6')} />
            </div>

            {/* Content */}
            <div className={cn('pt-2 sm:pt-1 space-y-3', isSub && 'pt-0.5 space-y-1')}>
              <p
                className={cn(
                  'font-semibold tracking-[-0.01em]',
                  isSub ? 'text-base' : 'text-xl'
                )}
              >
                {title}
              </p>
              <div className='flex items-center gap-2 mt-2 text-base text-muted-foreground'>
                <IconCalendar className='h-4 w-4' />
                <span>{date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
