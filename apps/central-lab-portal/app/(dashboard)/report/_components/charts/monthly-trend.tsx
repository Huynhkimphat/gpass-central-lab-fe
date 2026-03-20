'use client';

import { Area, Bar, CartesianGrid, ComposedChart, XAxis, YAxis } from 'recharts';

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
        <CardTitle className='text-sm font-medium'>Submission vs. Completion</CardTitle>
        <CardDescription>Visualizing output velocity and potential backlog</CardDescription>
      </CardHeader>
      <CardContent className='pt-0'>
        <ChartContainer config={chartConfig} className='h-[220px] w-full'>
          <ComposedChart 
            data={data} 
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
            syncId='report-charts'
          >
            <defs>
              <linearGradient id='submitted-gradient' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='var(--chart-1)' stopOpacity={0.2} />
                <stop offset='95%' stopColor='var(--chart-1)' stopOpacity={0} />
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
            <Bar
              dataKey='completed'
              fill='var(--chart-4)'
              radius={[4, 4, 0, 0]}
              barSize={20}
            />
            <ChartLegend content={<ChartLegendContent payload={[]} />} />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
