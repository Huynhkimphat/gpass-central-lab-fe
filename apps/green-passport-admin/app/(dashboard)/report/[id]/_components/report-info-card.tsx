
'use client';

import { Calendar, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ReportData } from '../../_lib/type';

interface ReportInfoCardProps {
  report: ReportData;
}

export function ReportInfoCard({ report }: ReportInfoCardProps) {
  return (
    <Card className='shadow-sm border-border rounded-[20px]'>
      <CardHeader className='bg-muted/5 border-b py-4'>
        <CardTitle className='text-base font-semibold flex items-center gap-2'>
          <AlertTriangle className='w-4 h-4 text-primary' />
          Report Information
        </CardTitle>
      </CardHeader>
      <CardContent className='pt-6 space-y-4'>
        <div className='space-y-1'>
          <span className='text-[13px] font-medium text-muted-foreground'>Submitted By</span>
          <div className='flex items-center gap-3 p-3 rounded-xl border border-border bg-muted/5'>
            <Avatar className='size-8'>
              <AvatarImage src={report.submittedBy.avatarUrl} />
              <AvatarFallback>{report.submittedBy.fullName[0]}</AvatarFallback>
            </Avatar>
            <div className='text-sm font-medium'>{report.submittedBy.fullName}</div>
          </div>
        </div>

        <Separator />

        <div className='space-y-1'>
          <span className='text-[13px] font-medium text-muted-foreground'>Report Type</span>
          <div className='pt-1'>
            <Badge variant='outline'>{report.type}</Badge>
          </div>
        </div>

        <div className='space-y-1'>
          <span className='text-[13px] font-medium text-muted-foreground'>Reason</span>
          <div className='text-sm font-medium text-destructive flex items-center gap-2'>
            <AlertTriangle className='w-4 h-4' />
            {report.reason}
          </div>
        </div>

        <Separator />

        <div className='space-y-1'>
          <span className='text-[13px] font-medium text-muted-foreground flex items-center gap-2'>
            <Calendar className='w-3 h-3' /> Reported At
          </span>
          <p className='text-sm'>{new Date(report.time).toLocaleString()}</p>
        </div>

        <div className='space-y-1'>
          <span className='text-[13px] font-medium text-muted-foreground'>Report ID</span>
          <div className='font-mono text-xs bg-muted px-2 py-1 rounded w-fit'>
            {report.id}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
