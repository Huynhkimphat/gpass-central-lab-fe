'use client';

import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartConfig = {
  total: {
    label: 'Total',

    color: 'var(--chart-2)',
  },
} satisfies ChartConfig;

export function TotalBranchChart({ data }: { data: { name: string; total: number }[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Branches</CardTitle>

        <CardDescription>Applications per branch</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className='h-[100px] w-full' // Ensuring correct height
        >
          <BarChart
            accessibilityLayer
            data={data}
            layout='horizontal' // Changed to horizontal
            margin={{
              left: 0,

              right: 0,
            }}
          >
            <CartesianGrid horizontal={false} vertical={false} /> {/* Adjusted grid */}
            <YAxis
              dataKey='name'
              type='category'
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
              hide
            />
            <XAxis
              dataKey='total' // DataKey for numerical values
              type='number'
              hide // Hide XAxis for cleaner look
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator='line' />}
            />
            <Bar dataKey='total' fill='var(--color-total)' radius={4}>
              <LabelList
                dataKey='name'
                position='insideLeft'
                offset={8}
                className='fill-[--color-label]'
                fontSize={12}
              />

              <LabelList
                dataKey='total'
                position='right'
                offset={8}
                className='fill-foreground'
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
