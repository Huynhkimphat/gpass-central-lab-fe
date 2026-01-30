import { getTransactionList } from '../_lib/queries';
import type { TransactionListParams } from '../_lib/type';
import { TransactionTable } from './transaction-table';

interface TransactionTableServerProps {
  query: Partial<TransactionListParams>;
}

export async function TransactionTableServer({ query }: TransactionTableServerProps) {
  const data = await getTransactionList(query);

  return (
    <TransactionTable
      data={data.data}
      total={data.pagination.total}
      page={data.pagination.page}
      pageSize={data.pagination.pageSize}
    />
  );
}

export function TransactionTableSkeleton() {
  return (
    <div className='border rounded-lg p-4'>
      <div className='space-y-3'>
        {[...Array(5)].map((_, i) => (
          <div key={i} className='flex items-center gap-4'>
            <div className='h-4 w-8 bg-muted animate-pulse rounded' />
            <div className='h-4 w-28 bg-muted animate-pulse rounded' />
            <div className='h-4 w-24 bg-muted animate-pulse rounded' />
            <div className='flex-1 space-y-2'>
              <div className='h-4 w-32 bg-muted animate-pulse rounded' />
              <div className='h-3 w-48 bg-muted animate-pulse rounded' />
            </div>
            <div className='flex gap-1'>
              <div className='h-5 w-16 bg-muted animate-pulse rounded' />
              <div className='h-5 w-16 bg-muted animate-pulse rounded' />
            </div>
            <div className='h-5 w-16 bg-muted animate-pulse rounded' />
            <div className='space-y-1'>
              <div className='h-4 w-20 bg-muted animate-pulse rounded' />
              <div className='h-3 w-24 bg-muted animate-pulse rounded' />
            </div>
            <div className='flex items-center gap-2'>
              <div className='h-4 w-24 bg-muted animate-pulse rounded' />
              <div className='h-5 w-12 bg-muted animate-pulse rounded' />
            </div>
            <div className='h-8 w-8 bg-muted animate-pulse rounded' />
          </div>
        ))}
      </div>
    </div>
  );
}
