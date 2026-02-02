'use client';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from 'recharts';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { cn } from '@/lib/utils';
import { formatNumber } from '@/utils/number';

const chartConfig = {
  applications: {
    label: 'Applications',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig;

export function TotalApplication({
  thisMonth,
  lastMonth,
}: {
  thisMonth: number;
  lastMonth: number;
}) {
  'use memo';

  const chartData = [
    { month: 'Previous Month', applications: lastMonth },
    { month: 'Current Month', applications: thisMonth },
  ];

  const isIncrease = thisMonth > lastMonth;

  return (
    <Card>
      <CardHeader className='flex  items-start justify-between'>
        <CardTitle className='text-xl'>Total Applications</CardTitle>
        <span className='font-medium'>
          <span
            className={cn(
              'text-xl font-bold flex items-center gap-2 justify-end',
              isIncrease ? 'text-green-500' : 'text-red-500'
            )}
          >
            {isIncrease ? (
              <TrendingUp className='size-6' />
            ) : (
              <TrendingDown className='size-6' />
            )}
            {formatNumber(thisMonth)}
          </span>
          from last month
        </span>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-[180px] mx-auto aspect-auto'>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 25,
              right: 0,
              left: 0,
              bottom: 5,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis dataKey='month' tickLine={false} tickMargin={10} axisLine={false} />
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />

            <Bar dataKey='applications' fill='var(--color-applications)' radius={8}>
              <LabelList
                position='top'
                offset={12}
                className='fill-foreground'
                fontSize={18}
                fontWeight='bold'
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
