'use client';

import { useState } from 'react';
import { IconDownload, IconLoader2 } from '@tabler/icons-react';
import { Button } from '@/components/ui/button';
import { CentralLabRecord, CentralLabServiceLabel, CentralLabStatusLabel } from '../_lib/type';
import useFormatDate from '@/hooks/use-format-date';

interface ExportReportButtonProps {
  data: CentralLabRecord[];
  filename?: string;
}

/**
 * Export report records to CSV format (Excel compatible)
 */
export function ExportReportButton({
  data,
  filename = 'central-lab-report',
}: ExportReportButtonProps) {
  const [isExporting, setIsExporting] = useState(false);
  const { formatDate } = useFormatDate();

  const handleExport = async () => {
    if (data.length === 0) return;
    setIsExporting(true);

    try {
      // Define headers
      const headers = [
        'Application ID',
        'Service',
        'Farmer Name',
        'Phone Number',
        'Branch',
        'Amount',
        'Status',
        'Date Created',
        'Approver',
        'Approve Day',
        'Method',
        'Sample Type',
        'Priority'
      ];

      // Convert data to rows
      const rows = data.map((record) => [
        record.applicationId,
        CentralLabServiceLabel[record.service] || record.service,
        record.farmerName,
        record.phoneNumber,
        record.branch,
        (record.amount || '').replace('฿ ', ''), // Remove currency symbol for easier math in Excel
        CentralLabStatusLabel[record.status] || record.status,
        formatDate(record.createdDate),
        record.approvedBy || '--',
        record.approvedDate ? formatDate(record.approvedDate) : '--',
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
      console.error('Failed to export report:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button
      variant='outline'
      size='sm'
      onClick={handleExport}
      disabled={isExporting || data.length === 0}
      className='h-9'
    >
      {isExporting ? (
        <>
          <IconLoader2 className='size-4 animate-spin' />
          Exporting...
        </>
      ) : (
        <>
          <IconDownload className='size-4' />
          Export Excel
        </>
      )}
    </Button>
  );
}
