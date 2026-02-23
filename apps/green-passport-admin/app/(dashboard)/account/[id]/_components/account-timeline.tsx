'use client';

import { format } from 'date-fns';
import { Calendar, Clock } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

interface AccountTimelineProps {
  createdAt: string;
  updatedAt: string;
}

export function AccountTimeline({ createdAt, updatedAt }: AccountTimelineProps) {
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'PPP p');
    } catch (e) {
      return dateString;
    }
  };

  return (
    <Card className='shadow-sm border-border rounded-[20px] overflow-hidden'>
      <CardHeader className='bg-muted/5 border-b py-4'>
        <CardTitle className='text-base font-semibold flex items-center gap-2'>
          <Clock className='w-4 h-4 text-primary' />
          Account Timeline
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-6 pt-6'>
        <div className='space-y-1'>
          <p className='text-[13px] font-medium text-muted-foreground flex items-center gap-2'>
            <Calendar className='w-4 h-4' /> Created At
          </p>
          <p className='text-sm'>{formatDate(createdAt)}</p>
        </div>

        <Separator />

        <div className='space-y-1'>
          <p className='text-[13px] font-medium text-muted-foreground flex items-center gap-2'>
            <Clock className='w-4 h-4' /> Last Updated
          </p>
          <p className='text-sm'>{formatDate(updatedAt)}</p>
        </div>
      </CardContent>
    </Card>
  );
}
