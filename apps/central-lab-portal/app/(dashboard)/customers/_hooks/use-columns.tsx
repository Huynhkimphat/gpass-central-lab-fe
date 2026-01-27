'use client';

import { useRouter } from 'next/navigation';

import { IconMapPin, IconPhone } from '@tabler/icons-react';
import type { ColumnDef } from '@tanstack/react-table';
import { MailIcon, MoreVertical } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

import type { CustomerData } from '../_lib/type';
import {
  formatDate,
  formatPhoneNumber,
  getApplicationSummary,
  getCustomerInitials,
  getCustomerStatusLabel,
  getCustomerStatusVariant,
  getCustomerTypeLabel,
  getCustomerTypeVariant,
  getProvinceLabel,
} from '../_lib/utils';

export function useColumns() {
  const router = useRouter();

  const columns: ColumnDef<CustomerData>[] = [
    {
      id: 'index',
      header: '#',
      cell: ({ row }) => {
        return <div className='font-medium'>{row.index + 1}</div>;
      },
    },
    {
      accessorKey: 'customerId',
      header: 'Customer ID',
      cell: ({ row }) => {
        return (
          <div className='font-mono text-sm font-medium text-primary'>
            {row.original.customerId}
          </div>
        );
      },
    },
    {
      accessorKey: 'name',
      header: 'Customer',
      cell: ({ row }) => {
        const customer = row.original;
        return (
          <div className='flex items-center gap-3'>
            <Avatar className='h-8 w-8'>
              <AvatarImage src={customer.avatar} alt={customer.name} />
              <AvatarFallback className='text-xs'>
                {getCustomerInitials(customer)}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className='font-medium'>{customer.name}</div>
              {customer.type && (
                <Badge variant={getCustomerTypeVariant(customer.type)} className='mt-1'>
                  {getCustomerTypeLabel(customer.type)}
                </Badge>
              )}
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: 'contact',
      header: 'Contact',
      cell: ({ row }) => {
        const customer = row.original;
        return (
          <div className='space-y-1'>
            {customer.phoneNumber && (
              <div className='flex items-center gap-2'>
                <IconPhone className='h-3 w-3 text-muted-foreground' />
                <span className='text-sm'>{formatPhoneNumber(customer.phoneNumber)}</span>
              </div>
            )}
            {customer.email && (
              <div className='flex items-center gap-2'>
                <MailIcon className='h-3 w-3 text-muted-foreground' />
                <span className='text-sm'>{customer.email}</span>
              </div>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: 'province',
      header: 'Location',
      cell: ({ row }) => {
        const customer = row.original;
        return (
          <div className='space-y-1'>
            {customer.province && (
              <div className='flex items-center gap-2'>
                <IconMapPin className='h-3 w-3 text-muted-foreground' />
                <span className='text-sm'>{getProvinceLabel(customer.province)}</span>
              </div>
            )}
            {customer.district && (
              <div className='text-xs text-muted-foreground'>{customer.district}</div>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: 'certifications',
      header: 'Certifications',
      cell: ({ row }) => {
        const certifications = row.original.certifications;
        if (!certifications || certifications.length === 0) {
          return <span className='text-xs text-muted-foreground'>N/A</span>;
        }

        return (
          <div className='flex flex-wrap gap-1'>
            {certifications.slice(0, 2).map((cert) => (
              <Badge key={cert} variant='outline' className='text-xs'>
                {cert}
              </Badge>
            ))}
            {certifications.length > 2 && (
              <Badge variant='outline' className='text-xs'>
                +{certifications.length - 2}
              </Badge>
            )}
          </div>
        );
      },
    },
    {
      accessorKey: 'totalApplications',
      header: 'Applications',
      cell: ({ row }) => {
        const customer = row.original;
        const summary = getApplicationSummary(customer);

        return (
          <div className='space-y-1'>
            <div className='font-medium'>{customer.totalApplications || 0}</div>
            <div className='text-xs text-muted-foreground'>{summary}</div>
          </div>
        );
      },
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const status = row.original.status;
        return (
          <Badge variant={getCustomerStatusVariant(status)}>
            {getCustomerStatusLabel(status)}
          </Badge>
        );
      },
    },
    {
      accessorKey: 'lastApplicationDate',
      header: 'Last Application',
      cell: ({ row }) => {
        return (
          <span className='text-sm text-muted-foreground'>
            {formatDate(row.original.lastApplicationDate)}
          </span>
        );
      },
    },
    {
      id: 'actions',
      header: () => <div className='text-right'>Actions</div>,
      cell: ({ row }) => {
        const customer = row.original;

        const handleViewCustomer = (e: React.MouseEvent) => {
          e.stopPropagation();
          router.push(`/customers/${customer.id}`);
        };

        const handleCreateApplication = (e: React.MouseEvent) => {
          e.stopPropagation();
          router.push(`/application/new?customerId=${customer.customerId}`);
        };

        return (
          <div className='text-right' onClick={(e) => e.stopPropagation()}>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant='ghost' size='icon'>
                    <MoreVertical className='h-4 w-4' />
                    <span className='sr-only'>Open menu</span>
                  </Button>
                }
              ></DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                <DropdownMenuItem onClick={handleViewCustomer}>
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleCreateApplication}>
                  Create Application
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Edit Customer</DropdownMenuItem>
                <DropdownMenuItem variant='destructive'>Deactivate</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];

  return { columns };
}
