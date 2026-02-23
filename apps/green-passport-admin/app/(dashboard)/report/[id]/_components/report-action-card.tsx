
'use client';

import { Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ReportData, ReportStatus } from '../../_lib/type';

interface ReportActionCardProps {
  report: ReportData;
  onApprove: () => void;
  onReject: () => void;
}

export function ReportActionCard({ report, onApprove, onReject }: ReportActionCardProps) {
  return (
    <Card className='shadow-sm border-border rounded-[20px]'>
      <CardHeader className='bg-muted/5 border-b py-4'>
        <CardTitle className='text-base font-semibold flex items-center gap-2'>
          <Check className='w-4 h-4 text-primary' />
          Status & Action
        </CardTitle>
      </CardHeader>
      <CardContent className='pt-6'>
        {report.status === ReportStatus.PENDING ? (
          <div className='space-y-4'>
            <div className='flex items-center justify-between'>
              <span className='text-sm font-medium'>Current Status</span>
              <Badge variant='secondary' className='text-base px-3 py-1'>
                Pending
              </Badge>
            </div>
            <Separator />
            <div className='space-y-3'>
              <Button
                variant='outline'
                className='w-full rounded-xl text-green-600 hover:text-green-700 hover:bg-green-50 border-green-200'
                onClick={onApprove}
              >
                <Check className='mr-2 w-4 h-4' />
                Approve Report
              </Button>
              <Button
                variant='outline'
                className='w-full rounded-xl text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20'
                onClick={onReject}
              >
                <X className='mr-2 w-4 h-4' />
                Reject Report
              </Button>
            </div>
            <p className='text-xs text-muted-foreground text-center pt-2'>
              Approve: Hide content & Mark as Approved.<br />
              Reject: Dismiss report.
            </p>
          </div>
        ) : (
          <div className='space-y-4'>
            <div className='flex items-center justify-between'>
              <span className='text-sm font-medium'>Status</span>
              <Badge
                variant={report.status === ReportStatus.APPROVED ? 'default' : 'destructive'}
                className='text-base px-3 py-1'
              >
                {report.status}
              </Badge>
            </div>

            {report.actionTaken && (
              <>
                <Separator />
                <div className='bg-muted/50 rounded-xl p-4 text-sm space-y-3 border'>
                  <div className='space-y-1'>
                    <span className='text-[13px] font-medium text-muted-foreground'>Action Taken</span>
                    <p className='font-medium'>{report.actionTaken.action}</p>
                  </div>
                  <div className='space-y-1'>
                    <span className='text-[13px] font-medium text-muted-foreground'>By</span>
                    <p className='font-medium'>{report.actionTaken.by}</p>
                  </div>
                  <div className='space-y-1'>
                    <span className='text-[13px] font-medium text-muted-foreground'>On</span>
                    <p>{new Date(report.actionTaken.on).toLocaleString()}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
