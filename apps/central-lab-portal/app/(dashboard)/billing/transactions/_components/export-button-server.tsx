import { getTransactionList } from '../_lib/queries';
import type { TransactionListParams } from '../_lib/type';
import { ExportExcelButton } from './export-excel-button';

interface ExportButtonServerProps {
  query: Partial<TransactionListParams>;
}

export async function ExportButtonServer({ query }: ExportButtonServerProps) {
  // Fetch all data for export (without pagination limit)
  const data = await getTransactionList({
    ...query,
    page: 1,
    size: 1000, // Get up to 1000 records for export
  });

  return <ExportExcelButton data={data.data} />;
}
