'use client';

import { ColumnDef } from '@tanstack/react-table';

import { ChevronDown } from 'lucide-react';

import { DataTableColumnHeader } from '@/components/data-table/data-table-column-header';
import { Badge } from '@/components/ui/badge';
import useFormatDate from '@/hooks/use-format-date';
import { useNavigation } from '@/hooks/use-navigation';

import {
  CentralLabRecord,
  CentralLabService,
  CentralLabServiceLabel,
} from '../_lib/type';
import { SERVICE_COLORS } from '../_components/report-filters';

export function useColumns() {
  'use memo';

  const { formatDate } = useFormatDate();
  const { navigate } = useNavigation();

  const columns = [
    {
      accessorKey: 'applicationId',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Application ID' />
      ),
      cell: ({ row }) => (
        <div 
          className='font-medium text-sm text-primary cursor-pointer hover:underline'
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/application/${row.original.id}`, {}, true);
          }}
        >
          {row.getValue('applicationId')}
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'service',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Service' />,
      cell: ({ row }) => {
        const service = row.getValue('service') as CentralLabService;
        return (
          <Badge variant='outline' className={`capitalize font-medium ${SERVICE_COLORS[service] || ''}`}>
            {CentralLabServiceLabel[service] || service}
          </Badge>
        );
      },
      enableSorting: false,
    },

    {
      accessorKey: 'farmerName',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Farmer Name' />,
      cell: ({ row }) => <div>{row.getValue('farmerName')}</div>,
      enableSorting: false,
    },
    {
      accessorKey: 'branch',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Branch' />,
      cell: ({ row }) => <div>{row.getValue('branch')}</div>,
      enableSorting: false,
    },
    {
      accessorKey: 'createdDate',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Date Added' />
      ),
      cell: ({ row }) => <div className='whitespace-nowrap'>{formatDate(row.getValue('createdDate') as string)}</div>,
      enableSorting: true,
    },
    {
      accessorKey: 'approvedBy',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Approver' />
      ),
      cell: ({ row }) => (
        <div className='font-medium text-muted-foreground'>
          {row.getValue('approvedBy') || '--'}
        </div>
      ),
      enableSorting: false,
    },
    {
      accessorKey: 'approvedDate',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Approve Day' />
      ),
      cell: ({ row }) => (
        <div className='whitespace-nowrap'>
          {row.getValue('approvedDate') 
            ? formatDate(row.getValue('approvedDate') as string) 
            : '--'}
        </div>
      ),
      enableSorting: false,
    },
    {
      id: 'expand',
      header: () => null,
      cell: ({ row }) => (
        <div className='flex justify-end'>
          <ChevronDown
            className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
              row.getIsExpanded() ? 'rotate-180' : ''
            }`}
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ] as ColumnDef<CentralLabRecord>[];

  return { columns };
}
