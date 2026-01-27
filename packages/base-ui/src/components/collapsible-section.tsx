import * as React from 'react';

import { ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils/tw';

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './collapsible';

export interface CollapsibleSectionProps {
  title?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
  variant?: 'default' | 'inline';
}

export const CollapsibleSection = ({
  title,
  children,
  defaultOpen = true,
  className,
  variant = 'default',
}: CollapsibleSectionProps) => {
  const [open, setOpen] = React.useState(defaultOpen);
  const isInline = variant === 'inline';

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className={cn(!isInline && 'border border-gray-200 rounded-lg', className)}
    >
      <CollapsibleTrigger
        className={cn(
          'flex items-center justify-between transition-colors',
          isInline
            ? 'p-0'
            : 'w-full bg-gray-50 px-5 py-3 text-left hover:bg-gray-100 rounded-t-lg'
        )}
      >
        {!isInline && title && (
          <h3 className='text-lg font-semibold text-gray-900'>{title}</h3>
        )}
        <ChevronDown
          className={cn(
            'transition-transform duration-300',
            isInline ? 'size-4 text-muted-foreground' : 'size-6 text-gray-600',
            open && 'rotate-180'
          )}
          aria-hidden='true'
        />
      </CollapsibleTrigger>
      <CollapsibleContent className='overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down'>
        <div className={cn(isInline ? 'pt-2' : 'p-5 space-y-5')}>{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
};
