'use client';

import { useState } from 'react';

import {
  IconCheck,
  IconChevronDown,
  IconFileSpark,
  IconPackages,
  IconProgress,
  IconTimelineEventText,
  IconTir,
  IconWallet,
} from '@tabler/icons-react';

import {
  ApplicationData,
  ApplicationStatus,
} from '@/app/(dashboard)/application/_lib/type';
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

import { Completed } from './timeline-details/completed';
import { PaymentDetail } from './timeline-details/payment-detail';
import { SampleDelivery } from './timeline-details/sample-delivery';
import { SampleReceived } from './timeline-details/sample-received';

// TODO: Replace with actual data when API is ready
const data = [
  {
    status: ApplicationStatus.WAITING,
    title: 'Waiting for payment',
    date: '2025-03-01',
    time: '10:15 AM',
    icon: IconWallet,
    hasDetails: true,
    detailType: 'payment' as const,
  },
  {
    status: ApplicationStatus.NEW,
    title: 'New',
    date: '2025-03-01',
    time: '02:14 PM',
    icon: IconFileSpark,
  },
  {
    status: ApplicationStatus.PROCESSING,
    title: 'Processing',
    date: '2025-04-01',
    time: '09:58 AM',
    icon: IconProgress,
  },
  {
    status: ApplicationStatus.PROCESSING,
    title: 'Waiting for sample',
    date: '2025-04-01',
    time: '09:58 AM',
    icon: IconTir,
    hasDetails: true,
    detailType: 'delivery' as const,
  },
  {
    status: ApplicationStatus.PROCESSING,
    title: 'Sample received',
    date: '2025-10-01',
    time: '04:43 PM',
    icon: IconPackages,
    hasDetails: true,
    detailType: 'sample' as const,
  },
  {
    status: ApplicationStatus.COMPLETED,
    title: 'Completed',
    date: '2025-10-15',
    time: '05:12 PM',
    icon: IconCheck,
    hasDetails: true,
    detailType: 'completed' as const,
  },
];

const STATUS_TO_COMPLETED_STEP_INDEX: Record<ApplicationStatus, number> = {
  [ApplicationStatus.WAITING]: 0,
  [ApplicationStatus.WAITING_FOR_PAYMENT]: 0,
  [ApplicationStatus.PAYMENT_REJECTED]: 0,
  [ApplicationStatus.WAITING_FOR_SAMPLE]: 1,
  [ApplicationStatus.NEW]: 1,
  [ApplicationStatus.PROCESSING]: 4,
  [ApplicationStatus.COMPLETED]: 5,
  [ApplicationStatus.CANCELED]: -1,
  [ApplicationStatus.ACCEPTED]: 5,
  [ApplicationStatus.REJECTED]: 5,
  [ApplicationStatus.SAMPLE_RECEIVED]: 4,
};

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
  application,
}: {
  date: string;
  time: string;
  title: string;
  icon: any;
  completed: boolean;
  hasDetails?: boolean;
  detailType?: 'payment' | 'delivery' | 'sample' | 'completed';
  isLast: boolean;
  hasNextCompleted: boolean;
  application: ApplicationData;
}) {
  const [open, setOpen] = useState(false);

  const renderDetailContent = () => {
    if (!detailType) return null;

    switch (detailType) {
      case 'payment':
        return <PaymentDetail application={application} />;
      case 'delivery':
        return <SampleDelivery />;
      case 'sample':
        return <SampleReceived />;
      case 'completed':
        return <Completed />;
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
        <div className='flex flex-1 flex-col pt-1'>
          <div className='flex items-start justify-between'>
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

          {hasDetails && completed && (
            <Collapsible open={open} onOpenChange={setOpen}>
              <CollapsibleTrigger
                className='mt-2 flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors group'
                aria-label={open ? 'Hide details' : 'Show details'}
              >
                <span className='font-medium underline-offset-4 group-hover:underline'>
                  {open ? 'Hide details' : 'Click here to view details'}
                </span>
                <IconChevronDown
                  className={cn(
                    'size-4 transition-transform duration-300',
                    open && 'rotate-180'
                  )}
                />
              </CollapsibleTrigger>
            </Collapsible>
          )}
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
  const currentStepIndex = STATUS_TO_COMPLETED_STEP_INDEX[application.status] ?? -1;
  return (
    <Card size='sm'>
      <CardHeader>
        <CardTitle className='text-lg inline-flex gap-1 items-center'>
          <IconTimelineEventText className='size-5 text-muted-foreground' />
          <div className='flex flex-1 items-center'>
            <h3>Application Timeline</h3>
            <span className='ml-auto text-sm font-medium text-muted-foreground'>
              {application?.number}
            </span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='relative'>
          {data.map((item, index) => {
            const isPaymentStep = index === 0;
            const isWaitingForPayment =
              application.status === ApplicationStatus.WAITING_FOR_PAYMENT ||
              application.status === ApplicationStatus.PAYMENT_REJECTED;

            const completed = index <= currentStepIndex || (isPaymentStep && isWaitingForPayment);
            const hasDetails =
              index < currentStepIndex ||
              currentStepIndex === data.length - 1 ||
              (isPaymentStep && isWaitingForPayment);

            return (
              <TimelineNode
                key={index}
                {...item}
                isLast={index === data.length - 1}
                hasNextCompleted={index + 1 <= currentStepIndex}
                completed={completed}
                hasDetails={item.hasDetails && hasDetails}
                application={application}
              />
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
