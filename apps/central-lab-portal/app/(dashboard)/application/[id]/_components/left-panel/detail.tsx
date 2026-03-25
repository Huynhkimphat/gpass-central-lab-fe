import { IconHash } from '@tabler/icons-react';

import { AssigneeSelector } from '@/app/(dashboard)/application/[id]/_components/left-panel/assignee';
import { PaymentDetail } from '@/app/(dashboard)/application/[id]/_components/right-panel/timeline-details/payment-detail';
import { getStatusConfig } from '@/app/(dashboard)/application/_lib/config';
import { ApplicationData } from '@/app/(dashboard)/application/_lib/type';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import useFormatDate from '@/hooks/use-format-date';
import { EMPTY_VALUE } from '@/lib/constants';

interface DetailListItem {
  label: string;
  value?: string | React.ReactNode;
}

function DetailList({ items }: { items: DetailListItem[] }) {
  return (
    <dl className='space-y-3'>
      {items.map((item) => (
        <div key={item.label}>
          <dt className='text-sm text-muted-foreground'>{item.label}</dt>
          <dd className='text-sm font-medium mt-0.5'>{item.value || EMPTY_VALUE}</dd>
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

  const user = application?.userCreated?.data;
  const statusInfo = getStatusConfig(application?.status);

  return (
    <Card size='sm'>
      <CardHeader>
        <CardTitle className='text-lg inline-flex gap-1 items-center'>
          <IconHash className='size-4 text-muted-foreground' />
          Application Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {/* Column 1 */}
          <DetailList
            items={[
              { label: 'Application ID', value: application?.number },
              { label: 'Transaction ID', value: application?.paymentId },
              {
                label: 'Created Date',
                value: application?.createdAt ? formatDate(application?.createdAt) : null,
              },
            ]}
          />

          {/* Column 2 */}
          <DetailList
            items={[
              {
                label: 'Status',
                value: <Badge variant={statusInfo.variant}>{statusInfo?.label}</Badge>,
              },
              {
                label: 'Created By',
                value: application?.content?.step4SummaryAndSubmit?.sendBy,
              },
              {
                label: 'Assigned Agent',
                value: (
                  <AssigneeSelector className='p-0 mt-2 mx-0 hover:bg-transparent group-hover:bg-transparent' />
                ),
              },
            ]}
          />

          {/* Column 3 - Payment Information */}
          <div className='md:border-l md:pl-6'>
            <PaymentDetail application={application} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
