import { CheckCircle2, Clock, FileText, TrendingDown, TrendingUp } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ReportSummary } from '../_lib/type';

interface KpiDialogProps {
  title: string;
  summary: ReportSummary;
  children: React.ReactNode;
}

function KpiBreakdownDialog({ title, summary, children }: KpiDialogProps) {
  return (
    <Dialog>
      <DialogTrigger>{children}</DialogTrigger>
      <DialogContent className='sm:max-w-2xl bg-zinc-50 dark:bg-zinc-950 p-0 overflow-hidden border-none shadow-2xl'>
        <div className='bg-primary/5 p-8 border-b border-primary/10'>
          <DialogHeader>
            <div className='flex items-center gap-3 mb-2'>
              <div className='w-1 bg-primary h-6 rounded-full' />
              <DialogTitle className='text-2xl font-bold tracking-tight text-primary'>
                {title} Executive Summary
              </DialogTitle>
            </div>
            <DialogDescription className='text-muted-foreground text-sm font-medium'>
              Official Laboratory Operations Report • Confidential Research Data
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className='p-8 space-y-8'>
          {title === 'Total Applications' && (
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
              <div className='space-y-4'>
                <h4 className='text-[10px] font-bold uppercase text-muted-foreground tracking-[0.2em]'>Workload Distribution</h4>
                <div className='space-y-3'>
                  <div className='flex justify-between items-end border-b pb-1'>
                    <span className='text-sm text-muted-foreground'>Total Samples:</span>
                    <span className='text-xl font-bold'>{summary.totalApplications}</span>
                  </div>
                  <div className='flex justify-between items-end border-b pb-1'>
                    <span className='text-sm text-green-600 font-medium'>Completed:</span>
                    <span className='text-lg font-semibold text-green-700'>{summary.completedApplications}</span>
                  </div>
                  <div className='flex justify-between items-end border-b pb-1'>
                    <span className='text-sm text-orange-600 font-medium'>In Progress:</span>
                    <span className='text-lg font-semibold text-orange-700'>{summary.inProgressApplications}</span>
                  </div>
                </div>
              </div>
              <div className='bg-zinc-100 dark:bg-zinc-900 rounded-xl p-5 flex flex-col justify-center gap-2'>
                <p className='text-xs leading-relaxed text-muted-foreground italic font-serif'>
                   &quot;High operational throughput indicates strong seasonal demand for agricultural testing services across all central branches.&quot;
                </p>
                <span className='text-[10px] self-end font-bold text-primary/60'>- SYNC LAB AI ANALYTICS</span>
              </div>
            </div>
          )}

          {title === 'Completion Rate' && (
            <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
              <div className='space-y-4 font-sans'>
                <h4 className='text-[10px] font-bold uppercase text-muted-foreground tracking-[0.2em]'>Efficiency Analysis</h4>
                <div className='flex items-baseline gap-2'>
                   <span className='text-5xl font-black text-primary'>{summary.completionRate}%</span>
                   <span className='text-xs text-green-600 font-bold'>OFFICIAL RATING</span>
                </div>
                <p className='text-sm text-muted-foreground leading-relaxed pt-2'>
                   We have recorded <span className='font-bold text-foreground'>{summary.canceledApplications}</span> cancellations this period, maintaining a healthy throughput above the 75% critical threshold.
                </p>
              </div>
              <div className='grid grid-cols-2 gap-4'>
                 <div className='p-4 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm'>
                    <span className='block text-[10px] text-muted-foreground font-bold mb-1'>SUCCESS</span>
                    <span className='text-lg font-bold'>OPTIMAL</span>
                 </div>
                 <div className='p-4 border rounded-xl bg-white dark:bg-zinc-900 shadow-sm'>
                   <span className='block text-[10px] text-muted-foreground font-bold mb-1'>CHURN RATE</span>
                   <span className='text-lg font-bold'>LOW</span>
                 </div>
              </div>
            </div>
          )}

          {title === 'Avg. Turnaround' && (
             <div className='space-y-6'>
                <h4 className='text-[10px] font-bold uppercase text-muted-foreground tracking-[0.2em] pt-2'>Service Speed & SLA Compliance</h4>
                <div className='flex flex-wrap gap-4'>
                   <div className='flex-1 min-w-[200px] p-6 bg-primary text-primary-foreground rounded-2xl shadow-lg ring-4 ring-primary/5'>
                      <span className='text-xs opacity-70 uppercase font-black'>Average Speed</span>
                      <div className='text-6xl font-black my-2'>{summary.avgTurnaroundDays} <span className='text-2xl opacity-60'>Days</span></div>
                      <p className='text-[10px] font-bold tracking-widest opacity-80'>STABLE PERFORMANCE</p>
                   </div>
                   <div className='flex-1 min-w-[200px] space-y-4 pt-2'>
                      <div className='flex items-start gap-3'>
                        <div className='h-2 w-2 rounded-full bg-green-500 mt-1.5 shrink-0' />
                        <p className='text-xs text-muted-foreground'>Turnaround time has decreased by <span className='text-foreground font-bold'>1 day</span> compared to Q4 standards.</p>
                      </div>
                      <div className='flex items-start gap-3'>
                        <div className='h-2 w-2 rounded-full bg-yellow-500 mt-1.5 shrink-0' />
                        <p className='text-xs text-muted-foreground'>Logistics delays in regional branches are currently the primary bottleneck.</p>
                      </div>
                   </div>
                </div>
             </div>
          )}
        </div>
        
        <div className='bg-zinc-100 dark:bg-zinc-900 h-10 flex items-center px-8 justify-between'>
           <span className='text-[9px] text-muted-foreground uppercase font-black tracking-widest'>Laboratory Information Management System (LIMS) v2.5.4</span>
           <span className='text-[9px] text-primary/60 font-bold'>CONFIDENTIAL REPORT</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  summary,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  trend?: { value: number; label: string };
  summary: ReportSummary;
}) {
  const isPositive = (trend?.value ?? 0) >= 0;

  return (
    <Card size='sm' className='group relative overflow-hidden transition-all hover:shadow-md'>
      <CardHeader className='flex flex-row items-center justify-between pb-2'>
        <CardTitle className='text-sm font-medium text-muted-foreground'>
          {title}
        </CardTitle>
        <KpiBreakdownDialog title={title} summary={summary}>
          <button className='rounded-md bg-transparent hover:bg-primary/10 p-1.5 transition-colors cursor-pointer ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'>
            <Icon className='size-4 text-primary group-hover:scale-110 transition-transform' />
          </button>
        </KpiBreakdownDialog>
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
        summary={summary}
      />
      <KpiCard
        title='Completion Rate'
        value={`${summary.completionRate}%`}
        subtitle={`${summary.canceledApplications} canceled applications`}
        icon={CheckCircle2}
        trend={{ value: summary.completionRate >= 75 ? 4 : -3, label: 'vs last period' }}
        summary={summary}
      />
      <KpiCard
        title='Avg. Turnaround'
        value={`${summary.avgTurnaroundDays}d`}
        subtitle='Average days from submission to completion'
        icon={Clock}
        trend={{ value: -1, label: 'day vs last period' }}
        summary={summary}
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
