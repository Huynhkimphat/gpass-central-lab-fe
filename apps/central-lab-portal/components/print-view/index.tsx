import { cn } from '@/lib/utils';

import PrintViewBranches from './branches';
import PrintViewDocumentNumber from './document-number';
import PrintViewFooter from './footer';
import PrintViewHeader from './header';
import PrintViewInfoGrid from './info-grid';
import PrintViewSampleDeliveryMeans from './sample-delivery-means';
import PrintViewSampleTable from './sample-table';
import PrintViewSection from './section';
import PrintViewTitle from './title';

export default function PrintView({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'application-root mx-auto p-8 bg-background shadow-lg border border-foreground text-sm font-sans min-h-[1414px]',
        className
      )}
    >
      {children}
    </div>
  );
}

// Attach sub-components
PrintView.Header = PrintViewHeader;
PrintView.Title = PrintViewTitle;
PrintView.Branches = PrintViewBranches;
PrintView.InfoGrid = PrintViewInfoGrid;
PrintView.Section = PrintViewSection;
PrintView.SampleDeliveryMeans = PrintViewSampleDeliveryMeans;
PrintView.SampleTable = PrintViewSampleTable;
PrintView.Footer = PrintViewFooter;
PrintView.DocumentNumber = PrintViewDocumentNumber;
