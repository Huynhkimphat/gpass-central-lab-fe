'use client';

import { useSearchParams } from 'next/navigation';

import { DataTable } from '@/components/data-table/data-table';
import { useNavigation } from '@/hooks/use-navigation';

import { useColumns } from '../_hooks/use-columns';
import { UserData } from '../_lib/type';

interface UserTableProps {
  data: UserData[];
  total?: number;
  page?: number;
  pageSize?: number;
}

export function UserTable({ data, total = 0, page = 1, pageSize = 20 }: UserTableProps) {
  const searchParams = useSearchParams();
  const { columns } = useColumns();
  const { navigate } = useNavigation();

  const handleRowClick = (row: UserData) => {
    navigate(`/users/${row.id}`, {}, true);
  };

  // Calculate pagination for server-side
  const pageIndex = page - 1; // Convert to 0-based index
  const pageCount = Math.ceil(total / pageSize);

  const handlePaginationChange = (newPageIndex: number, newPageSize: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(newPageIndex + 1)); // Convert back to 1-based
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
