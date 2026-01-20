import { FileText } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function TotalApplication({ value }: { value: number }) {
  const formatValue = new Intl.NumberFormat().format(value);

  return (
    <Card size='sm' className='flex flex-col max-h-full overflow-hidden'>
      <CardHeader className='shrink-0 pb-2'>
        <CardTitle>Total Applications</CardTitle>
        <CardDescription>Total number of applications submitted.</CardDescription>
      </CardHeader>
      <CardContent className='flex-1 flex items-center gap-3 pt-0'>
        <div className='p-2 bg-primary/10 rounded-lg'>
          <FileText className='h-6 w-6 text-primary' />
        </div>
        <p className='text-2xl font-bold'>{formatValue}</p>
      </CardContent>
    </Card>
  );
}
