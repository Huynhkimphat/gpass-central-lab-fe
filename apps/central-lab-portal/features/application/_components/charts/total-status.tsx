'use client';

import * as React from 'react';

import { Label, Pie, PieChart } from 'recharts';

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

import { ApplicationStatus } from '../../type';

export interface StatusChartData {
  status: ApplicationStatus;
  count: number;
}

const STATUS_LABELS: Record<ApplicationStatus, string> = {
  [ApplicationStatus.NEW]: 'New',
  [ApplicationStatus.WAITING]: 'Waiting',
  [ApplicationStatus.PROCESSING]: 'Processing',
  [ApplicationStatus.COMPLETED]: 'Completed',
  [ApplicationStatus.CANCELLED]: 'Cancelled',
};

const chartConfig = {
  count: {
    label: 'Applications',
  },
  [ApplicationStatus.NEW]: {
    label: STATUS_LABELS[ApplicationStatus.NEW],
    color: 'var(--chart-1)',
  },
  [ApplicationStatus.WAITING]: {
    label: STATUS_LABELS[ApplicationStatus.WAITING],
    color: 'var(--chart-2)',
  },
  [ApplicationStatus.PROCESSING]: {
    label: STATUS_LABELS[ApplicationStatus.PROCESSING],
    color: 'var(--chart-3)',
  },
  [ApplicationStatus.COMPLETED]: {
    label: STATUS_LABELS[ApplicationStatus.COMPLETED],
    color: 'var(--chart-4)',
  },
  [ApplicationStatus.CANCELLED]: {
    label: STATUS_LABELS[ApplicationStatus.CANCELLED],
    color: 'var(--chart-5)',
  },
} satisfies ChartConfig;

export function StatusChart({ data }: { data: StatusChartData[] }) {
  const total = React.useMemo(
    () => data.reduce((sum, item) => sum + item.count, 0),
    [data]
  );

  const chartData = data.map((item) => ({
    status: item.status,
    count: item.count,
    fill: `var(--color-${item.status})`,
  }));

  return (
    <Card size='sm' className='flex flex-col max-h-full overflow-hidden'>
      <CardHeader className='shrink-0 pb-1'>
        <CardTitle>Status Distribution</CardTitle>
        <CardDescription>Applications by status</CardDescription>
      </CardHeader>
      <CardContent className='flex-1 min-h-0 pt-0 pb-1'>
        <ChartContainer
          config={chartConfig}
          className='mx-auto aspect-square h-full max-h-[150px]'
        >
          <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey='count'
              nameKey='status'
              innerRadius={35}
              outerRadius={55}
              strokeWidth={2}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor='middle'
                        dominantBaseline='middle'
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className='fill-foreground text-xl font-bold'
                        >
                          {total.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 16}
                          className='fill-muted-foreground text-xs'
                        >
                          Total
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
