import ApplicationDetailBranches from '@/features/application-detail/_components/application-paper/branches';
import ApplicationDetailDocumentNumber from '@/features/application-detail/_components/application-paper/document-number';
import ApplicationDetailFooter from '@/features/application-detail/_components/application-paper/footer';
import ApplicationDetailHeader from '@/features/application-detail/_components/application-paper/header';
import ApplicationDetailInfoGrid from '@/features/application-detail/_components/application-paper/info-grid';
import ApplicationDetailSampleDeliveryMeans from '@/features/application-detail/_components/application-paper/sample-delivery-means';
import ApplicationDetailSampleTable from '@/features/application-detail/_components/application-paper/sample-table';
import ApplicationDetailSection from '@/features/application-detail/_components/application-paper/section';
import ApplicationDetailTitle from '@/features/application-detail/_components/application-paper/title';
import { cn } from '@/lib/utils';

export default function ApplicationDetail({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'application-root mx-auto p-8 bg-white shadow-lg border border-black text-sm font-sans min-h-[1414px]',
        className
      )}
    >
      {children}
    </div>
  );
}

// Attach sub-components
ApplicationDetail.Header = ApplicationDetailHeader;
ApplicationDetail.Title = ApplicationDetailTitle;
ApplicationDetail.Branches = ApplicationDetailBranches;
ApplicationDetail.InfoGrid = ApplicationDetailInfoGrid;
ApplicationDetail.Section = ApplicationDetailSection;
ApplicationDetail.SampleDeliveryMeans = ApplicationDetailSampleDeliveryMeans;
ApplicationDetail.SampleTable = ApplicationDetailSampleTable;
ApplicationDetail.Footer = ApplicationDetailFooter;
ApplicationDetail.DocumentNumber = ApplicationDetailDocumentNumber;
