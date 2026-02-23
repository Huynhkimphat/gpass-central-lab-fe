import {
  BranchChartSkeleton,
  StatusChartSkeleton,
  TableSkeleton,
  TotalAccountSkeleton,
} from '@/app/(dashboard)/account/_components/account-skeletons';
import AccountSummaryLayout from '@/app/(dashboard)/account/_components/account-summary-layout';
import { Card, CardContent } from '@/components/ui/card';

export default function Loading() {
  return (
    <div className='flex flex-col gap-4 h-full overflow-hidden'>
      {/* Summary Charts Skeleton */}
      <AccountSummaryLayout>
        <TotalAccountSkeleton />
        <StatusChartSkeleton />
        <BranchChartSkeleton />
      </AccountSummaryLayout>

      {/* Table Section Skeleton */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
          <TableSkeleton />
        </CardContent>
      </Card>
    </div>
  );
}
