'use client';

import { useSearchParams } from 'next/navigation';

import { DataTable } from '@/components/data-table/data-table';
import { useNavigation } from '@/hooks/use-navigation';

import { useColumns } from '../_hooks/use-columns';
import type { TransactionData } from '../_lib/type';

interface TransactionTableProps {
  data: TransactionData[];
  total?: number;
  page?: number;
  pageSize?: number;
}

export function TransactionTable({
  data,
  total = 0,
  page = 1,
  pageSize = 20,
}: TransactionTableProps) {
  const searchParams = useSearchParams();
  const { columns } = useColumns();
  const { navigate } = useNavigation();

  const handleRowClick = (row: TransactionData) => {
    navigate(`/billing/invoice/${row.invoice.id}`, {}, true);
  };

  const pageIndex = page - 1;
  const pageCount = Math.ceil(total / pageSize);

  const handlePaginationChange = (newPageIndex: number, newPageSize: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(newPageIndex + 1));
    params.set('size', String(newPageSize));
    navigate(`?${params.toString()}`, { scroll: false });
  };

  return (
    <DataTable
      columns={columns}
      data={data}
      serverSide
      onRowClick={handleRowClick}
      pagination={{
        pageIndex,
        pageSize,
        pageCount,
      }}
      onPaginationChange={handlePaginationChange}
    />
  );
}
