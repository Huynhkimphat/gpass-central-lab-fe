'use client';

import { Bar, BarChart, CartesianGrid, LabelList, XAxis, YAxis } from 'recharts';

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

export interface BranchChartData {
  name: string;
  total: number;
}

// Placeholder branches to fill chart when real data is sparse
const PLACEHOLDER_BRANCHES: BranchChartData[] = [
  { name: 'Bangkok', total: 0 },
  { name: 'Chiang Mai', total: 0 },
  { name: 'Phuket', total: 0 },
  { name: 'Khon Kaen', total: 0 },
  { name: 'Hat Yai', total: 0 },
];

const MIN_BRANCHES_TO_DISPLAY = 5;

const chartConfig = {
  total: {
    label: 'Total Applications',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig;

/**
 * Merge real data with placeholder branches
 * - Real branches take priority
 * - Fill remaining slots with placeholders (with 0 count)
 */
function getChartData(realData: BranchChartData[]): BranchChartData[] {
  if (realData.length >= MIN_BRANCHES_TO_DISPLAY) {
    return realData;
  }

  const realBranchNames = new Set(realData.map((d) => d.name));
  const placeholdersNeeded = MIN_BRANCHES_TO_DISPLAY - realData.length;

  const fillerBranches = PLACEHOLDER_BRANCHES.filter(
    (p) => !realBranchNames.has(p.name)
  ).slice(0, placeholdersNeeded);

  return [...realData, ...fillerBranches];
}

export function TotalBranchChart({ data }: { data: BranchChartData[] }) {
  const chartData = getChartData(data);
  // Fixed height for consistent display
  const chartHeight = Math.max(150, chartData.length * 40);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Branches</CardTitle>
        <CardDescription>Applications per branch</CardDescription>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          style={{ height: `${chartHeight}px`, width: '100%' }}
        >
          <BarChart
            accessibilityLayer
            data={chartData}
            layout='vertical'
            margin={{ left: 0, right: 40 }}
          >
            <CartesianGrid horizontal={false} vertical={false} />
            <YAxis
              dataKey='name'
              type='category'
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              width={90}
              tick={{ fontSize: 12 }}
            />
            <XAxis dataKey='total' type='number' hide />
            <ChartTooltip
              cursor={{ fill: 'var(--muted)', opacity: 0.1 }}
              content={<ChartTooltipContent indicator='line' />}
            />
            <Bar dataKey='total' fill='var(--color-total)' radius={4}>
              <LabelList
                dataKey='total'
                position='right'
                offset={8}
                className='fill-foreground'
                fontSize={12}
                formatter={(value) => Number(value).toLocaleString()}
              />
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
