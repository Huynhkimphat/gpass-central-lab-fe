'use client';

import { useState } from 'react';

import {
  IconCheck,
  IconChevronDown,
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
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

import { PaymentDetail } from './timeline-details/payment-detail';
import { SampleDelivery } from './timeline-details/sample-delivery';
import { SampleReceived } from './timeline-details/sample-received';

// TODO: Replace with actual data when API is ready
const data = [
  {
    title: 'Waiting for payment',
    date: '2025-03-01',
    time: '10:15 AM',
    icon: IconWallet,
    completed: true,
    hasDetails: true,
    detailType: 'payment' as const,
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
    hasDetails: true,
    detailType: 'delivery' as const,
  },
  {
    title: 'Sample received',
    date: '2025-10-01',
    time: '04:43 PM',
    icon: IconPackages,
    completed: true,
    hasDetails: true,
    detailType: 'sample' as const,
  },
  {
    title: 'Completed',
    date: '2025-15-01',
    time: '05:12 PM',
    icon: IconCheck,
    completed: false,
  },
];

function TimelineNode({
  date,
  time,
  title,
  icon: Icon,
  completed,
  hasDetails,
  detailType,
  isLast,
  hasNextCompleted,
}: {
  date: string;
  time: string;
  title: string;
  icon: any;
  completed: boolean;
  hasDetails?: boolean;
  detailType?: 'payment' | 'delivery' | 'sample';
  isLast: boolean;
  hasNextCompleted: boolean;
}) {
  const [open, setOpen] = useState(false);

  const renderDetailContent = () => {
    if (!detailType) return null;

    switch (detailType) {
      case 'payment':
        return <PaymentDetail />;
      case 'delivery':
        return <SampleDelivery />;
      case 'sample':
        return <SampleReceived />;
      default:
        return null;
    }
  };

  return (
    <div className='relative pb-4 last:pb-0'>
      <div className='relative flex items-start gap-3'>
        {/* Timeline line */}
        {!isLast && (
          <div
            className={cn(
              'absolute left-3.75 top-8 bottom-0 w-0.5 border-l-2 border-dashed',
              hasNextCompleted ? 'border-primary' : 'border-muted-foreground/30'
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
          <div className='flex items-center gap-2'>
            {hasDetails && completed && (
              <Collapsible open={open} onOpenChange={setOpen}>
                <CollapsibleTrigger
                  className='flex items-center justify-center p-1 hover:bg-muted rounded transition-colors'
                  aria-label={open ? 'Hide details' : 'Show details'}
                >
                  <span className='text-sm text-muted-foreground mr-2 italic'>
                    {`Click here to ${open ? 'hide' : 'view'} details`}
                  </span>
                  <IconChevronDown
                    className={cn(
                      'size-4 text-muted-foreground transition-transform duration-300',
                      open && 'rotate-180'
                    )}
                  />
                </CollapsibleTrigger>
              </Collapsible>
            )}
            <span className='text-sm text-muted-foreground'>{time}</span>
          </div>
        </div>
      </div>

      {/* Collapsible Content */}
      {hasDetails && completed && (
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleContent className='overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down'>
            <div className='pt-3'>{renderDetailContent()}</div>
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
}

export function ApplicationTimeline({ application }: { application: ApplicationData }) {
  return (
    <Card size='sm'>
      <CardHeader>
        <CardTitle className='text-xl'>Application Timeline</CardTitle>
        <CardDescription className='text-lg font-medium text-foreground'>
          # {application?.number}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className='relative'>
          {data.map((item, index) => (
            <TimelineNode
              key={index}
              {...item}
              isLast={index === data.length - 1}
              hasNextCompleted={
                index < data.length - 1 ? data[index + 1].completed : false
              }
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
