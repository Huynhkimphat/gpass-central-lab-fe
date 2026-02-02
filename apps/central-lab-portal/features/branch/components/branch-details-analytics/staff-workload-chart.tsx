'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

import { StaffWorkload } from '../../type';

interface StaffWorkloadChartProps {
  data: StaffWorkload[];
  averageWorkload: number;
}

export function StaffWorkloadChart({ data, averageWorkload }: StaffWorkloadChartProps) {
  const chartConfig: ChartConfig = {
    applicationCount: {
      label: 'Applications',
      color: 'var(--chart-1)',
    },
  };

  const chartData = data.map((item) => ({
    name: item.staffName,
    applications: item.applicationCount,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Staff Workload</CardTitle>
        <CardDescription>
          Applications per staff member (Avg: {averageWorkload.toFixed(0)})
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-[300px]'>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray='3 3' />
              <XAxis
                dataKey='name'
                tick={{ fontSize: 10 }}
                angle={-45}
                textAnchor='end'
                height={80}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) => [value, 'Applications']}
                  />
                }
              />
              <ReferenceLine
                y={averageWorkload}
                stroke='var(--color-muted-foreground)'
                strokeDasharray='3 3'
                label={{ value: 'Average', position: 'right' }}
              />
              <Bar dataKey='applications' fill='var(--chart-1)' radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
