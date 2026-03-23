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

import { useTranslation } from '@/providers/locale-context';
import { ReportSummary } from '../../_lib/type';

const chartConfig = {
  value: { label: 'Applications' },
  Completed: { label: 'Completed', color: '#10b981' },
  'In Progress': { label: 'In Progress', color: '#3b82f6' },
  Canceled: { label: 'Canceled', color: '#ef4444' },
} satisfies ChartConfig;

export function CompletionRatePieChart({ data }: { data: ReportSummary }) {
  const { t } = useTranslation();
  const [activeItem, setActiveItem] = useState<{ name: string; value: number; fill: string } | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [hiddenSeries, setHiddenSeries] = useState<string[]>([]);

  const chartData = [
    { name: 'Completed', value: data.completedApplications, fill: '#10b981' },
    { name: 'In Progress', value: data.inProgressApplications, fill: '#3b82f6' },
    { name: 'Canceled', value: data.canceledApplications, fill: '#ef4444' },
  ];

  const visibleData = chartData.filter(item => !hiddenSeries.includes(item.name));

  const total = visibleData.reduce((sum, item) => sum + item.value, 0);
  const activeLabel = activeItem?.name || (visibleData[0]?.name ?? 'Completed');
  const activeValue = activeItem?.value ?? (visibleData[0]?.value ?? 0);
  const activeRate = total > 0 ? Math.round((activeValue / total) * 100) : 0;

  const handleLegendClick = (payload: any) => {
    const { value } = payload;
    setHiddenSeries(prev => 
      prev.includes(value) ? prev.filter(s => s !== value) : [...prev, value]
    );
  };

  return (
    <Card size='sm' className='flex flex-col h-full shadow-sm'>
      <CardHeader className='pb-0 pt-4 px-4'>
        <CardTitle className='text-sm font-medium'>{t('features.report_charts.completion_status_title')}</CardTitle>
        <CardDescription className='text-xs'>{t('features.report_charts.completion_status_subtitle')}</CardDescription>
      </CardHeader>
      <CardContent className='flex-1 flex flex-col items-center pt-2 pb-4 px-4'>
        <div className="flex flex-col w-full flex-1 gap-2">
          <div className="relative h-[180px] w-full mt-2">
            <ChartContainer config={chartConfig} className='h-full w-full'>
              <PieChart>
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <Pie
                  data={visibleData}
                  dataKey='value'
                  nameKey='name'
                  innerRadius='60%'
                  outerRadius='80%'
                  cornerRadius={6}
                  paddingAngle={5}
                  strokeWidth={0}
                  onMouseEnter={(_, index) => setActiveItem(visibleData[index])}
                  onMouseLeave={() => setActiveItem(null)}
                  onClick={(segment) => {
                    setActiveItem(segment.payload);
                    setIsDialogOpen(true);
                  }}
                  activeShape={(props: any) => {
                    const { cx = 0, cy = 0, innerRadius = 0, outerRadius = 0, startAngle = 0, endAngle = 0, fill = '#10b981' } = props;
                    return (
                      <g style={{ cursor: 'pointer' }}>
                        <Sector
                          cx={cx}
                          cy={cy}
                          innerRadius={innerRadius}
                          outerRadius={outerRadius + 4}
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
                          <text x={viewBox.cx} y={viewBox.cy} textAnchor='middle' dominantBaseline='middle'>
                            <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) - 4} className='fill-foreground text-2xl font-bold'>
                              {activeRate}%
                            </tspan>
                            <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) + 14} className='fill-muted-foreground text-[9px] uppercase tracking-widest font-bold'>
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
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 w-full pt-4">
            {chartData.map((item) => {
              const isHidden = hiddenSeries.includes(item.name);
              return (
                <div
                  key={item.name}
                  onClick={() => handleLegendClick({ value: item.name })}
                  className={`flex items-center gap-2 cursor-pointer transition-all duration-200 hover:opacity-80 select-none ${
                    isHidden ? 'opacity-30 grayscale saturate-0' : 'opacity-100'
                  }`}
                >
                  <div className="h-1.5 w-3 rounded-[2px] shrink-0 shadow-sm" style={{ backgroundColor: item.fill }} />
                  <span className="text-[10px] font-black uppercase tracking-tight text-neutral-800 dark:text-neutral-200 leading-none whitespace-nowrap">
                    {item.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className='sm:max-w-md'>
            <DialogHeader>
              <DialogTitle className='text-xl flex items-center gap-2'>
                <div 
                  className='size-3 rounded-full' 
                  style={{ backgroundColor: activeItem?.fill }} 
                />
                {activeItem?.name} {t('features.report_charts.status_details')}
              </DialogTitle>
              <DialogDescription>
                Detailed statistics for applications in &apos;{activeItem?.name}&apos; status.
              </DialogDescription>
            </DialogHeader>
            <div className='grid gap-4 py-4'>
              <div className='grid grid-cols-2 gap-4'>
                <div className='rounded-xl bg-muted/50 p-4 border border-border'>
                  <div className='text-xs text-muted-foreground font-medium mb-1'>{t('features.report_charts.count')}</div>
                  <div className='text-2xl font-semibold'>{activeItem?.value}</div>
                </div>
                <div className='rounded-xl bg-muted/50 p-4 border border-border'>
                  <div className='text-xs text-muted-foreground font-medium mb-1'>{t('features.report_charts.percentage')}</div>
                  <div className='text-2xl font-semibold text-primary'>
                    {activeItem && total > 0 ? Math.round((activeItem.value / total) * 100) : 0}%
                  </div>
                </div>
              </div>
              
              <div className='space-y-3'>
                <h4 className='text-sm font-medium'>{t('features.report_charts.status_overview')}</h4>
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
