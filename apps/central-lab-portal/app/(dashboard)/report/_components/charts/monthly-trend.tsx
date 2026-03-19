'use client';

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts';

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
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

import { MonthlyTrendPoint } from '../../_lib/type';

const chartConfig = {
  submitted: {
    label: 'Submitted',
    color: 'var(--chart-1)',
  },
  completed: {
    label: 'Completed',
    color: 'var(--chart-4)',
  },
} satisfies ChartConfig;

export function MonthlyTrendChart({ data }: { data: MonthlyTrendPoint[] }) {
  return (
    <Card size='sm' className='flex flex-col'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-sm font-medium'>Monthly Trend</CardTitle>
        <CardDescription>Applications submitted vs. completed per month</CardDescription>
      </CardHeader>
      <CardContent className='pt-0'>
        <ChartContainer config={chartConfig} className='h-[220px] w-full'>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id='submitted-gradient' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='var(--chart-1)' stopOpacity={0.3} />
                <stop offset='95%' stopColor='var(--chart-1)' stopOpacity={0} />
              </linearGradient>
              <linearGradient id='completed-gradient' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='var(--chart-4)' stopOpacity={0.3} />
                <stop offset='95%' stopColor='var(--chart-4)' stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray='3 3' vertical={false} />
            <XAxis
              dataKey='month'
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tick={{ fontSize: 11 }}
            />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11 }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              type='monotone'
              dataKey='submitted'
              stroke='var(--chart-1)'
              strokeWidth={2}
              fill='url(#submitted-gradient)'
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Area
              type='monotone'
              dataKey='completed'
              stroke='var(--chart-4)'
              strokeWidth={2}
              fill='url(#completed-gradient)'
              dot={false}
              activeDot={{ r: 4 }}
            />
            <ChartLegend content={<ChartLegendContent payload={[]} />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
