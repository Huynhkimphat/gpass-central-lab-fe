'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CompletionRateItem } from '../../_lib/type';

interface CompletionRateChartProps {
  data: CompletionRateItem[];
  service?: string;
  branch?: string;
}

const SLA_TARGET = 90;

const SERVICE_STATS = [
  { key: 'Durian Check', color: 'hsl(142 63% 45%)' },
  { key: 'Cadmium',      color: 'hsl(215 90% 58%)' },
  { key: 'Pesticide Fruits', color: 'hsl(346 84% 58%)' },
];

export function CompletionRateChart({ data, service, branch }: CompletionRateChartProps) {
  const keys = useMemo(() => {
    if (data.length === 0) return [];
    return Object.keys(data[0]).filter(k => k !== 'label');
  }, [data]);

  // Average per service key over all periods
  const averages = useMemo(() => {
    const avgs: Record<string, number> = {};
    keys.forEach(key => {
      const vals = data.map(d => d[key] as number).filter(v => typeof v === 'number');
      avgs[key] = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
    });
    return avgs;
  }, [data, keys]);

  // Overall average across all services
  const overallAvg = useMemo(() => {
    const vals = Object.values(averages);
    return vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
  }, [averages]);

  const isBelowSLA = overallAvg < SLA_TARGET;
  const slaDelta = overallAvg - SLA_TARGET;

  return (
    <Card size='sm' className='flex flex-col shadow-none border border-primary/10 bg-primary/5 h-[460px]'>
      <CardHeader className='pb-3 px-6 pt-6'>
        <div className='flex items-start justify-between'>
          <div>
            <CardTitle className='text-[10px] font-black text-primary/40 uppercase tracking-[0.2em] mb-1'>
              {service ? `${service} · ` : ''}{branch ?? 'All Branches'}
            </CardTitle>
            <CardTitle className='text-xl font-bold tracking-tight text-primary/80'>Completion Rate</CardTitle>
          </div>
          {/* SLA status pill */}
          <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isBelowSLA ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'}`}>
            {isBelowSLA ? `${slaDelta}% below SLA` : `+${slaDelta}% above SLA`}
          </div>
        </div>
      </CardHeader>

      <CardContent className='px-6 pb-6 flex-1 flex flex-col justify-between'>
        {/* Big overall number */}
        <div className='flex items-end gap-3 mb-6'>
          <span className={`text-6xl font-black leading-none ${isBelowSLA ? 'text-rose-500' : 'text-emerald-600'}`}>
            {overallAvg}%
          </span>
          <div className='pb-1.5 space-y-0.5'>
            <div className='text-[9px] font-black text-primary/30 uppercase tracking-widest'>Overall Avg</div>
            <div className='text-[10px] font-bold text-primary/50'>SLA target: {SLA_TARGET}%</div>
          </div>
        </div>

        {/* Overall progress bar */}
        <div className='mb-6 space-y-1.5'>
          <div className='h-2.5 rounded-full bg-primary/10 overflow-hidden relative'>
            <div
              className={`h-full rounded-full transition-all duration-700 ${isBelowSLA ? 'bg-rose-500' : 'bg-emerald-500'}`}
              style={{ width: `${overallAvg}%` }}
            />
            {/* SLA marker */}
            <div
              className='absolute top-0 h-full w-0.5 bg-primary/40'
              style={{ left: `${SLA_TARGET}%` }}
            />
          </div>
          <div className='flex justify-between text-[9px] font-black text-primary/30 uppercase tracking-widest'>
            <span>0%</span>
            <span className='text-primary/50'>SLA {SLA_TARGET}%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Per-service breakdown */}
        <div className='space-y-3'>
          <div className='text-[9px] font-black text-primary/30 uppercase tracking-widest mb-2'>By Service</div>
          {SERVICE_STATS.map(({ key, color }) => {
            const val = averages[key] ?? 0;
            const below = val < SLA_TARGET;
            return (
              <div key={key} className='space-y-1'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                    <span className='size-2 rounded-full shrink-0' style={{ backgroundColor: color }} />
                    <span className='text-[11px] font-semibold text-primary/70'>{key}</span>
                  </div>
                  <span className={`text-[11px] font-black ${below ? 'text-rose-500' : 'text-emerald-600'}`}>
                    {val}%{below ? ' ⚠' : ''}
                  </span>
                </div>
                <div className='h-1.5 rounded-full bg-primary/10 overflow-hidden'>
                  <div
                    className='h-full rounded-full transition-all duration-700'
                    style={{ width: `${val}%`, backgroundColor: color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
