
'use client';

import { ColumnDef } from '@tanstack/react-table';
import { ReportData, ReportStatus } from '../_lib/type';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, X } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { DataTableColumnHeader } from '@/components/data-table/data-table-column-header';
import Link from 'next/link';
import { Route } from 'next';

interface UseReportColumnsProps {
  onApprove: (report: ReportData) => void;
  onReject: (report: ReportData) => void;
  resolveTargetContent: (report: ReportData) => string;
}

export function useReportColumns({ onApprove, onReject, resolveTargetContent }: UseReportColumnsProps) {
  const columns: ColumnDef<ReportData>[] = [
    {
      accessorKey: 'time',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Time' />,
      cell: ({ row }) => {
        const date = new Date(row.original.time);
        return (
          <div className='flex flex-col'>
            <span className='font-medium'>
              {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <span className='text-xs text-muted-foreground'>
              {date.toLocaleDateString()}
            </span>
          </div>
        );
      },
    },
    {
      accessorKey: 'id',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Report ID' />,
      cell: ({ row }) => (
        <Link
          href={`/report/${row.original.id}` as Route}
          className='font-mono text-xs text-primary hover:underline'
          onClick={(e) => e.stopPropagation()}
        >
          {row.original.id}
        </Link>
      ),
    },
    {
      accessorKey: 'submittedBy',
      header: 'Submitted by',
      enableSorting: false,
      cell: ({ row }) => (
        <div className='flex items-center gap-2'>
          <Avatar className='h-6 w-6'>
            <AvatarImage src={row.original.submittedBy.avatarUrl} />
            <AvatarFallback>{row.original.submittedBy.fullName[0]}</AvatarFallback>
          </Avatar>
          <span className='text-sm'>{row.original.submittedBy.fullName}</span>
        </div>
      ),
    },
    {
      accessorKey: 'type',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Type' />,
      cell: ({ row }) => <Badge variant='outline'>{row.original.type}</Badge>,
    },
    {
      id: 'content',
      header: 'Content',
      enableSorting: false,
      cell: ({ row }) => {
        const content = resolveTargetContent(row.original);
        return (
          <div className='max-w-[200px] truncate font-medium text-xs text-muted-foreground' title={content}>
            {content}
          </div>
        );
      },
    },
    {
      accessorKey: 'reason',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Reason' />,
      cell: ({ row }) => <span>{row.original.reason}</span>,
    },
    {
      accessorKey: 'status',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Status' />,
      cell: ({ row }) => {
        const status = row.original.status;
        let variant: 'default' | 'secondary' | 'destructive' | 'outline' = 'secondary';
        if (status === ReportStatus.APPROVED) variant = 'default';
        if (status === ReportStatus.REJECTED) variant = 'destructive';

        return <Badge variant={variant}>{status}</Badge>;
      },
    },
    {
      id: 'actions',
      header: 'Action',
      enableSorting: false,
      cell: ({ row }) => {
        const report = row.original;
        if (report.status !== ReportStatus.PENDING) return null;

        return (
          <div className='flex items-center gap-1'>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      size='icon'
                      variant='ghost'
                      className='h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-100'
                      onClick={(e) => {
                        e.stopPropagation();
                        onApprove(report);
                      }}
                    >
                      <Check className='h-4 w-4' />
                    </Button>
                  }
                />
                <TooltipContent>Approve Report</TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button
                      size='icon'
                      variant='ghost'
                      className='h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10'
                      onClick={(e) => {
                        e.stopPropagation();
                        onReject(report);
                      }}
                    >
                      <X className='h-4 w-4' />
                    </Button>
                  }
                />
                <TooltipContent>Reject Report</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        );
      },
    },
  ];

  return { columns };
}
