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
      <span className='text-sm capitalize'>{label}</span>
      <span className={cn('text-sm font-medium wrap-break-word', valueClassName)}>
        {value || '-'}
      </span>
    </div>
  );
}
