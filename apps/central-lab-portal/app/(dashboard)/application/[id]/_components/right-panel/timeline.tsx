import {
  IconCheck,
  IconFileSpark,
  IconPackages,
  IconProgress,
  IconTir,
  IconWallet,
} from '@tabler/icons-react';

import { ApplicationData } from '@/app/(dashboard)/application/_lib/type';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

// TODO: Replace with actual data when API is ready
const data = [
  {
    title: 'Waiting for payment',
    date: '2025-03-01',
    time: '10:15 AM',
    icon: IconWallet,
    completed: true,
  },
  {
    title: 'New',
    date: '2025-03-01',
    time: '02:14 PM',
    icon: IconFileSpark,
    completed: true,
  },
  {
    title: 'Processing',
    date: '2025-04-01',
    time: '09:58 AM',
    icon: IconProgress,
    completed: true,
  },
  {
    title: 'Waiting for sample',
    date: '2025-04-01',
    time: '09:58 AM',
    icon: IconTir,
    completed: true,
  },
  {
    title: 'Sample received',
    date: '2025-10-01',
    time: '04:43 PM',
    icon: IconPackages,
    completed: false,
  },
  {
    title: 'Completed',
    date: '2025-15-01',
    time: '05:12 PM',
    icon: IconCheck,
    completed: false,
  },
];

export function ApplicationTimeline({ application }: { application: ApplicationData }) {
  return (
    <Card size='sm' className='mt-4'>
      <CardHeader className='pb-3'>
        <CardTitle>Application Timeline</CardTitle>
        <CardDescription className='text-sm font-medium text-foreground'>
          # {application?.number}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className='relative'>
          {data.map(({ date, time, title, icon: Icon, completed }, index) => (
            <div key={index} className='relative flex items-start gap-3 pb-6 last:pb-0'>
              {/* Timeline line */}
              {index < data.length - 1 && (
                <div
                  className={cn(
                    'absolute left-3.75 top-8 bottom-0 w-0.5 border-l-2 border-dashed',
                    data[index + 1].completed
                      ? 'border-primary'
                      : 'border-muted-foreground/30'
                  )}
                />
              )}

              {/* Icon */}
              <div
                className={cn(
                  'relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full',
                  completed
                    ? 'bg-primary/10 text-primary ring-2 ring-primary/50'
                    : 'bg-muted text-muted-foreground'
                )}
              >
                <Icon className='size-4' />
              </div>

              {/* Content */}
              <div className='flex flex-1 items-start justify-between pt-1'>
                <div className='space-y-0.5'>
                  <p className='text-sm text-muted-foreground'>{date}</p>
                  <p
                    className={cn(
                      'text-sm font-semibold',
                      completed ? 'text-foreground' : 'text-muted-foreground'
                    )}
                  >
                    {title}
                  </p>
                </div>
                <span className='text-sm text-muted-foreground'>{time}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
