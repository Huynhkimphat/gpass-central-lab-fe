import { cn } from '@/lib/utils';

export const SectionTitle = ({
  title,
  className,
}: {
  title: string;
  className?: string;
}) => {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className='w-1 h-5 bg-primary rounded-full' />
      <h2 className='font-semibold text-foreground'>{title}</h2>
    </div>
  );
};
