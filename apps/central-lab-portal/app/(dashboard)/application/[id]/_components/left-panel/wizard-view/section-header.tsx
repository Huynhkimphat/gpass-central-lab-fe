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
      <div className='p-2 bg-primary/10 border border-slate-100 rounded-lg'>
        <Icon className='size-5 text-primary' />
      </div>
      <h3 className='font-bold text-slate-800 text-xl'>{title}</h3>
    </div>
  );
}
