import { cn } from '@/lib/utils';

export const SectionTitle = ({
  title,
  className,
}: {
  title: string;
  className?: string;
}) => {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className='w-1 h-6 bg-primary rounded-full' />
      <h3 className='text-xl font-semibold text-slate-900 dark:text-accent-foreground'>
        {title}
      </h3>
    </div>
  );
};
