'use client';

import { Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { format, parseISO } from 'date-fns';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

import { ApplicationTrendData } from '../../type';

interface ProcessingTimeChartProps {
  data: ApplicationTrendData[];
  avgProcessingTime: number;
}

export function ProcessingTimeChart({ data, avgProcessingTime }: ProcessingTimeChartProps) {
  const chartConfig: ChartConfig = {
    processingTime: {
      label: 'Processing Time',
      color: 'var(--chart-2)',
    },
  };

  // Simulate processing time data based on trend
  const chartData = data.map((item) => {
    const variance = (Math.random() - 0.5) * 20;
    return {
      date: format(parseISO(item.date), 'MMM dd'),
      processingTime: Math.max(12, avgProcessingTime + variance),
    };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Processing Time Trend</CardTitle>
        <CardDescription>
          Average processing time: <span className='font-semibold'>{avgProcessingTime.toFixed(1)} hours</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-[300px]'>
          <ResponsiveContainer width='100%' height='100%'>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray='3 3' />
              <XAxis
                dataKey='date'
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}h`}
              />
              <Tooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) => [`${Number(value).toFixed(1)} hours`, 'Processing Time']}
                  />
                }
              />
              <Line
                type='monotone'
                dataKey='processingTime'
                stroke='var(--chart-2)'
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
