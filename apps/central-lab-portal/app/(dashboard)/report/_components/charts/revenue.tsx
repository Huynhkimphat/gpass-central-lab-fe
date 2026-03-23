'use client';

import { useState, useMemo, useEffect } from 'react';
import { useTheme } from 'next-themes';
import {
  Bar,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Line,
  ReferenceArea,
  Legend,
} from 'recharts';
import { ArrowUp, Sparkles, Calendar, Info, RefreshCw, Download, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

import { useTranslation } from '@/providers/locale-context';

import { RevenuePoint } from '../../_lib/type';

import {
  Card,
  CardContent,
  CardHeader,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

// Mock data to match the visual curve in the screenshot
// Mock data to match RevenuePoint interface
const MOCK_DATA: RevenuePoint[] = [
  { label: 'Sep 1', durian: 4200, cadmium: 3000, pesticide: 2000, total: 9200 },
  { label: 'Sep 4', durian: 4300, cadmium: 3100, pesticide: 1900, total: 9300 },
  { label: 'Sep 6', durian: 4400, cadmium: 4000, pesticide: 2000, total: 10400 },
  { label: 'Sep 8', durian: 4000, cadmium: 4000, pesticide: 2000, total: 10000 },
  { label: 'Sep 10', durian: 5500, cadmium: 4000, pesticide: 2000, total: 11500 },
  { label: 'Sep 12', durian: 5500, cadmium: 4000, pesticide: 2000, total: 11500 },
  { label: 'Sep 14', durian: 6500, cadmium: 4000, pesticide: 2000, total: 12500 },
  { label: 'Sep 16', durian: 7500, cadmium: 4000, pesticide: 2000, total: 13500 },
  { label: 'Sep 18', durian: 6800, cadmium: 4000, pesticide: 2000, total: 12800 },
  { label: 'Sep 20', durian: 6500, cadmium: 4000, pesticide: 2000, total: 12500 },
  { label: 'Sep 22', durian: 6200, cadmium: 4000, pesticide: 2000, total: 12200 },
  { label: 'Sep 24', durian: 8000, cadmium: 4000, pesticide: 2000, total: 14000 },
  { label: 'Sep 26', durian: 8000, cadmium: 4000, pesticide: 2000, total: 14000 },
  { label: 'Sep 28', durian: 8800, cadmium: 4000, pesticide: 2000, total: 14800 },
  { label: 'Sep 30', durian: 10500, cadmium: 4000, pesticide: 2000, total: 16500 },
];

function formatYAxisLabel(value: number) {
  if (value >= 1000000) {
    return `฿${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `฿${(value / 1000).toFixed(0)}k`;
  }
  return `฿${value}`;
}

function formatCurrency(v: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(v);
}

export function RevenueChart({ 
  data, 
  branch,
  serviceFilter
}: { 
  data?: RevenuePoint[],
  branch?: string,
  serviceFilter?: string
}) {
  const [granularity, setGranularity] = useState<'day' | 'week' | 'month' | 'quarter' | 'year'>('month');
  const [fetchedData, setFetchedData] = useState<RevenuePoint[] | null>(null);
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { t } = useTranslation();
  
  const [visibleSeries, setVisibleSeries] = useState({
    durian: true,
    cadmium: true,
    pesticide: true,
    total: true,
  });

  const handleLegendClick = (data: any) => {
    const { dataKey } = data;
    if (dataKey) {
      setVisibleSeries((prev) => ({
        ...prev,
        [dataKey as keyof typeof prev]: !prev[dataKey as keyof typeof prev],
      }));
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && (theme === 'dark' || resolvedTheme === 'dark');

  const displayServiceLabel = useMemo(() => {
    if (!serviceFilter) return 'All Services';
    return serviceFilter.split('_').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ');
  }, [serviceFilter]);

  // Use props data if it matches 'month' granularity, otherwise use fetched data.
  const displayData = useMemo(() => {
    if (granularity === 'month' && data && !fetchedData) return data;
    return fetchedData || MOCK_DATA;
  }, [granularity, data, fetchedData]);

  const totalRevenue = useMemo(
    () => displayData.reduce((sum: number, d: RevenuePoint) => sum + (d.total || 0), 0),
    [displayData]
  );

  // Dummy fetcher to simulate filter changes
  useEffect(() => {
    // If granularity is month and we have props, we can skip first fetch but for 
    // demonstration of the filter we'll fetch anyway if granularity changes.
    let cancelled = false;
    import('../../_lib/mock-api').then(({ getMockRevenueData }) => {
      getMockRevenueData(granularity, branch).then(res => {
        if (!cancelled) setFetchedData(res);
      });
    });
    return () => { cancelled = true; };
  }, [granularity, branch]);

  const filters = ['Day', 'Week', 'Month', 'Quarter', 'Year'] as const;

  const lastPeriodValue = useMemo(() => totalRevenue / 1.125, [totalRevenue]);
  const dateRangeLabel = useMemo(() => {
    if (granularity === 'day') return 'Last 14 Days';
    if (granularity === 'week') return 'Last 12 Weeks';
    if (granularity === 'month') return 'Last 12 Months';
    if (granularity === 'quarter') return 'Last 8 Quarters';
    return 'Last 5 Years';
  }, [granularity]);

  const serviceTotals = useMemo(() => {
    const durian = displayData.reduce((sum, d) => sum + (d.durian || 0), 0);
    const cadmium = displayData.reduce((sum, d) => sum + (d.cadmium || 0), 0);
    const pesticide = displayData.reduce((sum, d) => sum + (d.pesticide || 0), 0);
    return { durian, cadmium, pesticide };
  }, [displayData]);

  const prevServiceTotals = useMemo(() => {
    return {
      durian: serviceTotals.durian / 1.12,
      cadmium: serviceTotals.cadmium / 1.15,
      pesticide: serviceTotals.pesticide / 1.10,
    };
  }, [serviceTotals]);

  const chartColors = {
    grid: isDark ? '#333333' : '#e5e7eb',
    tick: isDark ? '#9ca3af' : '#6b7280',
    bar1: '#38bdf8', // Light blue (was #0369a1) - modified for better dark mode contrast
    bar2: '#3b82f6', // Bright blue
    bar3: '#93c5fd', // Soft blue
  };

  return (
    <Card className='col-span-1 shadow-sm border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 flex flex-col h-auto md:h-[500px] min-h-[460px] md:col-span-2 rounded-[24px]'>
      <CardHeader className='px-6 py-5 border-b border-neutral-100 dark:border-neutral-800/50'>
        <div className='flex items-center justify-between gap-6'>
          {/* Left: Title & Context */}
          <div className='flex items-center gap-12'>
            <div className='flex flex-col gap-1'>
               <div className='flex items-center gap-2'>
                  <h2 className='text-[18px] font-black tracking-tight text-neutral-900 dark:text-neutral-100'>
                    Revenue Portfolio
                  </h2>
               </div>
              <div className='flex items-center gap-1.5 text-[11px] text-neutral-500 dark:text-neutral-500 font-bold uppercase tracking-widest'>
                <Calendar className="size-3" />
                <span>{dateRangeLabel} ({displayServiceLabel})</span>
              </div>
            </div>

            {/* Middle: Key Figures (Comparison Focus) */}
            <div className='flex items-center gap-8 border-l border-neutral-100 dark:border-neutral-800 pl-8 h-10'>
              <div className='flex flex-col'>
                <div className='flex items-baseline gap-1.5'>
                  <span className='text-sm md:text-lg font-black text-neutral-400 dark:text-neutral-500'>฿</span>
                  <span className='text-2xl font-black text-neutral-900 dark:text-neutral-100 tracking-tighter leading-none'>
                    {totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                  <div className='flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black ml-1'>
                    <TrendingUp className='size-3' />
                    <span>12.5%</span>
                  </div>
                </div>
                <div className='flex items-center gap-1.5 mt-1'>
                  <span className='text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase flex items-center gap-1'>
                    Vs. Previous {granularity} ฿{lastPeriodValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </span>
                  <Popover>
                    <PopoverTrigger>
                      <button className="text-indigo-600 dark:text-indigo-400 hover:scale-110 active:scale-95 transition-all flex items-center justify-center p-1 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-500/10">
                        <Info className="size-5" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent side="bottom" align="start" className="w-[420px] p-0 overflow-hidden rounded-2xl border-neutral-200 dark:border-neutral-800 shadow-2xl z-[100]">
                       <div className="bg-neutral-50 dark:bg-neutral-800/50 px-5 py-4 border-b border-neutral-100 dark:border-neutral-700/50">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[11px] font-black uppercase tracking-widest text-neutral-400">Analysis Breakdown</span>
                            <span className="text-[15px] font-bold text-neutral-900 dark:text-neutral-100">Service Performance Delta</span>
                          </div>
                       </div>
                       <div className="p-0">
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="bg-neutral-50/50 dark:bg-neutral-900/20">
                                <th className="px-5 py-3 text-[11px] font-black uppercase text-neutral-400 border-b border-neutral-100 dark:border-neutral-800">Service</th>
                                <th className="px-5 py-3 text-[11px] font-black uppercase text-neutral-400 border-b border-neutral-100 dark:border-neutral-800 text-right">Current</th>
                                <th className="px-5 py-3 text-[11px] font-black uppercase text-neutral-400 border-b border-neutral-100 dark:border-neutral-800 text-right">Prev.</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="px-5 py-3.5 text-[12px] font-bold text-neutral-700 dark:text-neutral-300 border-b border-neutral-100/50 dark:border-neutral-800/50 whitespace-nowrap">Durian Check</td>
                                <td className="px-5 py-3.5 text-[12px] font-black text-neutral-900 dark:text-neutral-100 text-right border-b border-neutral-100/50 dark:border-neutral-800/50">฿{serviceTotals.durian.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                <td className="px-5 py-3.5 text-[12px] font-bold text-neutral-400 text-right border-b border-neutral-100/50 dark:border-neutral-800/50">฿{prevServiceTotals.durian.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                              </tr>
                              <tr>
                                <td className="px-5 py-3.5 text-[12px] font-bold text-neutral-700 dark:text-neutral-300 border-b border-neutral-100/50 dark:border-neutral-800/50 whitespace-nowrap">Cadmium</td>
                                <td className="px-5 py-3.5 text-[12px] font-black text-neutral-900 dark:text-neutral-100 text-right border-b border-neutral-100/50 dark:border-neutral-800/50">฿{serviceTotals.cadmium.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                <td className="px-5 py-3.5 text-[12px] font-bold text-neutral-400 text-right border-b border-neutral-100/50 dark:border-neutral-800/50">฿{prevServiceTotals.cadmium.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                              </tr>
                              <tr>
                                <td className="px-5 py-3.5 text-[12px] font-bold text-neutral-700 dark:text-neutral-300 border-b border-neutral-100/50 dark:border-neutral-800/50 whitespace-nowrap">Pesticide Fruits</td>
                                <td className="px-5 py-3.5 text-[12px] font-black text-neutral-900 dark:text-neutral-100 text-right border-b border-neutral-100/50 dark:border-neutral-800/50">฿{serviceTotals.pesticide.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                <td className="px-5 py-3.5 text-[12px] font-bold text-neutral-400 text-right border-b border-neutral-100/50 dark:border-neutral-800/50">฿{prevServiceTotals.pesticide.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                              </tr>
                            </tbody>
                            <tfoot>
                              <tr className="bg-neutral-900/5 dark:bg-neutral-100/5 font-black">
                                <td className="px-5 py-4 text-[12px] uppercase tracking-tight text-neutral-900 dark:text-neutral-100">Total Sum</td>
                                <td className="px-5 py-4 text-[13px] text-emerald-600 dark:text-emerald-400 text-right">฿{totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                                <td className="px-5 py-4 text-[13px] text-neutral-500 text-right">฿{lastPeriodValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</td>
                              </tr>
                            </tfoot>
                          </table>
                          <div className="bg-emerald-50 dark:bg-emerald-950/20 px-5 py-3 flex items-center justify-between">
                            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">Growth Variance</span>
                            <span className="text-[12px] font-black text-emerald-600 dark:text-emerald-400">+12.5% Trending</span>
                          </div>
                       </div>
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Actions & Controls */}
          <div className='flex items-center gap-4'>
             {/* Granularity Toggle */}
             <div className='flex items-center bg-neutral-100 dark:bg-neutral-800 border border-neutral-200/50 dark:border-neutral-700/50 rounded-xl p-1 shadow-inner'>
               {filters.map(filter => {
                 const isActive = filter.toLowerCase() === granularity;
                 return (
                   <button
                     key={filter}
                     onClick={() => {
                       const g = filter.toLowerCase();
                       if (g === 'day' || g === 'week' || g === 'month' || g === 'quarter' || g === 'year') {
                         setGranularity(g);
                       }
                     }}
                     className={`px-3 py-1.5 text-[10px] font-black rounded-lg transition-all uppercase tracking-widest ${
                       isActive 
                         ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-sm ring-1 ring-neutral-200 dark:ring-neutral-600' 
                         : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300'
                     }`}
                   >
                     {filter}
                   </button>
                 );
               })}
             </div>

             {/* Functional Utilities */}
             <div className="flex items-center gap-1.5 border-l border-neutral-100 dark:border-neutral-800 pl-4">
                <Button variant="ghost" size="icon" className="size-8 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100">
                   <RefreshCw className="size-4" />
                </Button>
             </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className='flex-1 px-4 sm:px-6 pb-6 pt-0 min-h-[300px] relative flex flex-col group/chart'>
        {granularity === 'month' && (
          <div className="absolute top-0 right-10 z-[30] pointer-events-auto">
             <Popover>
                <PopoverTrigger 
                   className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 dark:bg-indigo-500 text-white rounded-full shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 dark:hover:bg-indigo-400 transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                   <Sparkles className="size-3.5 fill-current" />
                   <span className="text-[10px] font-black uppercase tracking-widest">{t('features.report_charts.ai_insight')}</span>
                </PopoverTrigger>
                <PopoverContent side="bottom" align="end" className="w-80 p-4 border-indigo-100 dark:border-indigo-500/20 bg-indigo-50/95 dark:bg-indigo-950/95 backdrop-blur-md shadow-xl rounded-xl z-[100] animate-in fade-in zoom-in-95 duration-200">
                   <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-1.5 text-indigo-900 dark:text-indigo-300 font-black text-[11px] uppercase tracking-wider mb-1">
                         <Sparkles className="size-3 shrink-0" />
                         <span>{t('features.report_charts.ai_revenue_analysis')}</span>
                      </div>
                      <p className="text-[12px] font-medium text-indigo-700/90 dark:text-indigo-300/90 leading-relaxed mb-4">
                        {t('features.report_charts.ai_insight_desc_1')}
                        <strong className="font-bold text-indigo-950 dark:text-indigo-200">{t('features.report_charts.ai_insight_desc_bold')}</strong>
                        {t('features.report_charts.ai_insight_desc_2')}
                      </p>

                      <div className="pt-3 border-t border-indigo-200/30 dark:border-indigo-500/10">
                         <div className="flex items-center gap-1.5 text-indigo-900 dark:text-indigo-300 font-black text-[10px] uppercase tracking-wider mb-2">
                            <ArrowUp className="size-3 shrink-0" />
                            <span>{t('features.report_charts.ai_service_analysis')}</span>
                         </div>
                         <p className="text-[11px] font-medium text-indigo-700/80 dark:text-indigo-300/80 italic leading-relaxed">
                            {t('features.report_charts.ai_service_health_desc')}
                         </p>
                      </div>
                   </div>
                </PopoverContent>
              </Popover>
          </div>
        )}

        <div className='flex-1 min-h-0'>
          <ResponsiveContainer width='100%' height='100%'>
            <ComposedChart
              data={displayData}
              margin={{ top: 20, right: 10, left: 10, bottom: 25 }}
            >
            <defs>
              <linearGradient id='colorValue' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='5%' stopColor='#0ea5e9' stopOpacity={0.25} />
                <stop offset='95%' stopColor='#0ea5e9' stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              strokeDasharray='4 4'
              stroke={chartColors.grid}
            />

            {granularity === 'month' && (
              <ReferenceArea 
                x1={displayData.find(d => d.label.startsWith('Jul'))?.label} 
                x2={displayData.find(d => d.label.startsWith('Aug'))?.label} 
                fill="currentColor"
                className="text-indigo-500/5 dark:text-indigo-400/5"
                stroke="currentColor"
                strokeOpacity={0.1}
                strokeDasharray="3 3"
              />
            )}

            <XAxis
              dataKey='label'
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              interval={0}
              tick={{ fontSize: 13, fill: chartColors.tick, fontWeight: 500 }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={formatYAxisLabel}
              tickMargin={16}
              width={70}
              domain={[0, 'auto']}
              tick={{ fontSize: 13, fill: chartColors.tick, fontWeight: 500 }}
            />

            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const point = payload[0].payload as RevenuePoint;
                return (
                  <div className='bg-white dark:bg-neutral-900 rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.5)] border border-neutral-100 dark:border-neutral-800 min-w-[240px] overflow-hidden'>
                    <div className='p-4 space-y-3'>
                      <div className='flex items-center justify-between'>
                        <span className='text-[14px] text-neutral-900 dark:text-neutral-100 font-medium'>Revenue Insight</span>
                        <div className='flex items-center gap-1 size-5 rounded bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 justify-center border border-emerald-200/50 dark:border-emerald-800/50'>
                           <ArrowUp className='size-3' strokeWidth={3} />
                        </div>
                      </div>
                      
                      <div className='text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50'>
                        {formatCurrency(point.total)}
                      </div>

                      <div className='space-y-1.5 pt-1 border-t border-neutral-100 dark:border-neutral-800'>
                        <div className='flex items-center justify-between text-[11px] font-medium'>
                          <div className='flex items-center gap-1.5'>
                            <div className='size-1.5 rounded-full bg-[#38bdf8]' />
                            <span className='text-neutral-500 dark:text-neutral-400'>Durian Check</span>
                          </div>
                          <span className='text-neutral-900 dark:text-neutral-100'>
                            {formatCurrency(point.durian)}
                            <span className="ml-1.5 text-[9px] text-neutral-400 font-bold">({((point.durian/point.total)*100).toFixed(0)}%)</span>
                          </span>
                        </div>
                        <div className='flex items-center justify-between text-[11px] font-medium'>
                          <div className='flex items-center gap-1.5'>
                            <div className='size-1.5 rounded-full bg-[#3b82f6]' />
                            <span className='text-neutral-500 dark:text-neutral-400'>Cadmium</span>
                          </div>
                          <span className='text-neutral-900 dark:text-neutral-100'>
                            {formatCurrency(point.cadmium)}
                            <span className="ml-1.5 text-[9px] text-neutral-400 font-bold">({((point.cadmium/point.total)*100).toFixed(0)}%)</span>
                          </span>
                        </div>
                        <div className='flex items-center justify-between text-[11px] font-medium'>
                          <div className='flex items-center gap-1.5'>
                            <div className='size-1.5 rounded-full bg-[#93c5fd]' />
                            <span className='text-neutral-500 dark:text-neutral-400'>Pesticide Fruits</span>
                          </div>
                          <span className='text-neutral-900 dark:text-neutral-100'>
                            {formatCurrency(point.pesticide)}
                            <span className="ml-1.5 text-[9px] text-neutral-400 font-bold">({((point.pesticide/point.total)*100).toFixed(0)}%)</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className='bg-neutral-50/80 dark:bg-neutral-800/50 border-t border-neutral-100 dark:border-neutral-800 px-4 py-2.5'>
                      <span className='text-[12px] text-neutral-500 dark:text-neutral-400 font-medium'>{point.label}</span>
                    </div>
                  </div>
                );
              }}
              cursor={false}
            />

            <Legend 
              verticalAlign='bottom' 
              align='center'
              content={(props: any) => {
                const { payload } = props;
                return (
                  <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
                    {payload.map((entry: any, index: number) => {
                      const isHidden = !visibleSeries[entry.dataKey as keyof typeof visibleSeries];
                      return (
                        <div
                          key={`item-${index}`}
                          className={`flex items-center gap-2 cursor-pointer transition-all duration-200 hover:opacity-80 select-none ${
                            isHidden ? 'opacity-30 grayscale saturate-0' : 'opacity-100'
                          }`}
                          onClick={() => handleLegendClick({ dataKey: entry.dataKey })}
                        >
                          <div className="h-1.5 w-3 rounded-[2px] shrink-0 shadow-sm" style={{ backgroundColor: entry.color }} />
                          <span className="text-[10px] font-black uppercase tracking-tight text-neutral-800 dark:text-neutral-200 leading-none whitespace-nowrap">
                            {entry.value}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                );
              }}
            />

            <Bar
              dataKey='durian'
              name='Durian Check'
              stackId='1'
              fill={chartColors.bar1}
              radius={[0, 0, 0, 0]}
              barSize={granularity === 'year' ? 40 : 20}
              hide={!visibleSeries.durian}
            />
            <Bar
              dataKey='cadmium'
              name='Cadmium'
              stackId='1'
              fill={chartColors.bar2}
              radius={[0, 0, 0, 0]}
              barSize={granularity === 'year' ? 40 : 20}
              hide={!visibleSeries.cadmium}
            />
            <Bar
              dataKey='pesticide'
              name='Pesticide Fruits'
              stackId='1'
              fill={chartColors.bar3}
              radius={[4, 4, 0, 0]}
              barSize={granularity === 'year' ? 60 : 24}
              hide={!visibleSeries.pesticide}
            />
            
            <Line
              type='monotone'
              dataKey='total'
              name='Revenue Trend'
              stroke={isDark ? '#eab308' : '#ca8a04'}
              strokeWidth={2.5}
              dot={{ r: 3, fill: isDark ? '#eab308' : '#ca8a04', strokeWidth: 2, stroke: isDark ? '#171717' : '#ffffff' }}
              activeDot={{ r: 5, strokeWidth: 0 }}
              hide={!visibleSeries.total}
            />
          </ComposedChart>
        </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

