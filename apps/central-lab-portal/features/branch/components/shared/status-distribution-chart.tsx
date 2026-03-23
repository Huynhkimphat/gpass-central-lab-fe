'use client';

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChartConfig, ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

import { StatusDistribution } from '../../type';

interface StatusDistributionChartProps {
  data: StatusDistribution[];
  title?: string;
  description?: string;
}

const STATUS_COLORS: Record<string, string> = {
  waiting_for_payment: 'var(--chart-2)',
  sample_received: 'var(--chart-4)',
  completed: 'var(--chart-3)',
  pending: 'var(--chart-5)',
  processing: 'var(--chart-1)',
  rejected: 'var(--color-destructive)',
  cancelled: 'var(--color-muted)',
};

const STATUS_LABELS: Record<string, string> = {
  waiting_for_payment: 'Waiting for payment',
  sample_received: 'Sample received',
  completed: 'Completed',
  pending: 'Pending',
  processing: 'Processing',
  rejected: 'Rejected',
  cancelled: 'Cancelled',
};

export function StatusDistributionChart({
  data,
  title = 'Application Status Distribution',
  description = 'Breakdown of applications by status',
}: StatusDistributionChartProps) {
  const chartConfig: ChartConfig = {
    count: {
      label: 'Applications',
    },
    completed: {
      label: 'Completed',
      color: STATUS_COLORS.completed,
    },
    pending: {
      label: 'Pending',
      color: STATUS_COLORS.pending,
    },
    processing: {
      label: 'Processing',
      color: STATUS_COLORS.processing,
    },
    rejected: {
      label: 'Rejected',
      color: STATUS_COLORS.rejected,
    },
    cancelled: {
      label: 'Cancelled',
      color: STATUS_COLORS.cancelled,
    },
    waiting_for_payment: {
      label: 'Waiting for payment',
      color: STATUS_COLORS.waiting_for_payment,
    },
    sample_received: {
      label: 'Sample received',
      color: STATUS_COLORS.sample_received,
    },
  };

  const chartData = data.map((item) => ({
    name: STATUS_LABELS[item.status] || item.status,
    value: item.count,
    percentage: item.percentage,
    status: item.status,
  }));

  const total = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className='h-[300px]'>
          <ResponsiveContainer width='100%' height='100%'>
            <PieChart>
              <Pie
                data={chartData}
                cx='50%'
                cy='50%'
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
                dataKey='value'
                label={({ payload }) =>
                  `${(payload as { percentage: number }).percentage.toFixed(1)}%`
                }
                labelLine={false}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.status} fill={STATUS_COLORS[entry.status]} />
                ))}
              </Pie>
              <Tooltip
                content={
                  <ChartTooltipContent
                    formatter={(value, name) => [
                      `${value} (${((Number(value) / total) * 100).toFixed(1)}%)`,
                      name,
                    ]}
                  />
                }
              />
              <Legend
                verticalAlign='bottom'
                height={36}
                formatter={(value, entry: any) => {
                  const item = chartData.find((d) => d.name === value);
                  return `${value}: ${item?.value || 0}`;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
