import type * as React from 'react';

import clsx from 'clsx';

interface StepContainerProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export const StepContainer = ({
  title,
  description,
  children,
  className,
}: StepContainerProps) => {
  return (
    <div className={clsx('w-full', className)}>
      <div className='mb-4'>
        <h2 className='text-xl font-semibold text-primary mb-1'>{title}</h2>
        {description && <p className='text-sm text-muted-foreground'>{description}</p>}
      </div>
      <div className='space-y-6'>{children}</div>
    </div>
  );
};
