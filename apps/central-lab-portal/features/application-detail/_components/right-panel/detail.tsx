import { Send } from 'lucide-react';

import DownloadPdfButton from '@/components/application-detail/download-pdf-button';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getStatusConfig } from '@/features/application/config';
import { ApplicationData } from '@/features/application/type';
import useFormatDate from '@/hooks/use-format-date';
import { ApplicationDetailResponse } from '@/types/application';

const DEFAULT_VALUE = '--';

interface DetailListItem {
  label: string;
  value?: string | React.ReactNode;
}

function DetailList({ items }: { items: DetailListItem[] }) {
  return (
    <dl className='grid grid-cols-2 gap-x-4 gap-y-3'>
      {items.map((item) => (
        <div key={item.label}>
          <dt className='text-sm text-muted-foreground'>{item.label}</dt>
          <dd className='text-sm font-medium mt-0.5'>{item.value || DEFAULT_VALUE}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function ApplicationDetailView({
  application,
}: {
  application: ApplicationData;
}) {
  const { formatDate } = useFormatDate();

  const handleSubmitTestResult = () => {
    // TODO: Implement submit test result logic
    console.log('Submit test result for application:', application.id);
  };

  const statusInfo = getStatusConfig(application?.status);

  return (
    <Card size='sm'>
      <CardHeader className='pb-3'>
        <CardTitle>Application Details</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        <DetailList
          items={[
            { label: 'Application ID', value: application?.number },
            {
              label: 'Status',
              value: <Badge variant={statusInfo.variant}>{statusInfo?.label}</Badge>,
            },
            { label: 'Payment ID', value: application?.paymentId },
            {
              label: 'Created By',
              value: application?.userCreated?.firstName,
            },
            {
              label: 'Created Date',
              value: application?.createdAt ? formatDate(application?.createdAt) : null,
            },
          ]}
        />

        {/* Action Buttons */}
        <div className='flex gap-2 pt-2'>
          <DownloadPdfButton className='flex-1' />
          <Button onClick={handleSubmitTestResult} className='flex-1' size='sm'>
            <Send className='h-4 w-4' />
            Submit Result
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
