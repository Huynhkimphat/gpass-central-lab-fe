'use client';

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { format, parseISO } from 'date-fns';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

import { RevenueData } from '../../type';

interface RevenueChartProps {
  data: RevenueData[];
  totalRevenue: number;
}

export function RevenueChart({ data, totalRevenue }: RevenueChartProps) {
  const chartConfig: ChartConfig = {
    amount: {
      label: 'Revenue',
      color: 'var(--chart-4)',
    },
  };

  const chartData = data.map((item) => ({
    date: format(parseISO(item.date), 'MMM dd'),
    amount: item.amount,
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Trend</CardTitle>
        <CardDescription>
          Total revenue: <span className='font-semibold'>฿{totalRevenue.toLocaleString()}</span>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-[300px]'>
          <ResponsiveContainer width='100%' height='100%'>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id='colorRevenue' x1='0' y1='0' x2='0' y2='1'>
                  <stop offset='5%' stopColor='var(--chart-4)' stopOpacity={0.8} />
                  <stop offset='95%' stopColor='var(--chart-4)' stopOpacity={0.1} />
                </linearGradient>
              </defs>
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
                tickFormatter={(value) => `฿${(value / 1000).toFixed(0)}K`}
              />
              <Tooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) => [`฿${Number(value).toLocaleString()}`, 'Revenue']}
                  />
                }
              />
              <Area
                type='monotone'
                dataKey='amount'
                stroke='var(--chart-4)'
                fillOpacity={1}
                fill='url(#colorRevenue)'
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
