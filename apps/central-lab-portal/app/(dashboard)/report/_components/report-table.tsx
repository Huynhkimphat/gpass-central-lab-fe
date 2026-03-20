'use client';

import { useSearchParams } from 'next/navigation';

import { Row, SortingState } from '@tanstack/react-table';
import { jsPDF } from 'jspdf';
import { Download, FileText } from 'lucide-react';
import { useState } from 'react';

import { DataTable } from '@/components/data-table/data-table';
import { Badge } from '@/components/ui/badge';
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
        <div className='flex w-full justify-between items-start px-8 py-6 border-l-4 border-primary/60 bg-zinc-50 dark:bg-zinc-950/50 shadow-inner rounded-r-xl'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 w-full'>
            {/* Farmer Info */}
            <div className='space-y-4'>
              <h4 className='text-[10px] font-bold uppercase text-muted-foreground tracking-[0.2em] border-b pb-2'>Farmer & Transaction</h4>
              <div className='grid grid-cols-1 gap-3 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Phone:</span>
                  <span className='font-semibold'>{row.original.phoneNumber || '--'}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Amount:</span>
                  <span className='font-semibold'>{row.original.amount || '--'}</span>
                </div>
                <div className='flex justify-between'>
                   <span className='text-muted-foreground'>Priority:</span>
                   <Badge variant={row.original.priority === 'Normal' ? 'outline' : 'default'} className='h-4 text-[10px]'>
                     {row.original.priority || 'Normal'}
                   </Badge>
                </div>
              </div>
            </div>

            {/* lab analysis */}
            <div className='space-y-4'>
              <h4 className='text-[10px] font-bold uppercase text-muted-foreground tracking-[0.2em] border-b pb-2'>Laboratory Analysis</h4>
              <div className='grid grid-cols-1 gap-3 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Method:</span>
                  <span className='font-semibold text-primary/80'>{row.original.method || '--'}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Sample Type:</span>
                  <span className='font-semibold'>{row.original.sampleType || '--'}</span>
                </div>
              </div>
            </div>

            {/* Approval Info */}
            <div className='space-y-4'>
              <h4 className='text-[10px] font-bold uppercase text-muted-foreground tracking-[0.2em] border-b pb-2'>Verification Status</h4>
              <div className='grid grid-cols-1 gap-3 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Approver:</span>
                  <span className='font-semibold'>{row.original.approvedBy || '--'}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Approved On:</span>
                  <span className='font-semibold'>
                    {row.original.approvedDate ? formatDate(row.original.approvedDate as string) : '--'}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className='flex flex-col items-end gap-3 shrink-0 ml-12'>
            <span className='text-[10px] font-bold uppercase text-muted-foreground tracking-widest'>Documents</span>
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
