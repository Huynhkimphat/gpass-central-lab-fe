
'use client';

import { useMemo, useState } from 'react';
import { SortingState } from '@tanstack/react-table';
import { DataTable } from '@/components/data-table/data-table';
import { useReportColumns } from '../../../report/_hooks/use-report-columns';
import { useReportStore } from '../../../report/_lib/store';
import { ReportData, ReportStatus } from '../../../report/_lib/type';
import { toast } from 'sonner';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface PostReportsTableProps {
  postId: string;
}

export function PostReportsTable({ postId }: PostReportsTableProps) {
  const { reports, approveReport, rejectReport, getTargetContent, isLoading } = useReportStore();
  const [sorting, setSorting] = useState<SortingState>([{ id: 'time', desc: true }]);

  // Filter reports for this post
  const postReports = useMemo(() => {
    return reports.filter((r: ReportData) => r.postId === postId);
  }, [reports, postId]);

  const resolveContent = (r: ReportData) => getTargetContent(r)?.content || '';

  const handleApprove = (report: ReportData) => {
    if (confirm('Are you sure you want to approve this report? This will hide the content.')) {
      approveReport(report.id);
      toast.success('Report approved and content hidden.');
    }
  };

  const handleReject = (report: ReportData) => {
    if (confirm('Are you sure you want to reject this report?')) {
      rejectReport(report.id);
      toast.success('Report rejected.');
    }
  };

  const { columns } = useReportColumns({
    onApprove: handleApprove,
    onReject: handleReject,
    resolveTargetContent: resolveContent
  });

  // Sorting logic
  const sortedData = useMemo(() => {
    let result = [...postReports];
    if (sorting.length > 0) {
      const sort = sorting[0];
      const field = sort.id as keyof ReportData;

      result.sort((a, b) => {
        let aVal: any = a[field];
        let bVal: any = b[field];

        if (field === 'time') {
          aVal = new Date(a.time).getTime();
          bVal = new Date(b.time).getTime();
        }

        if (aVal === undefined || bVal === undefined) return 0;

        let comparison = 0;
        if (typeof aVal === 'string' && typeof bVal === 'string') {
          comparison = aVal.localeCompare(bVal);
        } else if (typeof aVal === 'number' && typeof bVal === 'number') {
          comparison = aVal - bVal;
        }

        return sort.desc ? -comparison : comparison;
      });
    }
    return result;
  }, [postReports, sorting]);

  if (isLoading) {
    return <div className='h-32 flex items-center justify-center'>Loading reports...</div>;
  }

  if (postReports.length === 0) {
    return (
      <div className='py-10 text-center border rounded-xl border-dashed'>
        <p className='text-muted-foreground'>No reports found for this post.</p>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-lg flex items-center justify-between'>
          Reports
          <Badge variant='secondary'>{postReports.length}</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='space-y-4'>
          <DataTable
            columns={columns}
            data={sortedData}
            onSortingChange={setSorting}
          />
        </div>
      </CardContent>
    </Card>
  );
}
