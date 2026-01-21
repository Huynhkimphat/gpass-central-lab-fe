'use client';

import { cn } from '@/lib/utils';

import { SidebarTrigger, useSidebar } from './ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';

interface SidebarToggleProps {
  className?: string;
}

export function SidebarToggle({ className }: SidebarToggleProps) {
  const { state, isMobile } = useSidebar();
  const isExpanded = state === 'expanded';

  return (
    <Tooltip>
      <TooltipTrigger render={<SidebarTrigger className={cn(className)} />} />
      <TooltipContent side='right' className='**:data-[slot=tooltip-arrow]:hidden'>
        {isMobile ? 'Open sidebar' : isExpanded ? 'Close sidebar' : 'Open sidebar'}
      </TooltipContent>
    </Tooltip>
  );
}
