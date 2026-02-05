import { IconHash } from '@tabler/icons-react';

import { AssigneeSelector } from '@/app/(dashboard)/application/[id]/_components/left-panel/assignee';
import { StatusConfig } from '@/app/(dashboard)/application/_lib/config';
import { ApplicationData } from '@/app/(dashboard)/application/_lib/type';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import useFormatDate from '@/hooks/use-format-date';
import { EMPTY_VALUE } from '@/lib/constants';

interface DetailListItem {
  label: string;
  value?: string | React.ReactNode;
}

const statusInfo = {
  label: 'Completed',
  variant: 'success',
} as StatusConfig;

function DetailList({ items }: { items: DetailListItem[] }) {
  return (
    <dl className='grid grid-cols-2 gap-x-4 gap-y-3'>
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

  return (
    <Card size='sm'>
      <CardHeader>
        <CardTitle className='text-lg inline-flex gap-1 items-center'>
          <IconHash className='size-4 text-muted-foreground' />
          Application Details
        </CardTitle>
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
              value: user?.firstName,
            },
            {
              label: 'Created Date',
              value: application?.createdAt ? formatDate(application?.createdAt) : null,
            },
            {
              label: 'Assigned Agent',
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
