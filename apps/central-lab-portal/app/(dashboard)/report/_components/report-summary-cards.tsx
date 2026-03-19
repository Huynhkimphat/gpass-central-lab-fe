import { CheckCircle2, Clock, FileText, TrendingDown, TrendingUp } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

import { ReportSummary } from '../_lib/type';

function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  trend?: { value: number; label: string };
}) {
  const isPositive = (trend?.value ?? 0) >= 0;

  return (
    <Card size='sm'>
      <CardHeader className='flex flex-row items-center justify-between pb-2'>
        <CardTitle className='text-sm font-medium text-muted-foreground'>
          {title}
        </CardTitle>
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
      />
      <KpiCard
        title='Completion Rate'
        value={`${summary.completionRate}%`}
        subtitle={`${summary.canceledApplications} canceled applications`}
        icon={CheckCircle2}
        trend={{ value: summary.completionRate >= 75 ? 4 : -3, label: 'vs last period' }}
      />
      <KpiCard
        title='Avg. Turnaround'
        value={`${summary.avgTurnaroundDays}d`}
        subtitle='Average days from submission to completion'
        icon={Clock}
        trend={{ value: -1, label: 'day vs last period' }}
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
