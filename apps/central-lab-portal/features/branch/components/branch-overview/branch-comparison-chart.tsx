'use client';

import { Bar, BarChart, CartesianGrid, LabelList, Legend, XAxis, YAxis } from 'recharts';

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
import { Skeleton } from '@/components/ui/skeleton';

import type { BranchOverviewData } from '../../type';

const chartConfig = {
  thisMonth: {
    label: 'This Month',
    color: 'var(--chart-1)',
  },
  lastMonth: {
    label: 'Last Month',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig;

interface BranchComparisonChartProps {
  data: BranchOverviewData;
}

export function BranchComparisonChart({ data }: BranchComparisonChartProps) {
  'use memo';
  const chartData = data.branches.map((branch) => ({
    name: branch.branchLabel,
    thisMonth: branch.thisMonthApplications,
    lastMonth: branch.lastMonthApplications,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Branch Comparison</CardTitle>
        <CardDescription>
          Applications per branch - This Month vs Last Month
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-[180px] aspect-auto w-full'>
          <BarChart
            accessibilityLayer
            data={chartData}
            layout='vertical'
            margin={{ left: 0, right: 40, top: 0, bottom: 0 }}
          >
            <CartesianGrid horizontal={false} vertical={false} />
            <YAxis
              dataKey='name'
              type='category'
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              width={100}
              tick={{ fontSize: 12 }}
            />
            <XAxis type='number' hide />
            <ChartTooltip
              cursor={{ fill: 'var(--muted)', opacity: 0.1 }}
              content={<ChartTooltipContent />}
            />
            <Legend
              verticalAlign='bottom'
              formatter={(value) =>
                chartConfig[value as keyof typeof chartConfig]?.label || value
              }
            />
            <Bar dataKey='thisMonth' fill='var(--color-thisMonth)' radius={4}>
              <LabelList
                dataKey='thisMonth'
                position='right'
                offset={8}
                className='fill-foreground'
                fontSize={12}
              />
            </Bar>
            <Bar dataKey='lastMonth' fill='var(--color-lastMonth)' radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export function BranchComparisonChartSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className='h-6 w-48' />
        <Skeleton className='h-4 w-64' />
      </CardHeader>
      <CardContent>
        <Skeleton className='h-[300px] w-full' />
      </CardContent>
    </Card>
  );
}
