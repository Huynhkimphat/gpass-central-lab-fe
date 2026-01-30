'use client';

import {
  IconAlertCircle,
  IconCreditCard,
  IconExternalLink,
  IconFileInvoice,
} from '@tabler/icons-react';
import type { ColumnDef } from '@tanstack/react-table';
import { MoreVertical } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useNavigation } from '@/hooks/use-navigation';

import {
  InvoiceStatusConfig,
  PaymentMethodConfig,
  TransactionStatusConfig,
} from '../_lib/config';
import type { TransactionData } from '../_lib/type';
import { TransactionStatus } from '../_lib/type';
import { formatCurrency, formatTransactionDate, maskCardNumber } from '../_lib/utils';

export function useColumns() {
  const { navigate } = useNavigation();

  const columns: ColumnDef<TransactionData>[] = [
    {
      id: 'index',
      header: '#',
      cell: ({ row }) => {
        return <div className='font-medium text-muted-foreground'>{row.index + 1}</div>;
      },
      size: 50,
    },
    {
      accessorKey: 'orderRef',
      header: 'Order Ref',
      cell: ({ row }) => {
        return (
          <div className='font-mono text-sm font-medium text-primary'>
            {row.original.orderRef}
          </div>
        );
      },
      size: 140,
    },
    {
      accessorKey: 'date',
      header: 'Date',
      cell: ({ row }) => {
        return (
          <span className='text-sm text-muted-foreground'>
            {formatTransactionDate(row.original.date)}
          </span>
        );
      },
      size: 120,
    },
    {
      accessorKey: 'contact',
      header: 'Contact',
      cell: ({ row }) => {
        const contact = row.original.contact;
        return (
          <div className='space-y-0.5'>
            <div className='font-medium text-sm'>{contact.name}</div>
            <div className='text-xs text-muted-foreground'>{contact.email}</div>
          </div>
        );
      },
      size: 200,
    },
    {
      accessorKey: 'applicationItems',
      header: 'Application Items',
      cell: ({ row }) => {
        const items = row.original.applicationItems;
        if (!items || items.length === 0) {
          return <span className='text-xs text-muted-foreground'>—</span>;
        }

        return (
          <div className='flex flex-wrap gap-1'>
            {items.slice(0, 2).map((item) => (
              <Badge key={item.id} variant='outline' className='text-xs'>
                {item.name}
              </Badge>
            ))}
            {items.length > 2 && (
              <Badge variant='secondary' className='text-xs'>
                +{items.length - 2}
              </Badge>
            )}
          </div>
        );
      },
      size: 220,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => {
        const status = row.original.status;
        const config = TransactionStatusConfig[status];
        const failureReason = row.original.failureReason;

        return (
          <div className='flex items-center gap-1.5'>
            <Badge variant={config.variant}>{config.label}</Badge>
            {status === TransactionStatus.FAILED && failureReason && (
              <Tooltip>
                <TooltipTrigger>
                  <IconAlertCircle className='h-4 w-4 text-destructive' />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{failureReason}</p>
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        );
      },
      size: 130,
    },
    {
      accessorKey: 'payment',
      header: 'Payment',
      cell: ({ row }) => {
        const payment = row.original.payment;
        const methodConfig = PaymentMethodConfig[payment.method];

        return (
          <div className='space-y-0.5'>
            <div className='font-medium text-sm'>{formatCurrency(payment.amount)}</div>
            <div className='flex items-center gap-1 text-xs text-muted-foreground'>
              <IconCreditCard className='h-3 w-3' />
              <span>{methodConfig?.label || payment.method}</span>
              {payment.last4 && (
                <span className='font-mono'>{maskCardNumber(payment.last4)}</span>
              )}
            </div>
          </div>
        );
      },
      size: 160,
    },
    {
      accessorKey: 'invoice',
      header: 'Invoice',
      cell: ({ row }) => {
        const invoice = row.original.invoice;
        const invoiceConfig = InvoiceStatusConfig[invoice.status];

        const handleInvoiceClick = (e: React.MouseEvent) => {
          e.stopPropagation();
          navigate(`/billing/invoice/${invoice.id}`);
        };

        return (
          <div className='flex items-center gap-2'>
            <Button
              variant='link'
              size='sm'
              className='h-auto p-0 text-primary'
              onClick={handleInvoiceClick}
            >
              <IconFileInvoice className='mr-1 h-3 w-3' />
              {invoice.number}
              <IconExternalLink className='ml-1 h-3 w-3' />
            </Button>
            <Badge variant={invoiceConfig.variant} className='text-xs'>
              {invoiceConfig.label}
            </Badge>
          </div>
        );
      },
      size: 200,
    },
    {
      id: 'actions',
      header: () => <div className='text-right'>Actions</div>,
      cell: ({ row }) => {
        const transaction = row.original;

        const handleViewInvoice = (e: React.MouseEvent) => {
          e.stopPropagation();
          navigate(`/billing/invoice/${transaction.invoice.id}`);
        };

        const handleViewDetails = (e: React.MouseEvent) => {
          e.stopPropagation();
          navigate(`/billing/invoice/${transaction.invoice.id}`);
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
                <DropdownMenuItem onClick={handleViewDetails}>
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleViewInvoice}>
                  View Invoice
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Download Invoice PDF</DropdownMenuItem>
                <DropdownMenuItem>Resend Invoice</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
      size: 70,
    },
  ];

  return { columns };
}
