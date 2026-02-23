'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Shield } from 'lucide-react';
import { ReportData, ReportStatus } from '../../_lib/type';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';

interface ReportInfoSidebarProps {
  report: ReportData;
}

export function ReportInfoSidebar({ report }: ReportInfoSidebarProps) {
  const getStatusBadgeVariant = (status: ReportStatus) => {
    switch (status) {
      case ReportStatus.PENDING:
        return 'secondary';
      case ReportStatus.APPROVED:
        return 'default';
      case ReportStatus.REJECTED:
        return 'destructive';
      default:
        return 'outline';
    }
  };

  return (
    <Card className='shadow-sm border-border rounded-[20px] overflow-hidden'>
      <CardHeader className='bg-muted/5 border-b'>
        <CardTitle className='text-base font-semibold flex items-center gap-2'>
          <Shield className='w-4 h-4 text-primary' />
          Report Details
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-6'>
        {/* Report ID */}
        <div className='flex items-center justify-between'>
          <span className='text-[13px] font-medium text-muted-foreground'>Report ID</span>
          <span className='text-sm font-semibold'>{report.id}</span>
        </div>

        {/* Submitted By */}
        <div className='space-y-2'>
          <span className='text-[13px] font-medium text-muted-foreground'>Submitted by</span>
          <div className='flex items-center justify-between'>
            <Link
              href={ROUTES.ACCOUNT.DETAIL(report.submittedBy.id) as any}
              className='flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline'
            >
              {report.submittedBy.fullName}
              <ExternalLink className='w-3 h-3' />
            </Link>
          </div>
        </div>

        {/* Status */}
        <div className='flex items-center justify-between'>
          <span className='text-[13px] font-medium text-muted-foreground'>Status</span>
          <Badge
            variant={getStatusBadgeVariant(report.status)}
            className='rounded-full px-4 py-0.5 text-[11px] font-bold uppercase tracking-wider'
            style={{
              backgroundColor: report.status === ReportStatus.PENDING ? '#FEF3C7' : undefined,
              color: report.status === ReportStatus.PENDING ? '#F59E0B' : undefined,
              borderColor: report.status === ReportStatus.PENDING ? '#FCD34D' : undefined,
            }}
          >
            {report.status}
          </Badge>
        </div>

        {/* Reason */}
        <div className='space-y-2'>
          <span className='text-[13px] font-medium text-muted-foreground'>Reason</span>
          <p className='text-sm font-semibold'>{report.reason}</p>
        </div>

        {/* Time */}
        <div className='space-y-2'>
          <span className='text-[13px] font-medium text-muted-foreground'>Submitted At</span>
          <p className='text-sm font-medium'>
            {new Date(report.time).toLocaleString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
