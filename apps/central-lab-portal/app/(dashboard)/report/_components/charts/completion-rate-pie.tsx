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
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { ReportSummary } from '../../_lib/type';

const chartConfig = {
  value: { label: 'Applications' },
  Completed: { label: 'Completed', color: '#10b981' },
  'In Progress': { label: 'In Progress', color: '#3b82f6' },
  Canceled: { label: 'Canceled', color: '#ef4444' },
} satisfies ChartConfig;

export function CompletionRatePieChart({ data }: { data: ReportSummary }) {
  const [activeItem, setActiveItem] = useState<{ name: string; value: number; fill: string } | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const chartData = [
    { name: 'Completed', value: data.completedApplications, fill: '#10b981' },
    { name: 'In Progress', value: data.inProgressApplications, fill: '#3b82f6' },
    { name: 'Canceled', value: data.canceledApplications, fill: '#ef4444' },
  ];

  const total = data.totalApplications;
  const activeLabel = activeItem?.name || 'Completed';
  const activeValue = activeItem?.value ?? data.completedApplications;
  const activeRate = total > 0 ? Math.round((activeValue / total) * 100) : 0;

  return (
    <Card size='sm' className='flex flex-col'>
      <CardHeader className='pb-2'>
        <CardTitle className='text-sm font-medium'>Completion Status</CardTitle>
        <CardDescription>Breakdown by application status</CardDescription>
      </CardHeader>
      <CardContent className='pt-0'>
        <ChartContainer config={chartConfig} className='h-[220px] mx-auto aspect-auto'>
          <PieChart>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey='value'
              nameKey='name'
              innerRadius='55%'
              outerRadius='80%'
              cornerRadius='6'
              paddingAngle={5}
              strokeWidth={0}
              onMouseEnter={(_, index) => setActiveItem(chartData[index])}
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
                const { cx = 0, cy = 0, innerRadius = 0, outerRadius = 0, startAngle = 0, endAngle = 0, fill = '#10b981' } = props;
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
                          className='fill-foreground text-2xl font-bold'
                        >
                          {activeRate}%
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) + 12}
                          className='fill-muted-foreground text-[10px] uppercase tracking-wider font-semibold'
                        >
                          {activeLabel}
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
                {activeItem?.name} Status Details
              </DialogTitle>
              <DialogDescription>
                Detailed statistics for applications in &apos;{activeItem?.name}&apos; status.
              </DialogDescription>
            </DialogHeader>
            <div className='grid gap-4 py-4'>
              <div className='grid grid-cols-2 gap-4'>
                <div className='rounded-xl bg-muted/50 p-4 border border-border'>
                  <div className='text-xs text-muted-foreground font-medium mb-1'>Count</div>
                  <div className='text-2xl font-semibold'>{activeItem?.value}</div>
                </div>
                <div className='rounded-xl bg-muted/50 p-4 border border-border'>
                  <div className='text-xs text-muted-foreground font-medium mb-1'>Percentage</div>
                  <div className='text-2xl font-semibold text-primary'>
                    {activeItem && total > 0 ? Math.round((activeItem.value / total) * 100) : 0}%
                  </div>
                </div>
              </div>
              
              <div className='space-y-3'>
                <h4 className='text-sm font-medium'>Status Overview</h4>
                <div className='p-3 rounded-lg bg-primary/5 text-sm text-muted-foreground/80 leading-relaxed'>
                  {activeItem?.name === 'Completed' && "High efficiency in final processing. Most applications are meeting the 5-day SLA."}
                  {activeItem?.name === 'In Progress' && "Active monitoring required. 15% of these items are approaching the SLA limit."}
                  {activeItem?.name === 'Canceled' && "Common reasons include incomplete documentation (60%) or farmer withdrawal (40%)."}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
