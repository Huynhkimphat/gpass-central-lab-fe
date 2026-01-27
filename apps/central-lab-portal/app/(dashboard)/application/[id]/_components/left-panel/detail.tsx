import { AssigneeSelector } from '@/app/(dashboard)/application/[id]/_components/left-panel/assignee';
import { StatusConfig, getStatusConfig } from '@/app/(dashboard)/application/_lib/config';
import { ApplicationData } from '@/app/(dashboard)/application/_lib/type';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import useFormatDate from '@/hooks/use-format-date';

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

  // TODO: Remove this after demo 29/01
  // const statusInfo = getStatusConfig(application?.status);
  const statusInfo = {
    label: 'Processing',
    variant: 'default',
  } as StatusConfig;
  return (
    <Card size='sm'>
      <CardHeader>
        <CardTitle className='text-xl'>Application Details</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        <DetailList
          items={[
            { label: 'Application ID', value: application?.number },
            {
              label: 'Status',
              value: <Badge variant={statusInfo.variant}>{statusInfo?.label}</Badge>,
            },
            { label: 'Transaction ID', value: application?.paymentId },
            {
              label: 'Created By',
              value: application?.userCreated?.firstName,
            },
            {
              label: 'Created Date',
              value: application?.createdAt ? formatDate(application?.createdAt) : null,
            },
            {
              label: 'Assigned Technician',
              value: (
                <AssigneeSelector className='p-0 mt-2 mx-0 hover:bg-transparent group-hover:bg-transparent' />
              ),
            },
          ]}
        />
      </CardContent>
    </Card>
  );
}
