'use client';

import { useState } from 'react';

import { IconDownload, IconLoader2 } from '@tabler/icons-react';

import { Button } from '@/components/ui/button';

import { PaymentMethodConfig, TransactionStatusConfig } from '../_lib/config';
import type { TransactionData } from '../_lib/type';
import { formatCurrency, formatTransactionDate } from '../_lib/utils';

interface ExportExcelButtonProps {
  data: TransactionData[];
  filename?: string;
}

/**
 * Export transactions to CSV format
 * CSV is widely supported and can be opened directly in Excel
 */
export function ExportExcelButton({
  data,
  filename = 'transactions',
}: ExportExcelButtonProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);

    try {
      // Define headers
      const headers = [
        'Order Ref',
        'Date',
        'Contact Name',
        'Contact Email',
        'Application Items',
        'Status',
        'Payment Amount',
        'Payment Method',
        'Invoice Number',
        'Invoice Status',
      ];

      // Convert data to rows
      const rows = data.map((txn) => [
        txn.orderRef,
        formatTransactionDate(txn.date),
        txn.contact.name,
        txn.contact.email,
        txn.applicationItems.map((item) => item.name).join('; '),
        TransactionStatusConfig[txn.status]?.label || txn.status,
        formatCurrency(txn.payment.amount),
        PaymentMethodConfig[txn.payment.method]?.label || txn.payment.method,
        txn.invoice.number,
        txn.invoice.status,
      ]);

      // Create CSV content
      const csvContent = [
        headers.join(','),
        ...rows.map((row) =>
          row
            .map((cell) => {
              // Escape cells that contain commas, quotes, or newlines
              const cellStr = String(cell ?? '');
              if (
                cellStr.includes(',') ||
                cellStr.includes('"') ||
                cellStr.includes('\n')
              ) {
                return `"${cellStr.replace(/"/g, '""')}"`;
              }
              return cellStr;
            })
            .join(',')
        ),
      ].join('\n');

      // Add BOM for Excel to recognize UTF-8
      const BOM = '\uFEFF';
      const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });

      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${filename}-${new Date().toISOString().split('T')[0]}.csv`;

      // Trigger download
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to export:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button
      variant='outline'
      onClick={handleExport}
      disabled={isExporting || data.length === 0}
    >
      {isExporting ? (
        <>
          <IconLoader2 className='size-4 animate-spin' />
          Exporting...
        </>
      ) : (
        <>
          <IconDownload className='size-4' />
          Export
        </>
      )}
    </Button>
  );
}
