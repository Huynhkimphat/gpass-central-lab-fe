import { cn } from '@/lib/utils';

export function InfoItem({
  label,
  value,
  className,
  valueClassName,
}: {
  label: string;
  value: React.ReactNode;
  className?: string;
  valueClassName?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <span className='text-sm font-semibold text-muted-foreground uppercase'>
        {label}
      </span>
      <span
        className={cn(
          'text-base font-medium text-slate-700 wrap-break-word',
          valueClassName
        )}
      >
        {value || '-'}
      </span>
    </div>
  );
}
