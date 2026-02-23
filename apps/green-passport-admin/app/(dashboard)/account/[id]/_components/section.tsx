'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  title: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export const Section = ({
  title,
  children,
  className,
  contentClassName,
}: SectionProps) => {
  return (
    <section className={cn('bg-white rounded-[20px] border border-border overflow-hidden shadow-sm', className)}>
      <div className='px-8 py-4 border-b border-border bg-muted/5'>
        <h3 className='text-base font-semibold text-foreground'>{title}</h3>
      </div>
      <div className={cn('p-8', contentClassName)}>
        {children}
      </div>
    </section>
  );
};
