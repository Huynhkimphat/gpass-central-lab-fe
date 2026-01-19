'use client';

import { Area, AreaChart, XAxis, YAxis } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const data = [
  {
    name: 'Jan',
    total: 86,
  },
  {
    name: 'Feb',
    total: 78,
  },
  {
    name: 'Mar',
    total: 120,
  },
  {
    name: 'Apr',
    total: 90,
  },
  {
    name: 'May',
    total: 140,
  },
  {
    name: 'Jun',
    total: 110,
  },
];

export function StatusChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Application Status</CardTitle>
        <CardDescription>Monthly trend of applications.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            total: {
              label: 'Total',
              color: 'hsl(var(--chart-1))',
            },
          }}
          className='h-[100px] w-full'
        >
          <AreaChart
            data={data}
            margin={{
              left: -10,
              right: -10,
              top: 10,
              bottom: -10,
            }}
          >
            <defs>
              <linearGradient id='colorTotal' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='var(--color-total)' stopOpacity={0.8} />
                <stop offset='95%' stopColor='var(--color-total)' stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <XAxis dataKey='name' hide />
            <YAxis hide />
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Area
              dataKey='total'
              type='monotone'
              strokeWidth={2}
              stroke='var(--color-total)'
              fill='url(#colorTotal)'
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
