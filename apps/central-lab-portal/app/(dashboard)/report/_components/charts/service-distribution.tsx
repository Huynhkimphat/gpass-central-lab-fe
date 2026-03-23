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

import { useTranslation } from '@/providers/locale-context';
import { ServiceDistributionItem } from '../../_lib/type';

const chartConfig = {
  value: { label: 'Tests' },
  'Durian Check': { label: 'Durian Check', color: 'var(--chart-1)' },
  Cadmium: { label: 'Cadmium', color: 'var(--chart-2)' },
  'Pesticide Fruits': { label: 'Pesticide Fruits', color: 'var(--chart-5)' },
} satisfies ChartConfig;

export function ServiceDistributionChart({ data }: { data: ServiceDistributionItem[] }) {
  const { t } = useTranslation();
  const [activeItem, setActiveItem] = useState<ServiceDistributionItem | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [hiddenSeries, setHiddenSeries] = useState<string[]>([]);
  
  const visibleData = data.filter(item => !hiddenSeries.includes(item.name));
  const total = visibleData.reduce((sum, item) => sum + item.value, 0);

  const handleLegendClick = (payload: any) => {
    const { value } = payload;
    setHiddenSeries(prev => 
      prev.includes(value) ? prev.filter(s => s !== value) : [...prev, value]
    );
  };

  return (
    <Card size='sm' className='flex flex-col h-full shadow-sm'>
      <CardHeader className='pb-0 pt-4 px-4'>
        <CardTitle className='text-sm font-medium'>{t('features.report_charts.service_distribution_title')}</CardTitle>
        <CardDescription className='text-xs'>{t('features.report_charts.service_distribution_subtitle')}</CardDescription>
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
                    const { cx = 0, cy = 0, innerRadius = 0, outerRadius = 0, startAngle = 0, endAngle = 0, fill = 'var(--chart-1)' } = props;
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
                            <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) - 4} className='fill-foreground text-2xl font-bold transition-all duration-300'>
                              {total > 0 ? Math.round(((activeItem?.value || visibleData[0]?.value || 0) / total) * 100) : 0}%
                            </tspan>
                            <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) + 14} className='fill-muted-foreground text-[9px] uppercase tracking-widest font-bold'>
                              {activeItem?.name || visibleData[0]?.name || 'Select'}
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
            {data.map((item) => {
              const isHidden = hiddenSeries.includes(item.name);
              const configItem = (chartConfig as any)[item.name];
              const legendColor = configItem?.color || 'currentColor';
              return (
                <div
                  key={item.name}
                  onClick={() => handleLegendClick({ value: item.name })}
                  className={`flex items-center gap-2 cursor-pointer transition-all duration-200 hover:opacity-80 select-none ${
                    isHidden ? 'opacity-30 grayscale saturate-0' : 'opacity-100'
                  }`}
                >
                  <div className="h-1.5 w-3 rounded-[2px] shrink-0 shadow-sm" style={{ backgroundColor: legendColor }} />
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
                {activeItem?.name} {t('features.report_charts.details')}
              </DialogTitle>
              <DialogDescription>
                {t('features.report_charts.status_details')} for {activeItem?.name}.
              </DialogDescription>
            </DialogHeader>
            <div className='grid gap-4 py-4'>
              <div className='grid grid-cols-2 gap-4'>
                <div className='rounded-xl bg-muted/50 p-4 border border-border'>
                  <div className='text-xs text-muted-foreground font-medium mb-1'>{t('features.report_charts.total_applications')}</div>
                  <div className='text-2xl font-semibold'>{activeItem?.value}</div>
                </div>
                <div className='rounded-xl bg-muted/50 p-4 border border-border'>
                  <div className='text-xs text-muted-foreground font-medium mb-1'>{t('features.report_charts.market_share')}</div>
                  <div className='text-2xl font-semibold text-primary'>
                    {activeItem && total > 0 ? Math.round((activeItem.value / total) * 100) : 0}%
                  </div>
                </div>
              </div>
              
              <div className='space-y-3'>
                <h4 className='text-sm font-medium'>{t('features.report_charts.performance_metrics')}</h4>
                <div className='space-y-2'>
                  <div className='flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors'>
                    <span className='text-sm text-muted-foreground'>{t('features.report_charts.average_turnaround')}</span>
                    <span className='text-sm font-medium font-mono'>4.2 Days</span>
                  </div>
                  <div className='flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors'>
                    <span className='text-sm text-muted-foreground'>{t('features.report_charts.compliance_rate')}</span>
                    <span className='text-sm font-medium font-mono text-emerald-600 dark:text-emerald-500'>98.4%</span>
                  </div>
                  <div className='flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors'>
                    <span className='text-sm text-muted-foreground'>{t('features.report_charts.pending_queue')}</span>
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
