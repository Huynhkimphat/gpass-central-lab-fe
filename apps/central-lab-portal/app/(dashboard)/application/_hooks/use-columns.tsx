'use client';

import { IconArrowRight, IconBell } from '@tabler/icons-react';
import { ColumnDef } from '@tanstack/react-table';
import { CheckCircle, Download, Eye, MoreVertical, XCircle } from 'lucide-react';

import { getServiceIcon } from '@/app/(form)/application/new/_components/steps/step1-service-selection/_components/ServiceSection';
import { DataTableColumnHeader } from '@/components/data-table/data-table-column-header';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import useFormatDate from '@/hooks/use-format-date';
import { useNavigation } from '@/hooks/use-navigation';
import { LabService } from '@/types/central-lab-form';

import { AssigneeSelector } from '../[id]/_components/left-panel/assignee';
import { getServiceConfig, getStatusConfig, getTypeConfig } from '../_lib/config';
import { ApplicationData, ApplicationStatus, ApplicationType } from '../_lib/type';

const DEFAULT_VALUE = '--';

// Random mock assignee index from 0 to 4 for demo
// TODO: Remove this after demo 29/01
const mockAssigneeIndex = () => Math.floor(Math.random() * 5);

export function useColumns() {
  'use memo';

  const { formatDate } = useFormatDate();
  const { navigate } = useNavigation();

  const handleViewClick = (application: ApplicationData) => {
    navigate(`/application/${application.id}`);
  };

  const columns = [
    {
      id: 'select',
      header: ({ table }) => (
        <div className='flex items-center justify-center'>
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={
              !table.getIsAllPageRowsSelected() && table.getIsSomePageRowsSelected()
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label='Select all'
          />
        </div>
      ),
      cell: ({ row }) => (
        <div
          className='flex items-center justify-center'
          onClick={(e) => e.stopPropagation()}
        >
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label='Select row'
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'number',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Application ID' />
      ),
      cell: ({ row }) => (
        <div className='font-medium text-sm text-primary cursor-pointer'>
          {row.getValue('number')}
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'type',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Type' />,
      cell: ({ row }) => {
        const type = row.getValue('type') as ApplicationType;
        const service =
          (row.original?.service as LabService) ?? LabService.EXPORT_TO_CHINA;
        const typeConfig = getTypeConfig(type);
        const serviceConfig = getServiceConfig(service);

        if (type === ApplicationType.LAB_TEST) {
          return (
            <div className='flex items-center gap-3'>
              <Avatar className='h-8 w-8 flex items-center justify-center bg-primary/5 border border-primary/20'>
                {getServiceIcon(service)}
              </Avatar>
              <div className='flex flex-col items-start gap-2'>
                <div className='font-medium'>{typeConfig.label}</div>
                <Badge variant={serviceConfig.variant} className='capitalize'>
                  {serviceConfig.label}
                </Badge>
              </div>
            </div>
          );
        }

        return (
          <span className='text-base text-foreground font-medium'>
            {typeConfig.label}
          </span>
        );
      },
      enableSorting: false,
    },

    {
      accessorKey: 'status',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Status' />,
      cell: ({ row }) => {
        const status = row.getValue('status') as ApplicationStatus;
        const config = getStatusConfig(status);

        return (
          <Badge variant={config.variant} className='capitalize'>
            {config.label}
          </Badge>
        );
      },
      enableSorting: true,
    },
    {
      accessorKey: 'labBranch',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Branch' />,
      cell: ({ row }) => <div>{row.getValue('labBranch') || DEFAULT_VALUE}</div>,
      enableSorting: false,
    },
    {
      accessorKey: 'result',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Result' />,
      cell: ({ row }) => <div>{row.getValue('result') || DEFAULT_VALUE}</div>,
      enableSorting: false,
    },
    {
      accessorKey: 'userCreated',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Created By' />
      ),
      cell: ({ row }) => {
        const user = row.getValue('userCreated') as ApplicationData['userCreated'];
        return <div>{user?.data?.firstName || DEFAULT_VALUE}</div>;
      },
      enableSorting: false,
    },
    {
      accessorKey: 'createdAt',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Created Date' />
      ),
      cell: ({ row }) => {
        const date = row.getValue('createdAt') as string;
        return <div>{formatDate(date)}</div>;
      },
      enableSorting: true,
    },
    {
      accessorKey: 'assignee',
      header: ({ column }) => <DataTableColumnHeader column={column} title='Assignee' />,
      cell: ({ row }) => (
        <div onClick={(e) => e.stopPropagation()}>
          {/* Mock initial assignee for demo */}
          <AssigneeSelector className='w-full' selectedUser={mockAssigneeIndex()} />
        </div>
      ),
      enableSorting: false,
    },
    {
      id: 'actions',
      header: () => <div className='text-center'>Actions</div>,
      cell: ({ row }) => {
        const status = row.original.status;

        if (status === ApplicationStatus.COMPLETED) {
          return (
            <div className='flex justify-center'>
              <Button
                variant='link'
                size='sm'
                onClick={(e) => {
                  e.stopPropagation();
                  // TODO: implement download document
                }}
              >
                <Download className='mr-2 h-4 w-4' />
                Download
              </Button>
            </div>
          );
        }

        if (status === ApplicationStatus.CANCELED) {
          return (
            <div className='flex justify-center' onClick={(e) => e.stopPropagation()}>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant='ghost' size='icon'>
                      <MoreVertical className='h-4 w-4' />
                      <span className='sr-only'>Open menu</span>
                    </Button>
                  }
                />
                <DropdownMenuContent align='end'>
                  <DropdownMenuItem onClick={() => handleViewClick(row.original)}>
                    <Eye className='mr-2 h-4 w-4' />
                    View
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <XCircle className='mr-2 h-4 w-4' />
                    Cancel
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <CheckCircle className='mr-2 h-4 w-4' />
                    Confirm
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <IconBell className='mr-2 h-4 w-4' />
                    Alert Customer
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        }

        // Default: waiting, processing, new, accepted → view button
        return (
          <div className='flex justify-center'>
            <Button
              variant='ghost'
              size='sm'
              onClick={(e) => {
                e.stopPropagation();
                handleViewClick(row.original);
              }}
            >
              <IconArrowRight />
              View
            </Button>
          </div>
        );
      },
      enableSorting: false,
      enableHiding: false,
    },
  ] as ColumnDef<ApplicationData>[];

  return { columns };
}
