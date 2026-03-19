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

import { CompletionRateItem } from '../../_lib/type';

const chartConfig = {
  count: { label: 'Applications' },
  Completed: { label: 'Completed', color: 'var(--chart-4)' },
  'In Progress': { label: 'In Progress', color: 'var(--chart-2)' },
  Canceled: { label: 'Canceled', color: 'var(--chart-5)' },
} satisfies ChartConfig;

export function CompletionRateChart({ data }: { data: CompletionRateItem[] }) {
  const total = data.reduce((sum, item) => sum + item.count, 0);
  const completionRate =
    total > 0
      ? Math.round(
          ((data.find((d) => d.status === 'Completed')?.count ?? 0) / total) * 100
        )
      : 0;

  return (
    <Card size='sm' className='flex flex-col'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-sm font-medium'>Completion Rate</CardTitle>
        <CardDescription>Breakdown by application outcome</CardDescription>
      </CardHeader>
      <CardContent className='pt-0'>
        <ChartContainer config={chartConfig} className='h-[220px] mx-auto aspect-auto'>
          <PieChart responsive>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={data}
              dataKey='count'
              nameKey='status'
              innerRadius='55%'
              outerRadius='85%'
              cornerRadius='40%'
              paddingAngle={4}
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
                          y={(viewBox.cy ?? 0) - 8}
                          className='fill-foreground text-2xl font-bold'
                        >
                          {completionRate}%
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) + 12}
                          className='fill-muted-foreground text-xs'
                        >
                          Completed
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
