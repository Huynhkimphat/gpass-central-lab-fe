'use client';

import { useState, useMemo, useEffect } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { ArrowUp } from 'lucide-react';

import { RevenuePoint } from '../../_lib/type';

import {
  Card,
  CardContent,
  CardHeader,
} from '@/components/ui/card';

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
  const [granularity, setGranularity] = useState<'month' | 'quarter' | 'year'>('month');
  const [fetchedData, setFetchedData] = useState<RevenuePoint[] | null>(null);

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

  const filters = ['Month', 'Quarter', 'Year'] as const;

  return (
    <Card className='col-span-1 shadow-sm border border-neutral-200/80 bg-white flex flex-col h-[460px] md:col-span-2 rounded-[24px]'>
      <CardHeader className='px-6 py-5'>
        <div className='flex items-center justify-between gap-6'>
          {/* Title and Summary Area Grouped horizontally */}
          <div className='flex items-center gap-10'>
            <div className='flex flex-col gap-0.5'>
              <h2 className='text-base font-bold text-neutral-900 tracking-tight'>
                Revenue by {displayServiceLabel}
              </h2>
              <div className='flex items-center gap-1.5 text-[10px] text-neutral-400 font-medium uppercase tracking-wider'>
                <span>Aggregated Data</span>
              </div>
            </div>

            {/* Total Revenue Summary - Inline with Title */}
            <div className='flex items-center gap-4 border-l border-neutral-100 pl-10'>
              <div className='flex flex-col gap-0.5'>
                <div className='flex items-baseline gap-1'>
                  <span className='text-[10px] font-bold text-neutral-400'>฿</span>
                  <span className='text-2xl font-black text-neutral-900 tracking-tighter'>
                    {totalRevenue.toLocaleString()}
                  </span>
                </div>
                <div className='flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 uppercase tracking-tight'>
                  <ArrowUp className='size-2.5' strokeWidth={3} />
                  <span>+12.5% Growth</span>
                </div>
              </div>
            </div>
          </div>

          {/* Filters Area */}
          <div className='flex items-center bg-neutral-100/80 border border-neutral-200/50 rounded-full p-0.5'>
            {filters.map(filter => {
              const isActive = filter.toLowerCase() === granularity;
              return (
                <button
                  key={filter}
                  onClick={() => {
                    const g = filter.toLowerCase();
                    if (g === 'month' || g === 'quarter' || g === 'year') {
                      setGranularity(g);
                    }
                  }}
                  className={`px-4 py-1 text-[11px] font-bold rounded-full transition-all uppercase tracking-tight ${
                    isActive 
                      ? 'bg-white text-neutral-900 shadow-sm' 
                      : 'text-neutral-400 hover:text-neutral-600'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </CardHeader>

      <CardContent className='flex-1 px-4 sm:px-6 pb-6 pt-0 min-h-[300px] relative flex flex-col'>
        <div className='flex-1 min-h-0'>
          <ResponsiveContainer width='100%' height='100%'>
            <BarChart
              data={displayData}
              margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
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
              stroke='#e5e7eb'
            />

            <XAxis
              dataKey='label'
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              interval={0}
              tick={{ fontSize: 13, fill: '#6b7280', fontWeight: 500 }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={formatYAxisLabel}
              tickMargin={16}
              width={70}
              domain={[0, 'auto']}
              tick={{ fontSize: 13, fill: '#6b7280', fontWeight: 500 }}
            />

            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const point = payload[0].payload as RevenuePoint;
                return (
                  <div className='bg-white rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-neutral-100 min-w-[240px] overflow-hidden'>
                    <div className='p-4 space-y-3'>
                      <div className='flex items-center justify-between'>
                        <span className='text-[14px] text-neutral-900 font-medium'>Monthly Revenue</span>
                        <div className='flex items-center gap-1 size-5 rounded bg-emerald-100 text-emerald-600 justify-center border border-emerald-200/50'>
                           <ArrowUp className='size-3' strokeWidth={3} />
                        </div>
                      </div>
                      
                      <div className='text-3xl font-semibold tracking-tight text-neutral-900'>
                        {formatCurrency(point.total)}
                      </div>

                      <div className='space-y-1.5 pt-1 border-t border-neutral-100'>
                        <div className='flex items-center justify-between text-[11px] font-medium'>
                          <div className='flex items-center gap-1.5'>
                            <div className='size-1.5 rounded-full bg-[#0369a1]' />
                            <span className='text-neutral-500'>Durian Check</span>
                          </div>
                          <span className='text-neutral-900'>{formatCurrency(point.durian)}</span>
                        </div>
                        <div className='flex items-center justify-between text-[11px] font-medium'>
                          <div className='flex items-center gap-1.5'>
                            <div className='size-1.5 rounded-full bg-[#3b82f6]' />
                            <span className='text-neutral-500'>Cadmium</span>
                          </div>
                          <span className='text-neutral-900'>{formatCurrency(point.cadmium)}</span>
                        </div>
                        <div className='flex items-center justify-between text-[11px] font-medium'>
                          <div className='flex items-center gap-1.5'>
                            <div className='size-1.5 rounded-full bg-[#93c5fd]' />
                            <span className='text-neutral-500'>Pesticide Fruits</span>
                          </div>
                          <span className='text-neutral-900'>{formatCurrency(point.pesticide)}</span>
                        </div>
                      </div>
                    </div>
                    <div className='bg-neutral-50/80 border-t border-neutral-100 px-4 py-2.5'>
                      <span className='text-[12px] text-neutral-500 font-medium'>{point.label}</span>
                    </div>
                  </div>
                );
              }}
              cursor={false}
            />

            <Bar
              dataKey='durian'
              stackId='1'
              fill='#0369a1'
              radius={[0, 0, 0, 0]}
              barSize={granularity === 'year' ? 40 : 20}
            />
            <Bar
              dataKey='cadmium'
              stackId='1'
              fill='#3b82f6'
              radius={[0, 0, 0, 0]}
              barSize={granularity === 'year' ? 40 : 20}
            />
            <Bar
              dataKey='pesticide'
              stackId='1'
              fill='#93c5fd'
              radius={[4, 4, 0, 0]}
              barSize={granularity === 'year' ? 60 : 24}
            />
          </BarChart>
        </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

