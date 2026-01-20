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
    <Card>
      <CardHeader>
        <CardTitle>Total Applications</CardTitle>
        <CardDescription>Total number of applications submitted.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className='text-2xl font-bold'>{formatValue}</p>
      </CardContent>
    </Card>
  );
}
