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
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

import { AppStatusConfig } from '../../_lib/config';
import { ApplicationStatus } from '../../_lib/type';

export interface StatusChartData {
  status: ApplicationStatus;
  count: number;
}

const chartConfig = {
  count: {
    label: 'Applications',
  },
  [ApplicationStatus.NEW]: {
    label: AppStatusConfig[ApplicationStatus.NEW],
    color: 'var(--chart-1)',
  },
  [ApplicationStatus.WAITING]: {
    label: AppStatusConfig[ApplicationStatus.WAITING],
    color: 'var(--chart-2)',
  },
  [ApplicationStatus.PROCESSING]: {
    label: AppStatusConfig[ApplicationStatus.PROCESSING],
    color: 'var(--chart-3)',
  },
  [ApplicationStatus.COMPLETED]: {
    label: AppStatusConfig[ApplicationStatus.COMPLETED],
    color: 'var(--chart-4)',
  },
  [ApplicationStatus.CANCELED]: {
    label: AppStatusConfig[ApplicationStatus.CANCELED],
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
        <CardTitle className='text-xl'>Status Distribution</CardTitle>
        <CardDescription>Applications by status</CardDescription>
      </CardHeader>
      <CardContent className='flex-1 min-h-0 pt-0 pb-1'>
        <ChartContainer
          config={chartConfig}
          className='mx-auto aspect-square h-full max-h-[180px]'
        >
          <PieChart>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey='count'
              nameKey='status'
              innerRadius={35}
              outerRadius={55}
              strokeWidth={2}
              cx='50%'
              cy='50%'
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
                          dy='-1.4em'
                          className='fill-foreground text-xl font-bold'
                        >
                          {total.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          dy='-1em'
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
            <ChartLegend
              content={
                <ChartLegendContent
                  nameKey='status'
                  payload={[]}
                  verticalAlign='bottom'
                />
              }
              className='-translate-y-2 flex-wrap gap-2 *:justify-center'
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
