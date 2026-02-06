import { ReactNode, useState } from 'react';

import { ChevronDown } from 'lucide-react';

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';

export interface CollapsibleSectionProps {
  /** Section header. Pass a string for plain text, or ReactNode (e.g. SectionHeader with icon) for rich title */
  title?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  /** When provided with onOpenChange, makes the section controlled */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
  variant?: 'default' | 'inline';
}

export const CollapsibleSection = ({
  title,
  children,
  defaultOpen = true,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  className,
  variant = 'default',
}: CollapsibleSectionProps) => {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled =
    controlledOpen !== undefined && controlledOnOpenChange !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled
    ? controlledOnOpenChange
    : (value: boolean) => setInternalOpen(value);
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
            : 'w-full bg-neutral-100 dark:bg-neutral-900 px-5 py-3 text-left hover:bg-neutral-100 rounded-lg'
        )}
      >
        {!isInline &&
          title !== undefined &&
          title !== null &&
          (typeof title === 'string' ? (
            <h3 className='text-lg font-semibold text-foreground'>{title}</h3>
          ) : (
            title
          ))}
        <ChevronDown
          className={cn(
            'transition-transform duration-300',
            isInline ? 'size-4 text-muted-foreground' : 'size-6 text-muted-foreground',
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
