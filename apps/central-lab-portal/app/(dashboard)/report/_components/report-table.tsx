'use client';

import { useSearchParams } from 'next/navigation';


import { Row, SortingState } from '@tanstack/react-table';
import { jsPDF } from 'jspdf';
import { Download, FileText, ShieldCheck, Phone, User } from 'lucide-react';
import { useState, useEffect } from 'react';


import { DataTable } from '@/components/data-table/data-table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';
import useFormatDate from '@/hooks/use-format-date';
import { useNavigation } from '@/hooks/use-navigation';
import { useTranslation } from '@/providers/locale-context';



import { useColumns } from '../_hooks/use-columns';
import { CentralLabRecord } from '../_lib/type';

function ReceiptDialog({ row }: { row: CentralLabRecord }) {
  const [isOpen, setIsOpen] = useState(false);
  const { formatDate } = useFormatDate();

  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(0, 115, 62); // Central Lab Green
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text('CENTRAL LABORATORY (THAILAND)', 20, 25);
    doc.setFontSize(10);
    doc.text('50 Phahonyothin Rd, Ladyao, Chatuchak, Bangkok 10900', 20, 32);

    // Document Name
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(18);
    doc.text('OFFICIAL PAYMENT RECEIPT', 105, 60, { align: 'center' });
    
    // Info Grid
    doc.setFontSize(10);
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 70, 190, 70);
    
    let y = 80;
    const leftCol = 25;
    const rightCol = 110;
    
    doc.setFont('helvetica', 'bold');
    doc.text('TRANS-ID:', leftCol, y);
    doc.setFont('helvetica', 'normal');
    doc.text(row.id.toUpperCase(), leftCol + 30, y);
    
    doc.setFont('helvetica', 'bold');
    doc.text('DATE:', rightCol, y);
    doc.setFont('helvetica', 'normal');
    doc.text(formatDate(row.createdDate), rightCol + 30, y);
    
    y += 10;
    doc.setFont('helvetica', 'bold');
    doc.text('FARM NAME:', leftCol, y);
    doc.setFont('helvetica', 'normal');
    doc.text(row.farmerName, leftCol + 30, y);
    
    doc.setFont('helvetica', 'bold');
    doc.text('BRANCH:', rightCol, y);
    doc.setFont('helvetica', 'normal');
    doc.text(row.branch, rightCol + 30, y);

    // Analysis Table
    y += 20;
    doc.setFillColor(245, 245, 245);
    doc.rect(20, y, 170, 10, 'F');
    doc.setFont('helvetica', 'bold');
    doc.text('ANALYSIS SERVICE DESCRIPTION', 25, y + 7);
    doc.text('AMOUNT', 160, y + 7);
    
    y += 15;
    doc.setFont('helvetica', 'normal');
    doc.text(`${row.service.replace('_', ' ').toUpperCase()} ANALYSIS`, 25, y);
    doc.text(row.amount, 160, y);
    
    y += 8;
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text(`Method: ${row.method}`, 25, y);
    
    y += 5;
    doc.text(`Parameter: ${row.testParameters} (${row.resultValue} ${row.unit})`, 25, y);

    // Total
    y += 20;
    doc.setLineWidth(0.5);
    doc.line(130, y, 190, y);
    y += 8;
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'bold');
    doc.text('TOTAL PAID:', 130, y);
    doc.text(row.amount, 165, y);

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text('This is a system-generated document. No signature required.', 105, 280, { align: 'center' });

    doc.save(`receipt-${row.applicationId}.pdf`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger>
        <div className='inline-flex items-center justify-center whitespace-nowrap rounded-md text-[10px] font-bold transition-colors border-2 border-primary/20 bg-background shadow-sm hover:bg-primary/5 h-8 px-3 text-primary uppercase tracking-widest'>
          <FileText className='w-3.5 h-3.5 mr-2' /> View Receipt
        </div>
      </DialogTrigger>
      <DialogContent className='max-w-xl p-0 overflow-hidden border-none shadow-2xl'>
        {/* Modern Receipt View */}
        <div className='bg-primary p-8 text-primary-foreground relative'>
           <div className='absolute top-0 right-0 p-8 opacity-10 uppercase font-black text-6xl rotate-12 pointer-events-none'>PAID</div>
           <h2 className='text-xs font-black uppercase tracking-[0.3em] opacity-80'>Official Receipt</h2>
           <h1 className='text-2xl font-black mt-2'>Central Lab (Thailand)</h1>
           <p className='text-[10px] font-medium opacity-70 mt-1 max-w-[200px]'>50 Phahonyothin Rd, Ladyao Chatuchak, Bangkok 10900</p>
        </div>

        <div className='p-10 space-y-8 bg-white dark:bg-zinc-950 font-sans'>
           <div className='grid grid-cols-2 gap-10'>
              <div className='space-y-1'>
                 <span className='text-[9px] font-bold text-muted-foreground uppercase tracking-widest'>Farm Name</span>
                 <p className='text-lg font-black text-foreground'>{row.farmerName}</p>
              </div>
              <div className='space-y-1 text-right'>
                 <span className='text-[9px] font-bold text-muted-foreground uppercase tracking-widest'>Application ID</span>
                 <p className='text-lg font-mono font-bold text-primary'>{row.applicationId}</p>
              </div>
           </div>

           <div className='border rounded-2xl overflow-hidden'>
              <table className='w-full text-sm'>
                 <thead className='bg-zinc-50 dark:bg-zinc-900 border-b'>
                    <tr>
                       <th className='px-6 py-3 text-left text-[10px] font-bold uppercase text-muted-foreground'>Description</th>
                       <th className='px-6 py-3 text-right text-[10px] font-bold uppercase text-muted-foreground'>Amount</th>
                    </tr>
                 </thead>
                 <tbody className='divide-y'>
                    <tr>
                       <td className='px-6 py-4'>
                          <div className='font-bold text-foreground capitalize'>{row.service.replace('_', ' ')} Analysis</div>
                          <div className='text-[10px] text-muted-foreground mt-0.5'>{row.method}</div>
                          <div className='text-[10px] text-primary/70 font-bold uppercase tracking-tighter mt-1'>
                            Parameter: {row.testParameters}
                          </div>
                       </td>
                       <td className='px-6 py-4 text-right font-black text-lg'>
                          {row.amount}
                       </td>
                    </tr>
                 </tbody>
                 <tfoot className='bg-zinc-50 dark:bg-zinc-900 font-black'>
                    <tr>
                       <td className='px-6 py-4 text-right uppercase tracking-widest text-xs'>Total Paid (VAT Inc.)</td>
                       <td className='px-6 py-4 text-right text-xl text-primary'>{row.amount}</td>
                    </tr>
                 </tfoot>
              </table>
           </div>

           <div className='flex items-center justify-between pt-4'>
              <div className='flex items-center gap-2'>
                 <div className='w-2 h-2 rounded-full bg-green-500 animate-pulse' />
                 <span className='text-[10px] font-bold text-muted-foreground uppercase'>Verified & Encrypted Payment</span>
              </div>
              <Button onClick={handleDownloadPdf} className='h-10 px-6 font-bold uppercase tracking-widest text-[11px] shadow-lg shadow-primary/20'>
                 <Download className='w-4 h-4 mr-2' /> Download Official PDF
              </Button>
           </div>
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
  const { t } = useTranslation();
  const { formatDate } = useFormatDate();

  const [isFakingLoading, setIsFakingLoading] = useState(false);

  useEffect(() => {
    const handleStart = () => setIsFakingLoading(true);
    window.addEventListener('table-loading-start', handleStart);
    return () => window.removeEventListener('table-loading-start', handleStart);
  }, []);

  const [prevData, setPrevData] = useState(data);

  if (prevData !== data) {
    setPrevData(data);
    setIsFakingLoading(false);
  }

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



  return (
    <div className={`transition-all duration-300 ${isFakingLoading ? 'opacity-50 pointer-events-none filter blur-[1px]' : ''}`}>
      <DataTable
        columns={columns}
      data={data}
      serverSide
      renderSubComponent={({ row }: { row: Row<CentralLabRecord> }) => {
        return (
          <div className='w-full overflow-hidden bg-zinc-50/50 dark:bg-zinc-950/20 border-b border-primary/10 shadow-[inset_0_4px_12px_rgba(0,0,0,0.02)]'>
            <div className='flex flex-col lg:flex-row items-start lg:items-center justify-end p-4 px-6 gap-6 lg:gap-8 relative'>
              {/* Soft background decor */}
              <div className='absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/3 pointer-events-none' />
              
              <div className='flex flex-wrap items-center justify-end gap-4 lg:gap-8 relative z-10 w-full lg:w-auto'>                
                {/* Farmer Information Block */}
                <div className='flex items-center gap-3 w-48 group cursor-default'>
                   <div className='flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-zinc-800 shadow-sm border border-zinc-200 dark:border-zinc-700 group-hover:border-primary/50 transition-colors shrink-0'>
                      <User className='w-4 h-4 text-emerald-600 dark:text-emerald-400 opacity-80' />
                   </div>
                   <div className='flex flex-col overflow-hidden'>
                      <span className='text-sm font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5 truncate' title={row.original.farmerName}>
                        {row.original.farmerName || t('features.report_table.unknown')}
                      </span>
                      <span className='text-[11px] font-medium text-muted-foreground flex items-center gap-1 mt-0.5 truncate'>
                        <Phone className='w-3 h-3 shrink-0' />
                        {row.original.phoneNumber || '--'}
                      </span>
                   </div>
                </div>

                <div className='hidden lg:block w-px h-10 bg-border opacity-70' />

                {/* Approve Date */}
                <div className='flex flex-col justify-center space-y-1.5'>
                  <span className='text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-80'>{t('features.report_table.approve_date')}</span>
                  <div className='flex items-center gap-2'>
                    <span className='text-sm font-semibold text-foreground/90'>
                      {row.original.approvedDate ? formatDate(row.original.approvedDate) : '--'}
                    </span>
                  </div>
                </div>

                <div className='hidden lg:block w-px h-10 bg-border opacity-70' />

                {/* Approve By */}
                <div className='flex flex-col justify-center space-y-1.5'>
                  <span className='text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-80'>{t('features.report_table.approved_by')}</span>
                  <div className='flex items-center gap-2'>
                    {row.original.approvedBy ? (
                      <>
                        <ShieldCheck className='w-4 h-4 text-emerald-500 drop-shadow-sm shrink-0' />
                        <span className='text-sm font-bold text-foreground'>{row.original.approvedBy}</span>
                      </>
                    ) : (
                      <span className='text-sm font-medium text-muted-foreground'>--</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right side Amount and Action */}
              <div className='flex items-center justify-between lg:justify-end gap-6 w-full lg:w-auto shrink-0 lg:border-l lg:border-border/60 lg:pl-8'>
                 <div className='flex flex-col items-start lg:items-end flex-grow lg:flex-grow-0'>
                    <span className='text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1 opacity-80'>{t('features.report_table.total_amount')}</span>
                    <span className='text-xl font-black text-primary drop-shadow-sm tracking-tight'>
                      {row.original.amount || '--'}
                    </span>
                 </div>
                 <ReceiptDialog row={row.original} />
              </div>
            </div>
          </div>
        );
      }}

      pagination={{
        pageIndex,
        pageSize,
        pageCount,
      }}
      onPaginationChange={handlePaginationChange}
      onSortingChange={handleSortingChange}
    />
    </div>
  );
}
