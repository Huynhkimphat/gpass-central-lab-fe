
'use client';

import { useState, useMemo } from 'react';
import { SortingState } from '@tanstack/react-table';
import { DataTable } from '@/components/data-table/data-table';
import { useNavigation } from '@/hooks/use-navigation';
import { useReportColumns } from '../_hooks/use-report-columns';
import { ReportData, ReportStatus } from '../_lib/type';
import { useReportStore } from '../_lib/store';
import { useReportFilter } from '../_hooks/use-report-filter';
import { isWithinInterval, startOfDay, endOfDay } from 'date-fns';
import { toast } from 'sonner';

export function ReportTable() {
  const { reports, approveReport, rejectReport, getTargetContent, isLoading } = useReportStore();
  const { filters } = useReportFilter();
  const { navigate } = useNavigation();

  const [sorting, setSorting] = useState<SortingState>([{ id: 'time', desc: true }]);

  // Helper to get raw content for filtering/display
  const resolveContent = (r: ReportData) => getTargetContent(r)?.content || '';

  // Apply filters and sorting
  const filteredAndSortedData = useMemo(() => {
    let result = [...reports];

    // Search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(r => {
        const content = resolveContent(r);
        return (
          r.submittedBy.fullName.toLowerCase().includes(searchLower) ||
          content.toLowerCase().includes(searchLower) ||
          (typeof r.reason === 'string' && r.reason.toLowerCase().includes(searchLower))
        );
      });
    }
    // ... (rest of filtering logic)
    // Filter by Type
    if (filters.type && filters.type.length > 0) {
      result = result.filter(r => filters.type?.includes(r.type));
    }

    // Filter by Reason
    if (filters.reason && filters.reason.length > 0) {
      result = result.filter(r => filters.reason?.includes(r.reason));
    }

    // Filter by Status
    if (filters.status && filters.status !== 'all') {
      result = result.filter(r => r.status === filters.status);
    }

    // Filter by Date
    if (filters.start || filters.end) {
      const start = filters.start ? startOfDay(new Date(filters.start)) : null;
      const end = filters.end ? endOfDay(new Date(filters.end)) : null;

      result = result.filter(r => {
        const date = new Date(r.time);
        if (start && end) {
          return isWithinInterval(date, { start, end });
        }
        if (start) return date >= start;
        if (end) return date <= end;
        return true;
      });
    }

    // Sorting
    if (sorting.length > 0) {
      const sort = sorting[0];
      const field = sort.id as keyof ReportData;

      result.sort((a, b) => {
        let aVal: any = a[field];
        let bVal: any = b[field];

        // Handle special fields
        if (field === 'time') { // Mapped from 'time' accessor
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
  }, [reports, filters, sorting, getTargetContent]);

  const page = filters.page ? parseInt(filters.page, 10) : 1;
  const limit = filters.limit ? parseInt(filters.limit, 10) : 10;
  const totalPages = Math.ceil(filteredAndSortedData.length / limit);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * limit;
    return filteredAndSortedData.slice(start, start + limit);
  }, [filteredAndSortedData, page, limit]);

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

  const handleRowClick = (row: ReportData) => {
    navigate(`/report/${row.id}`);
  };

  const { columns } = useReportColumns({
    onApprove: handleApprove,
    onReject: handleReject,
    resolveTargetContent: resolveContent
  });

  const handlePaginationChange = (newPageIndex: number, newPageSize: number) => {
    const params = new URLSearchParams(window.location.search);
    params.set('page', String(newPageIndex + 1));
    params.set('limit', String(newPageSize));
    navigate(`?${params.toString()}`, { scroll: false });
  };

  if (isLoading) {
    return (
      <div className='space-y-4 flex-1'>
        <div className='h-10 w-full bg-muted animate-pulse rounded-xl' />
        <div className='space-y-2'>
          {[...Array(5)].map((_, i) => (
            <div key={i} className='h-12 w-full bg-muted rounded-xl animate-pulse' />
          ))}
        </div>
      </div>
    );
  }

  return (
    <DataTable
      columns={columns}
      data={paginatedData}
      serverSide
      onRowClick={handleRowClick}
      pagination={{
        pageIndex: page - 1,
        pageSize: limit,
        pageCount: totalPages,
      }}
      onPaginationChange={handlePaginationChange}
      onSortingChange={setSorting}
    />
  );
}
