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

  return (
    <Card size='sm' className='flex flex-col max-h-full overflow-hidden'>
      <CardHeader className='shrink-0 pb-1'>
        <CardTitle className='text-sm font-medium'>Branches</CardTitle>
        <CardDescription className='text-sm text-muted-foreground'>
          Applications per branch
        </CardDescription>
      </CardHeader>

      <CardContent className='flex-1 min-h-0 overflow-auto pt-0'>
        <ChartContainer config={chartConfig} className='h-[180px] aspect-auto w-full'>
          <BarChart
            accessibilityLayer
            data={chartData}
            layout='vertical'
            margin={{ left: 0, right: 32, top: 0, bottom: 0 }}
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
