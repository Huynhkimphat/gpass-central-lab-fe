'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

import { RevenueItem } from '../../_lib/type';

const chartConfig = {
  revenue: {
    label: 'Revenue (THB)',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig;

export function RevenueChart({ data }: { data: RevenueItem[] }) {
  return (
    <Card size='sm' className='flex flex-col'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-sm font-medium'>Revenue Trend</CardTitle>
        <CardDescription>Total revenue generated in the selected period</CardDescription>
      </CardHeader>
      <CardContent className='pt-0'>
        <ChartContainer config={chartConfig} className='h-[220px] w-full'>
          <BarChart data={data} margin={{ top: 20, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey='month'
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `฿${(value / 1000).toFixed(0)}k`}
            />
            <ChartTooltip
              cursor={{ fill: 'var(--muted)', opacity: 0.5 }}
              content={
                <ChartTooltipContent
                  formatter={(value) => `฿${(value as number).toLocaleString()}`}
                />
              }
            />
            <Bar
              dataKey='revenue'
              fill='var(--color-revenue)'
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
