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

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

import { EnhancedBranchStats } from '../../type';

interface EnhancedComparisonChartProps {
  branches: EnhancedBranchStats[];
}

type MetricType = 'applications' | 'revenue' | 'processingTime' | 'completionRate';

const METRIC_CONFIGS: Record<
  MetricType,
  {
    label: string;
    shortLabel: string;
    dataKey: keyof EnhancedBranchStats;
    formatter: (value: number) => string;
  }
> = {
  applications: {
    label: 'Total Applications',
    shortLabel: 'Applications',
    dataKey: 'totalApplications',
    formatter: (value) => value.toLocaleString(),
  },
  revenue: {
    label: 'Total Revenue',
    shortLabel: 'Revenue',
    dataKey: 'totalRevenue',
    formatter: (value) => `฿${(value / 1000).toFixed(0)}K`,
  },
  processingTime: {
    label: 'Avg Processing Time (hours)',
    shortLabel: 'Process Time',
    dataKey: 'avgProcessingTime',
    formatter: (value) => `${value.toFixed(1)}h`,
  },
  completionRate: {
    label: 'Completion Rate (%)',
    shortLabel: 'Completion',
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
        <div className='flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between'>
          <div>
            <CardTitle>Branch Comparison</CardTitle>
            <CardDescription>
              Compare performance metrics across all branches
            </CardDescription>
          </div>
          <Tabs
            value={selectedMetric}
            onValueChange={(value) => setSelectedMetric(value as MetricType)}
            className='w-full sm:w-auto'
          >
            <TabsList className='grid w-full grid-cols-2 sm:flex sm:w-auto'>
              {(Object.keys(METRIC_CONFIGS) as MetricType[]).map((metric) => (
                <TabsTrigger key={metric} value={metric} className='text-xs sm:text-sm'>
                  <span className='sm:hidden'>{METRIC_CONFIGS[metric].shortLabel}</span>
                  <span className='hidden sm:inline'>{METRIC_CONFIGS[metric].label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-75 sm:h-100'>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart
              data={chartData}
              layout='vertical'
              margin={{
                left: 20,
                right: 10,
                top: 10,
                bottom: 10,
              }}
            >
              <CartesianGrid strokeDasharray='3 3' horizontal={false} />
              <XAxis type='number' />
              <YAxis
                dataKey='branch'
                type='category'
                width={70}
                tick={{ fontSize: 12 }}
                className='sm:text-sm'
              />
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
              <Legend wrapperStyle={{ fontSize: '12px' }} />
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
