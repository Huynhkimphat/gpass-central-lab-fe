'use client';

import { useState } from 'react';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

import { EnhancedBranchStats } from '../../type';

interface EnhancedComparisonChartProps {
  branches: EnhancedBranchStats[];
}

type MetricType = 'applications' | 'revenue' | 'processingTime' | 'completionRate';

const METRIC_CONFIGS: Record<
  MetricType,
  {
    label: string;
    dataKey: keyof EnhancedBranchStats;
    formatter: (value: number) => string;
  }
> = {
  applications: {
    label: 'Total Applications',
    dataKey: 'totalApplications',
    formatter: (value) => value.toLocaleString(),
  },
  revenue: {
    label: 'Total Revenue',
    dataKey: 'totalRevenue',
    formatter: (value) => `฿${(value / 1000).toFixed(0)}K`,
  },
  processingTime: {
    label: 'Avg Processing Time (hours)',
    dataKey: 'avgProcessingTime',
    formatter: (value) => `${value.toFixed(1)}h`,
  },
  completionRate: {
    label: 'Completion Rate (%)',
    dataKey: 'completionRate',
    formatter: (value) => `${value.toFixed(1)}%`,
  },
};

export function EnhancedComparisonChart({ branches }: EnhancedComparisonChartProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricType>('applications');

  const chartConfig: ChartConfig = {
    value: {
      label: METRIC_CONFIGS[selectedMetric].label,
      color: 'var(--chart-1)',
    },
  };

  const chartData = branches.map((branch) => ({
    branch: branch.branchLabel,
    value: branch[METRIC_CONFIGS[selectedMetric].dataKey] as number,
  }));

  return (
    <Card>
      <CardHeader>
        <div className='flex items-start justify-between'>
          <div>
            <CardTitle>Branch Comparison</CardTitle>
            <CardDescription>Compare performance metrics across all branches</CardDescription>
          </div>
          <div className='flex gap-2'>
            {(Object.keys(METRIC_CONFIGS) as MetricType[]).map((metric) => (
              <Button
                key={metric}
                variant={selectedMetric === metric ? 'default' : 'outline'}
                size='sm'
                onClick={() => setSelectedMetric(metric)}
                className='text-xs'
              >
                {METRIC_CONFIGS[metric].label.split(' ')[0]}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-[400px]'>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart data={chartData} layout='vertical' margin={{ left: 100 }}>
              <CartesianGrid strokeDasharray='3 3' horizontal={false} />
              <XAxis type='number' />
              <YAxis dataKey='branch' type='category' width={90} />
              <Tooltip
                content={
                  <ChartTooltipContent
                    formatter={(value) => [
                      METRIC_CONFIGS[selectedMetric].formatter(Number(value)),
                      METRIC_CONFIGS[selectedMetric].label,
                    ]}
                  />
                }
              />
              <Legend />
              <Bar
                dataKey='value'
                fill='var(--chart-1)'
                radius={[0, 4, 4, 0]}
                name={METRIC_CONFIGS[selectedMetric].label}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
