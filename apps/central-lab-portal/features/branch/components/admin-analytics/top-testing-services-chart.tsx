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

export interface TestingServiceData {
  name: string;
  value: number;
  percentage: number;
}

interface TopTestingServicesChartProps {
  data: TestingServiceData[];
  title?: string;
  description?: string;
}

const SERVICE_COLORS: Record<string, string> = {
  'Pesticide Residue': 'var(--chart-1)',
  Microbiological: 'var(--chart-2)',
  'Nutritional Analysis': 'var(--chart-3)',
  'Heavy Metals': 'var(--chart-4)',
  Other: 'var(--chart-5)',
};

// Fallback colors for dynamic service names
const FALLBACK_COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
];

export function TopTestingServicesChart({
  data,
  title = 'Top Testing Services',
  description = 'Distribution of testing services',
}: TopTestingServicesChartProps) {
  const chartConfig: ChartConfig = data.reduce(
    (acc, item, index) => ({
      ...acc,
      [item.name]: {
        label: item.name,
        color:
          SERVICE_COLORS[item.name] || FALLBACK_COLORS[index % FALLBACK_COLORS.length],
      },
    }),
    { value: { label: 'Tests' } } as ChartConfig
  );

  const total = data.reduce((sum, item) => sum + item.value, 0);

  const getColor = (name: string, index: number) =>
    SERVICE_COLORS[name] || FALLBACK_COLORS[index % FALLBACK_COLORS.length];

  return (
    <Card>
      <CardHeader className='pb-2'>
        <CardTitle className='text-base'>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className='pt-0'>
        <ChartContainer config={chartConfig} className='h-[220px]'>
          <ResponsiveContainer width='100%' height='100%'>
            <PieChart>
              <Pie
                data={data}
                cx='50%'
                cy='45%'
                innerRadius={45}
                outerRadius={70}
                paddingAngle={2}
                dataKey='value'
                nameKey='name'
                label={({ payload }) =>
                  `${(payload as TestingServiceData).percentage.toFixed(0)}%`
                }
                labelLine={false}
              >
                {data.map((entry, index) => (
                  <Cell key={entry.name} fill={getColor(entry.name, index)} />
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
                height={50}
                wrapperStyle={{ fontSize: '11px' }}
                formatter={(value) => {
                  const item = data.find((d) => d.name === value);
                  return `${value} (${item?.percentage.toFixed(0)}%)`;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
