'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

export interface BranchSamplesData {
  branch: string;
  samples: number;
  revenue?: number;
}

interface SamplesProcessedChartProps {
  data: BranchSamplesData[];
  title?: string;
  description?: string;
  showRevenue?: boolean;
}

const CHART_COLORS = {
  samples: 'var(--chart-1)',
  revenue: 'var(--chart-2)',
};

export function SamplesProcessedChart({
  data,
  title = 'Samples Processed',
  description = 'Number of samples processed by branch',
  showRevenue = true,
}: SamplesProcessedChartProps) {
  const chartConfig: ChartConfig = {
    samples: {
      label: 'Samples',
      color: CHART_COLORS.samples,
    },
    revenue: {
      label: 'Revenue',
      color: CHART_COLORS.revenue,
    },
  };

  // Sort data by samples count descending
  const sortedData = [...data].sort((a, b) => b.samples - a.samples);

  return (
    <Card>
      <CardHeader className='pb-2'>
        <CardTitle className='text-base'>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className='pt-0'>
        <ChartContainer config={chartConfig} className='h-[220px]'>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart
              data={sortedData}
              layout='vertical'
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray='3 3' horizontal={true} vertical={false} />
              <XAxis type='number' tickFormatter={(value) => value.toLocaleString()} />
              <YAxis
                type='category'
                dataKey='branch'
                width={80}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                content={
                  <ChartTooltipContent
                    formatter={(value, name) => {
                      if (name === 'revenue') {
                        return [`฿${Number(value).toLocaleString()}`, 'Revenue'];
                      }
                      return [Number(value).toLocaleString(), 'Samples'];
                    }}
                  />
                }
              />
              <Bar
                dataKey='samples'
                fill={CHART_COLORS.samples}
                radius={[0, 4, 4, 0]}
                barSize={20}
              >
                <LabelList
                  dataKey='samples'
                  position='right'
                  offset={8}
                  className='fill-foreground text-xs'
                />
              </Bar>
              {showRevenue && (
                <Bar
                  dataKey='revenue'
                  fill={CHART_COLORS.revenue}
                  radius={[0, 4, 4, 0]}
                  barSize={20}
                />
              )}
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
