'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

import { SortingState } from '@tanstack/react-table';

import { DataTable } from '@/components/data-table/data-table';
import { useSidebar } from '@/components/ui/sidebar';
import { useNavigation } from '@/hooks/use-navigation';

import { useColumns } from '../_hooks/use-columns';
import { ApplicationData, ApplicationSearchParams } from '../type';
import { queryToUrlString } from '../utils';

interface PortalTableProps {
  data: ApplicationData[];
  query: Partial<ApplicationSearchParams>;
  total: number;
  page: number;
  pageSize: number;
}

export function PortalTable({ data, total, page, pageSize, query }: PortalTableProps) {
  const { columns } = useColumns();
  const searchParams = useSearchParams();
  const { navigate } = useNavigation();
  const { setOpen } = useSidebar();

  const handleRowClick = (row: ApplicationData) => {
    setOpen(false);
    navigate(`/application/${row.id}`, {}, true);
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

  useEffect(() => {
    const hasParams = searchParams.toString().length > 0;
    if (!hasParams) {
      navigate(`?${queryToUrlString(query)}`, { scroll: false });
    }
  }, []);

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
      onSortingChange={handleSortingChange}
    />
  );
}
