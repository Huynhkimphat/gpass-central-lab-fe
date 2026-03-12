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
      <span className='text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
        {label}
      </span>
      <span
        className={cn(
          'text-md font-medium leading-tight text-foreground',
          valueClassName
        )}
      >
        {value || '--'}
      </span>
    </div>
  );
}
