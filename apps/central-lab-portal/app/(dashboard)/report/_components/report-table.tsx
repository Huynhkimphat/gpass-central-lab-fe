'use client';

import { useSearchParams } from 'next/navigation';
import { 
  IconActivity, 
  IconShieldCheck, 
  IconTestPipe, 
  IconUser 
} from '@tabler/icons-react';

import { Row, SortingState } from '@tanstack/react-table';
import { jsPDF } from 'jspdf';
import { Download, FileText } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { DataTable } from '@/components/data-table/data-table';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';
import useFormatDate from '@/hooks/use-format-date';
import { useNavigation } from '@/hooks/use-navigation';
import { cn } from '@/lib/utils';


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
    doc.text('FARMER:', leftCol, y);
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
                 <span className='text-[9px] font-bold text-muted-foreground uppercase tracking-widest'>Client Name</span>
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
        <div className='flex flex-col w-full p-8 space-y-6 border-l-8 border-primary bg-zinc-50/50 dark:bg-zinc-950/40 rounded-r-2xl shadow-inner'>
          <div className='flex items-center justify-between border-b border-primary/10 pb-4'>
            <div className='flex items-center gap-3'>
              <div className='p-2 bg-primary/10 rounded-lg'>
                <FileText className='size-5 text-primary' />
              </div>
              <h3 className='text-lg font-bold tracking-tight'>Certificate of Analysis (Draft)</h3>
            </div>
            <div className='flex items-center gap-3'>
               <span className='text-[10px] uppercase font-bold text-muted-foreground tracking-widest'>Application ID:</span>
               <code className='px-2 py-0.5 bg-zinc-200 dark:bg-zinc-800 rounded font-mono text-xs'>{row.original.applicationId}</code>
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
            {/* Farmer & Transaction Card */}
            <div className='flex flex-col bg-white dark:bg-zinc-900 shadow-sm border rounded-xl overflow-hidden'>
               <div className='bg-zinc-100/80 dark:bg-white/5 px-4 py-2 border-b flex items-center gap-2'>
                  <IconUser className='size-3.5 text-muted-foreground' />
                  <span className='text-[10px] font-black uppercase text-muted-foreground tracking-wider'>Identity & Payment</span>
               </div>
               <div className='p-5 space-y-4'>
                  <div className='flex flex-col'>
                    <span className='text-[10px] font-medium text-muted-foreground uppercase'>Farmer Contact</span>
                    <span className='text-sm font-bold text-foreground'>{row.original.phoneNumber || '--'}</span>
                  </div>
                  <div className='flex flex-col'>
                    <span className='text-[10px] font-medium text-muted-foreground uppercase'>Service Fee</span>
                    <span className='text-lg font-black text-primary'>{row.original.amount || '--'}</span>
                  </div>
                  <div className='pt-1'>
                    <Badge variant={row.original.priority === 'Normal' ? 'outline' : row.original.priority === 'High' ? 'default' : 'destructive'} className='px-3 rounded-full text-[10px] font-bold'>
                      {row.original.priority || 'Normal'} PRIORITY
                    </Badge>
                  </div>
               </div>
            </div>

            {/* lab analysis Card */}
            <div className='flex flex-col bg-white dark:bg-zinc-900 shadow-sm border rounded-xl overflow-hidden'>
               <div className='bg-zinc-100/80 dark:bg-white/5 px-4 py-2 border-b flex items-center gap-2'>
                  <IconActivity className='size-3.5 text-muted-foreground' />
                  <span className='text-[10px] font-black uppercase text-muted-foreground tracking-wider'>Laboratory Method</span>
               </div>
               <div className='p-5 space-y-4 font-sans'>
                  <div className='flex flex-col gap-1'>
                    <span className='text-[10px] font-medium text-muted-foreground uppercase'>Current Protocol</span>
                    <span className='text-sm font-bold text-zinc-700 dark:text-zinc-300 leading-tight'>{row.original.method || '--'}</span>
                  </div>
                  <div className='flex flex-col gap-1'>
                    <span className='text-[10px] font-medium text-muted-foreground uppercase'>Biomass Type</span>
                    <span className='text-sm font-semibold'>{row.original.sampleType || '--'}</span>
                  </div>
               </div>
            </div>

            {/* Scientific Results Card */}
            <div className='flex flex-col bg-white dark:bg-zinc-900 shadow-sm border rounded-xl overflow-hidden ring-2 ring-primary/5 ring-offset-0'>
               <div className='bg-primary/5 px-4 py-2 border-b flex items-center gap-2'>
                  <IconTestPipe className='size-3.5 text-primary' />
                  <span className='text-[10px] font-black uppercase text-primary tracking-wider'>Chemical Results</span>
               </div>
               <div className='p-5 space-y-4'>
                  <div className='flex flex-col gap-1'>
                    <span className='text-[10px] font-medium text-muted-foreground uppercase'>Analyzed Parameter</span>
                    <span className='text-sm font-extrabold text-foreground'>{row.original.testParameters || '--'}</span>
                  </div>
                  <div className='flex flex-col gap-1'>
                    <span className='text-[10px] font-medium text-muted-foreground uppercase'>Measured Concentration</span>
                    <span className='text-xl font-black text-primary'>
                      {row.original.resultValue} <span className='text-sm font-medium'>{row.original.unit}</span>
                    </span>
                  </div>
                  <div className='pt-1'>
                    <span className={cn(
                      'px-3 py-1 rounded-full text-[10px] font-black uppercase border',
                      row.original.complianceStatus === 'Exceeds MRL' || row.original.complianceStatus === 'Critical'
                        ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/40 dark:text-red-300 dark:border-red-800'
                        : 'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/40 dark:text-green-300 dark:border-green-800'
                    )}>
                      {row.original.complianceStatus || 'Stable'}
                    </span>
                  </div>
               </div>
            </div>

            {/* Approval Card */}
            <div className='flex flex-col bg-white dark:bg-zinc-900 shadow-sm border rounded-xl overflow-hidden'>
               <div className='bg-zinc-100/80 dark:bg-white/5 px-4 py-2 border-b flex items-center gap-2'>
                  <IconShieldCheck className='size-3.5 text-muted-foreground' />
                  <span className='text-[10px] font-black uppercase text-muted-foreground tracking-wider'>Quality Assurance</span>
               </div>
               <div className='p-5 space-y-4'>
                  <div className='flex flex-col gap-1'>
                    <span className='text-[10px] font-medium text-muted-foreground uppercase'>Senior Reviewer</span>
                    <span className='text-sm font-bold truncate' title={row.original.approvedBy as string}>{row.original.approvedBy || '--'}</span>
                  </div>
                  <div className='flex flex-col gap-1'>
                    <span className='text-[10px] font-medium text-muted-foreground uppercase'>Audit Date</span>
                    <span className='text-sm font-semibold'>
                      {row.original.approvedDate ? formatDate(row.original.approvedDate as string) : '--'}
                    </span>
                  </div>
                  <div className='pt-2'>
                    <ReceiptDialog row={row.original} />
                  </div>
               </div>
            </div>
          </div>
          
          <div className='flex items-center justify-between text-[10px] text-muted-foreground font-medium pt-2 italic px-2'>
             <span>System generated analysis for Thai Agricultural Standards compliance. Original documents archived at Central Lab HQ.</span>
             <span className='uppercase font-black tracking-widest text-primary/40'>End of Report</span>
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
