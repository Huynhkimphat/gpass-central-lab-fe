import {
  BranchChartSkeleton,
  StatusChartSkeleton,
  TableSkeleton,
  TotalApplicationSkeleton,
} from '@/app/(dashboard)/application/_components/application-skeletons';
import PortalSummary from '@/app/(dashboard)/application/_components/application-summary-layout';
import { Card, CardContent } from '@/components/ui/card';

export default function ApplicationLoading() {
  return (
    <div className='flex flex-col gap-4 h-full overflow-hidden'>
      {/* Summary Charts Skeleton */}
      <PortalSummary>
        <TotalApplicationSkeleton />
        <StatusChartSkeleton />
        <BranchChartSkeleton />
      </PortalSummary>

      {/* Table Section Skeleton */}
      <Card size='sm' className='flex-1 flex flex-col min-h-0'>
        <CardContent className='flex flex-col gap-2 flex-1 min-h-0'>
          <TableSkeleton />
        </CardContent>
      </Card>
    </div>
  );
}
