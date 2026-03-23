'use client';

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
  [ApplicationStatus.WAITING_FOR_PAYMENT]: {
    label: AppStatusConfig[ApplicationStatus.WAITING_FOR_PAYMENT],
    color: 'var(--chart-1)',
  },
  [ApplicationStatus.PAYMENT_SUBMITTED]: {
    label: AppStatusConfig[ApplicationStatus.PAYMENT_SUBMITTED],
    color: 'var(--chart-2)',
  },
  [ApplicationStatus.PAYMENT_REJECTED]: {
    label: AppStatusConfig[ApplicationStatus.PAYMENT_REJECTED],
    color: 'var(--chart-5)',
  },
  [ApplicationStatus.NEW]: {
    label: AppStatusConfig[ApplicationStatus.NEW],
    color: 'var(--chart-3)',
  },
  [ApplicationStatus.WAITING_FOR_SAMPLE]: {
    label: AppStatusConfig[ApplicationStatus.WAITING_FOR_SAMPLE],
    color: 'var(--chart-4)',
  },
  [ApplicationStatus.SAMPLE_RECEIVED]: {
    label: AppStatusConfig[ApplicationStatus.SAMPLE_RECEIVED],
    color: 'var(--chart-2)',
  },
  [ApplicationStatus.COMPLETED]: {
    label: AppStatusConfig[ApplicationStatus.COMPLETED],
    color: 'var(--chart-2)',
  },
  [ApplicationStatus.CANCELED]: {
    label: AppStatusConfig[ApplicationStatus.CANCELED],
    color: 'var(--chart-5)',
  },
} satisfies ChartConfig;

export function StatusChart({ data }: { data: StatusChartData[] }) {
  'use memo';
  const total = data.reduce((sum, item) => sum + item.count, 0);

  const chartData = data.map((item) => ({
    status: item.status,
    count: item.count,
    fill: `var(--color-${item.status})`,
  }));

  return (
    <Card size='sm' className='flex flex-col max-h-full overflow-hidden'>
      <CardHeader className='shrink-0 pb-1'>
        <CardTitle className='text-sm font-medium'>Status Distribution</CardTitle>
        <CardDescription className='text-sm text-muted-foreground'>
          Applications by status
        </CardDescription>
      </CardHeader>
      <CardContent className='flex-1 min-h-0 pt-0 pb-1'>
        <ChartContainer config={chartConfig} className='mx-auto aspect-auto h-[180px]'>
          <PieChart
            style={{
              aspectRatio: 1,
            }}
            responsive
          >
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey='count'
              nameKey='status'
              innerRadius='65%'
              outerRadius='100%'
              cornerRadius='50%'
              paddingAngle={5}
              strokeWidth={2}
              isAnimationActive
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
