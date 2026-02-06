import { cn } from '@/lib/utils';

export function SectionHeader({
  icon: Icon,
  title,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center gap-3 mb-6', className)}>
      <div className='p-2 bg-accent dark:bg-primary border rounded-lg'>
        <Icon className='size-5' />
      </div>
      <h3 className='font-bold'>{title}</h3>
    </div>
  );
}
