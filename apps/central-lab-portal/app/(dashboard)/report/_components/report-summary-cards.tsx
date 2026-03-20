'use client';

import { CheckCircle2, Clock, FileText, Info, TrendingDown, TrendingUp } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

import { ReportSummary } from '../_lib/type';

function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  description,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  trend?: { value: number; label: string };
  description?: React.ReactNode;
}) {
  const isPositive = (trend?.value ?? 0) >= 0;

  return (
    <Card size='sm'>
      <CardHeader className='flex flex-row items-center justify-between pb-2'>
        <div className='flex items-center gap-1.5'>
          <CardTitle className='text-sm font-medium text-muted-foreground'>
            {title}
          </CardTitle>
          {description && (
            <Dialog>
              <DialogTrigger
                render={
                  <Info className='size-3.5 text-muted-foreground/50 cursor-pointer hover:text-muted-foreground transition-colors' />
                }
              />
              <DialogContent className='sm:max-w-2xl'>
                <DialogHeader className='pb-3 border-b'>
                  <div className='flex items-center gap-3'>
                    <div className='rounded-xl bg-primary/10 p-2'>
                      <Icon className='size-5 text-primary' />
                    </div>
                    <div>
                      <DialogTitle className='text-xl font-bold tracking-tight'>
                        {title} Report
                      </DialogTitle>
                      <p className='text-xs text-muted-foreground mt-0.5'>
                        Metrics breakdown and operational context
                      </p>
                    </div>
                  </div>
                </DialogHeader>
                <div className='space-y-5 pt-4 pb-2'>
                  {description}
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>
        <div className='rounded-md bg-primary/10 p-1.5'>
          <Icon className='size-4 text-primary' />
        </div>
      </CardHeader>
      <CardContent>
        <div className='text-3xl font-bold tracking-tight'>{value}</div>
        {subtitle && <p className='text-xs text-muted-foreground mt-1'>{subtitle}</p>}
        {trend && (
          <div
            className={cn(
              'flex items-center gap-1 mt-2 text-xs font-medium',
              isPositive ? 'text-green-500' : 'text-red-500'
            )}
          >
            {isPositive ? (
              <TrendingUp className='size-3' />
            ) : (
              <TrendingDown className='size-3' />
            )}
            <span>
              {isPositive ? '+' : ''}
              {trend.value}% {trend.label}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function ReportSummaryCards({ summary }: { summary: ReportSummary }) {
  return (
    <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
      <KpiCard
        title='Total Applications'
        value={summary.totalApplications.toLocaleString()}
        subtitle={`${summary.completedApplications} completed · ${summary.inProgressApplications} in progress`}
        icon={FileText}
        trend={{ value: 12, label: 'vs last period' }}
        description={
          <div className='space-y-4 text-sm leading-snug'>
            <p className='text-muted-foreground'>Aggregates all digital submissions, including paper-to-digital conversions from regional field offices.</p>
            
            <section className='p-4 bg-muted/30 rounded-xl border border-border/50'>
              <h4 className='text-[10px] font-bold uppercase text-muted-foreground mb-3 tracking-widest text-center'>Status Distribution</h4>
              <div className='grid grid-cols-4 gap-2'>
                {[
                  { label: 'Audit', value: '15%', color: 'bg-orange-500' },
                  { label: 'Testing', value: '62%', color: 'bg-blue-500' },
                  { label: 'Report', value: '18%', color: 'bg-green-500' },
                  { label: 'Closed', value: '5%', color: 'bg-gray-500' },
                ].map((item, i) => (
                  <div key={i} className='text-center'>
                    <span className='text-sm font-bold block'>{item.value}</span>
                    <span className='text-[9px] font-medium text-muted-foreground uppercase'>{item.label}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className='pt-2 border-t border-border/50'>
              <h4 className='text-[10px] font-bold uppercase text-muted-foreground mb-1 tracking-widest'>Impact Analysis</h4>
              <p className='text-xs text-muted-foreground'>High volume indicates harvest seasons (e.g. Durian). Forecasts resource needs for regional branches.</p>
            </section>
          </div>
        }
      />
      <KpiCard
        title='Completion Rate'
        value={`${summary.completionRate}%`}
        subtitle={`${summary.canceledApplications} canceled applications`}
        icon={CheckCircle2}
        trend={{ value: summary.completionRate >= 75 ? 4 : -3, label: 'vs last period' }}
        description={
          <div className='space-y-4 text-sm leading-snug'>
            <p className='text-muted-foreground'>Measures operational health by tracking applications that successfully navigate the entire test cycle.</p>

            <div className='p-3 bg-primary/[0.03] border border-primary/10 rounded-xl text-center'>
              <div className='font-mono text-xs p-1 bg-background rounded-lg border border-border/50 mb-1'>
                 Rate = (C / (T - U)) × 100
              </div>
              <p className='text-[9px] text-muted-foreground italic'>(C: Completed, T: Total, U: Canceled)</p>
            </div>

            <section className='pt-2 border-t border-border/50'>
              <h4 className='text-[10px] font-bold uppercase text-muted-foreground mb-1 tracking-widest'>Benchmark Note</h4>
              <p className='text-xs text-muted-foreground'>The system flags any branch with a rate trending below 75% for management review.</p>
            </section>
          </div>
        }
      />
      <KpiCard
        title='Avg. Turnaround'
        value={`${summary.avgTurnaroundDays}d`}
        subtitle='Average days from submission to completion'
        icon={Clock}
        trend={{ value: -1, label: 'day vs last period' }}
        description={
          <div className='space-y-4 text-sm leading-snug'>
            <p className='text-muted-foreground'>Tracks &quot;Clock Time&quot; from farmer &apos;Submit&apos; to certificate publication on the portal.</p>

            <section className='space-y-2.5'>
              {[{ stage: 'Logistics', time: '1.5d', p: 15, c: 'bg-amber-400' },
                { stage: 'Extraction', time: '2.0d', p: 40, c: 'bg-emerald-400' },
                { stage: 'Testing', time: '2.5d', p: 75, c: 'bg-sky-400' },
                { stage: 'Certification', time: '1.0d', p: 100, c: 'bg-indigo-400' }
              ].map((it, idx) => (
                <div key={idx} className='space-y-1 text-[11px]'>
                  <div className='flex justify-between font-bold'>
                    <span className='text-muted-foreground uppercase text-[9px]'>{it.stage}</span>
                    <span className='text-primary'>{it.time}</span>
                  </div>
                  <div className='h-1 bg-muted rounded-full overflow-hidden'>
                    <div className={cn('h-full transition-all', it.c)} style={{ width: `${it.p}%` }} />
                  </div>
                </div>
              ))}
            </section>

            <section className='pt-2 border-t border-border/50'>
              <p className='text-xs text-muted-foreground italic font-medium'>Goal: Reduce Extraction time by 15% via automated pipetting systems.</p>
            </section>
          </div>
        }
      />
    </div>
  );
}

export function ReportSummaryCardsSkeleton() {
  return (
    <div className='grid grid-cols-1 gap-4 md:grid-cols-3'>
      {[...Array(3)].map((_, i) => (
        <div key={i} className='rounded-xl border bg-card p-6'>
          <div className='space-y-3'>
            <div className='flex justify-between'>
              <div className='h-4 w-32 bg-muted animate-pulse rounded-xl' />
              <div className='h-7 w-7 bg-muted animate-pulse rounded-md' />
            </div>
            <div className='h-8 w-24 bg-muted animate-pulse rounded-xl' />
            <div className='h-3 w-40 bg-muted animate-pulse rounded-xl' />
            <div className='h-3 w-28 bg-muted animate-pulse rounded-xl' />
          </div>
        </div>
      ))}
    </div>
  );
}
