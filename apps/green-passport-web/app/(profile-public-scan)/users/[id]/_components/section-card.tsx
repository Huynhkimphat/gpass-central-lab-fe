import React from 'react';
import { cn } from '@/lib/utils';

interface SectionCardProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionCard = ({ children, className }: SectionCardProps) => {
  return (
    <div
      className={cn(
        'w-full bg-white rounded-2xl p-4 shadow-sm border border-[#E5E7EB]',
        className
      )}
    >
      {children}
    </div>
  );
};
