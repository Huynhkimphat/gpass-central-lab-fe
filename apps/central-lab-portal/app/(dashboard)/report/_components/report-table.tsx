'use client';

import { useSearchParams } from 'next/navigation';


import { Row, SortingState } from '@tanstack/react-table';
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

  const handleDownloadReceipt = () => {
    if (row.receiptPaymentUrl) {
      window.open(row.receiptPaymentUrl, '_blank');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            disabled={!row.receiptPaymentUrl}
            className='inline-flex items-center justify-center whitespace-nowrap rounded-md text-[10px] font-bold transition-colors border-2 border-primary/20 bg-background shadow-sm hover:bg-primary/5 h-8 px-3 text-primary uppercase tracking-widest mr-2'
          />
        }
      >
        <FileText className='w-3.5 h-3.5 mr-2' /> View Receipt
      </DialogTrigger>
      <DialogContent className='sm:max-w-5xl md:max-w-6xl w-[95vw] p-6'>
        <div className='flex flex-col gap-4'>
           <div className='flex items-center justify-between'>
              <div>
                  <p className='text-md font-bold text-muted-foreground mt-1'>{row.applicationId}</p>
              </div>
              <Button onClick={handleDownloadReceipt} className='h-10 w-10 font-bold shadow-sm mr-10'>
                 <Download className='w-5 h-5' />
              </Button>
           </div>
           
           <div className='w-full h-[75vh] rounded-md border bg-zinc-50/50 dark:bg-zinc-900/50 flex items-center justify-center p-4 overflow-hidden'>
               {row.receiptPaymentUrl ? (
                 /* eslint-disable-next-line @next/next/no-img-element */
                 <img 
                   src={row.receiptPaymentUrl} 
                   alt={`Receipt for ${row.applicationId}`}
                   className='w-full h-full object-contain rounded drop-shadow-md'
                 />
               ) : (
                 <div className='flex flex-col items-center text-muted-foreground gap-2'>
                    <FileText className='w-8 h-8 opacity-40' />
                    <span className='text-sm'>No receipt image available</span>
                 </div>
               )}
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
