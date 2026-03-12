import { cn } from '@/lib/utils';

export function SectionHeader({
  icon: Icon,
  title,
  className,
  iconClassName,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  className?: string;
  iconClassName?: string;
}) {
  return (
    <div className={cn('flex items-center gap-3 mb-4', className)}>
      <div className={cn('p-2 rounded-lg bg-muted', iconClassName)}>
        <Icon className='size-5' />
      </div>
      <h3 className='font-bold text-base'>{title}</h3>
    </div>
  );
}
