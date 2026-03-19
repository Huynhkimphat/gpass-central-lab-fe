'use client';

import { useSearchParams } from 'next/navigation';

import { Row, SortingState } from '@tanstack/react-table';
import { jsPDF } from 'jspdf';
import { Download, FileText } from 'lucide-react';
import { useState } from 'react';

import { DataTable } from '@/components/data-table/data-table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import useFormatDate from '@/hooks/use-format-date';
import { useNavigation } from '@/hooks/use-navigation';

import { useColumns } from '../_hooks/use-columns';
import { CentralLabRecord } from '../_lib/type';

function ReceiptDialog({ row }: { row: CentralLabRecord }) {
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const { formatDate } = useFormatDate();

  const handleOpen = (open: boolean) => {
    if (open && !pdfUrl) {
      const doc = new jsPDF();
      doc.setFontSize(22);
      doc.text('PAYMENT RECEIPT', 105, 30, { align: 'center' });
      doc.setFontSize(12);
      
      const leftMargin = 30;
      let y = 50;
      doc.text(`Receipt ID: RCP-${row.id.toUpperCase()}`, leftMargin, y); y += 10;
      doc.text(`Application ID: ${row.applicationId}`, leftMargin, y); y += 10;
      doc.text(`Farmer Name: ${row.farmerName}`, leftMargin, y); y += 10;
      doc.text(`Phone Number: ${row.phoneNumber}`, leftMargin, y); y += 10;
      doc.text(`Branch: ${row.branch}`, leftMargin, y); y += 15;
      
      doc.setFont('helvetica', 'bold');
      doc.text(`Amount Paid: ${row.amount}`, leftMargin, y); y += 15;
      
      doc.setFont('helvetica', 'normal');
      doc.text(`Date Recorded: ${formatDate(row.createdDate || '')}`, leftMargin, y);
      
      const pdfBlob = doc.output('blob');
      setPdfUrl(URL.createObjectURL(pdfBlob));
    }
  };

  return (
    <Dialog onOpenChange={handleOpen}>
      <DialogTrigger>
        <div className='inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground h-8 px-3 text-primary'>
          <FileText className='w-4 h-4 mr-2' /> View Receipt
        </div>
      </DialogTrigger>
      <DialogContent className='max-w-2xl min-h-[500px] flex flex-col'>
        <DialogHeader className='flex flex-row items-center justify-between mt-0'>
          <DialogTitle>Receipt Preview</DialogTitle>
          {pdfUrl && (
            <a 
              href={pdfUrl} 
              download={`receipt-${row.applicationId}.pdf`}
              className='mr-8 inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground shadow hover:bg-primary/90 h-8 px-3'
            >
              <Download className='w-4 h-4 mr-2' /> Download PDF
            </a>
          )}
        </DialogHeader>
        <div className='flex-1 border rounded bg-muted/20 relative mt-4'>
          {pdfUrl ? (
            <iframe src={pdfUrl} className='w-full h-[600px] rounded' title='Receipt PDF' />
          ) : (
            <div className='flex items-center justify-center h-full text-sm text-muted-foreground'>
              Generating...
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface ReportTableProps {
  data: CentralLabRecord[];
  total: number;
  page: number;
  pageSize: number;
}

export function ReportTable({ data, total, page, pageSize }: ReportTableProps) {
  const searchParams = useSearchParams();
  const { columns } = useColumns();
  const { navigate } = useNavigation();

  // Calculate pagination for server-side
  const pageIndex = page - 1; // Convert to 0-based index
  const pageCount = Math.ceil(total / pageSize);

  const handlePaginationChange = (newPageIndex: number, newPageSize: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(newPageIndex + 1)); // Convert back to 1-based
    params.set('size', String(newPageSize));
    navigate(`?${params.toString()}`, { scroll: false });
  };

  const handleSortingChange = (sorting: SortingState) => {
    const params = new URLSearchParams(searchParams.toString());

    if (sorting.length > 0) {
      const sort = sorting[0];
      params.set('sort', `${sort.id}:${sort.desc ? 'desc' : 'asc'}`);
    } else {
      params.delete('sort');
    }

    params.set('page', '1'); // Reset to first page on sort
    navigate(`?${params.toString()}`, { scroll: false });
  };

  const { formatDate } = useFormatDate();

  return (
    <DataTable
      columns={columns}
      data={data}
      serverSide
      renderSubComponent={({ row }: { row: Row<CentralLabRecord> }) => (
        <div className='flex w-full justify-between items-start px-6 py-4 border-l-4 border-primary/60 bg-white dark:bg-zinc-950 shadow-sm rounded-r-lg'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8 text-sm'>
            <div className='flex flex-col gap-1'>
              <span className='text-muted-foreground text-xs font-semibold uppercase tracking-wider'>Phone Number</span>
              <span className='text-foreground font-medium'>{row.original.phoneNumber || '--'}</span>
            </div>
            <div className='flex flex-col gap-1'>
              <span className='text-muted-foreground text-xs font-semibold uppercase tracking-wider'>Amount</span>
              <span className='text-foreground font-medium'>{row.original.amount || '--'}</span>
            </div>
            <div className='flex flex-col gap-1'>
              <span className='text-muted-foreground text-xs font-semibold uppercase tracking-wider'>Approved Date</span>
              <span className='text-foreground font-medium'>
                {row.original.approvedDate ? formatDate(row.original.approvedDate as string) : '--'}
              </span>
            </div>
            <div className='flex flex-col gap-1'>
              <span className='text-muted-foreground text-xs font-semibold uppercase tracking-wider'>Approved By</span>
              <span className='text-foreground font-medium'>{row.original.approvedBy || '--'}</span>
            </div>
          </div>
          
          <div className='flex flex-col items-end gap-2 shrink-0 ml-8'>
            <span className='text-muted-foreground text-xs font-semibold uppercase tracking-wider'>Receipt Payment</span>
            <ReceiptDialog row={row.original} />
          </div>
        </div>
      )}
      pagination={{
        pageIndex,
        pageSize,
        pageCount,
      }}
      onPaginationChange={handlePaginationChange}
      onSortingChange={handleSortingChange}
    />
  );
}
