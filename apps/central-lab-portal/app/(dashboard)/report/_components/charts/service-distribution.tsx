'use client';

import { useState } from 'react';
import { Label, Pie, PieChart, Sector } from 'recharts';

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

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

import { ServiceDistributionItem } from '../../_lib/type';

const chartConfig = {
  value: { label: 'Tests' },
  'Durian Check': { label: 'Durian Check', color: 'var(--chart-1)' },
  Cadmium: { label: 'Cadmium', color: 'var(--chart-2)' },
  'Pesticide Fruits': { label: 'Pesticide Fruits', color: 'var(--chart-5)' },
} satisfies ChartConfig;

export function ServiceDistributionChart({ data }: { data: ServiceDistributionItem[] }) {
  const [activeItem, setActiveItem] = useState<ServiceDistributionItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card size='sm' className='flex flex-col'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-sm font-medium'>Service Distribution</CardTitle>
        <CardDescription>Breakdown by lab service category</CardDescription>
      </CardHeader>
      <CardContent className='pt-0'>
        <ChartContainer config={chartConfig} className='h-[220px] mx-auto aspect-auto'>
          <PieChart>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={data}
              dataKey='value'
              nameKey='name'
              innerRadius='55%'
              outerRadius='80%'
              cornerRadius='6'
              paddingAngle={5}
              strokeWidth={0}
              onMouseEnter={(_, index) => setActiveItem(data[index])}
              onMouseLeave={() => setActiveItem(null)}
              onClick={(segment) => {
                setActiveItem(segment.payload);
                setIsDialogOpen(true);
              }}
              activeShape={(props: {
                cx?: number;
                cy?: number;
                innerRadius?: number;
                outerRadius?: number;
                startAngle?: number;
                endAngle?: number;
                fill?: string;
              }) => {
                const { cx = 0, cy = 0, innerRadius = 0, outerRadius = 0, startAngle = 0, endAngle = 0, fill = 'var(--chart-1)' } = props;
                return (
                  <g style={{ cursor: 'pointer' }}>
                    <Sector
                      cx={cx}
                      cy={cy}
                      innerRadius={innerRadius}
                      outerRadius={outerRadius + 6}
                      startAngle={startAngle}
                      endAngle={endAngle}
                      fill={fill}
                      cornerRadius={6}
                    />
                  </g>
                );
              }}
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
                          className='fill-foreground text-2xl font-bold transition-all duration-300'
                        >
                          {total > 0 ? Math.round(((activeItem?.value || data[0].value) / total) * 100) : 0}%
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) + 12}
                          className='fill-muted-foreground text-[10px] uppercase tracking-wider font-semibold'
                        >
                          {activeItem?.name || data[0].name}
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className='sm:max-w-md'>
            <DialogHeader>
              <DialogTitle className='text-xl flex items-center gap-2'>
                <div 
                  className='size-3 rounded-full' 
                  style={{ backgroundColor: activeItem?.fill }} 
                />
                {activeItem?.name} Details
              </DialogTitle>
              <DialogDescription>
                Detailed breakdown for {activeItem?.name} across all branches.
              </DialogDescription>
            </DialogHeader>
            <div className='grid gap-4 py-4'>
              <div className='grid grid-cols-2 gap-4'>
                <div className='rounded-xl bg-muted/50 p-4 border border-border'>
                  <div className='text-xs text-muted-foreground font-medium mb-1'>Total Applications</div>
                  <div className='text-2xl font-semibold'>{activeItem?.value}</div>
                </div>
                <div className='rounded-xl bg-muted/50 p-4 border border-border'>
                  <div className='text-xs text-muted-foreground font-medium mb-1'>Market Share</div>
                  <div className='text-2xl font-semibold text-primary'>
                    {activeItem && total > 0 ? Math.round((activeItem.value / total) * 100) : 0}%
                  </div>
                </div>
              </div>
              
              <div className='space-y-3'>
                <h4 className='text-sm font-medium'>Performance Metrics</h4>
                <div className='space-y-2'>
                  <div className='flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors'>
                    <span className='text-sm text-muted-foreground'>Average Turnaround</span>
                    <span className='text-sm font-medium font-mono'>4.2 Days</span>
                  </div>
                  <div className='flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors'>
                    <span className='text-sm text-muted-foreground'>Compliance Rate</span>
                    <span className='text-sm font-medium font-mono text-emerald-600 dark:text-emerald-500'>98.4%</span>
                  </div>
                  <div className='flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors'>
                    <span className='text-sm text-muted-foreground'>Pending Queue</span>
                    <span className='text-sm font-medium font-mono'>12 Items</span>
                  </div>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
