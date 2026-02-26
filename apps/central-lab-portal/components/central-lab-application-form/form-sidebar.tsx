'use client';

import Link from 'next/link';

import { IconChevronLeft } from '@tabler/icons-react';
import { Check } from 'lucide-react';

import { cn } from '@/lib/utils';

import { Button } from '../ui/button';

export interface FormSidebarStep {
  id: number;
  label: string;
  description?: string;
}

interface FormSidebarProps {
  steps: FormSidebarStep[];
  currentStep: number;
  onStepClick?: (stepId: number) => void;
  className?: string;
}

export const FormSidebar = ({
  steps,
  currentStep,
  onStepClick,
  className,
}: FormSidebarProps) => {
  return (
    <nav
      aria-label='Form progress'
      className={cn(
        'w-72 h-screen bg-card border-r border-border p-6 flex flex-col',
        className
      )}
    >
      <ol className='flex flex-col flex-1'>
        {steps.map((step, index) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;
          const isUpcoming = step.id > currentStep;
          const isLast = index === steps.length - 1;

          return (
            <li key={step.id} className='flex gap-3'>
              {/* Left column: circle + connector line */}
              <div className='flex flex-col items-center'>
                <button
                  type='button'
                  onClick={() => isCompleted && onStepClick?.(step.id)}
                  disabled={!isCompleted}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={cn(
                    'flex items-center justify-center size-9 rounded-full text-sm font-medium shrink-0 transition-colors border-2',
                    isCurrent && 'bg-primary text-primary-foreground border-primary',
                    isCompleted &&
                      'bg-primary/10 text-primary border-primary cursor-pointer hover:bg-primary/20',
                    isUpcoming && 'bg-muted text-muted-foreground border-border'
                  )}
                >
                  {isCompleted ? <Check className='size-4' /> : step.id}
                </button>

                {/* Vertical connector line */}
                {!isLast && (
                  <span
                    aria-hidden='true'
                    className={cn(
                      'w-px flex-1 min-h-8 my-1',
                      isCompleted ? 'bg-primary' : 'bg-border'
                    )}
                  />
                )}
              </div>

              {/* Right column: label + description */}
              <div className={cn('pt-1.5', !isLast && 'pb-8')}>
                <p
                  className={cn(
                    'text-sm font-medium leading-tight',
                    isCurrent && 'text-primary font-semibold',
                    isCompleted && 'text-foreground',
                    isUpcoming && 'text-muted-foreground'
                  )}
                >
                  {step.label}
                </p>
                {step.description && (
                  <p className='text-xs text-muted-foreground mt-1'>{step.description}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <Button
        variant='ghost'
        className='hover:bg-accent'
        render={
          <span className='mt-6 inline-flex items-center gap-2'>
            <IconChevronLeft className='size-4' />
            <Link href={'/application'}>Back to Dashboard</Link>
          </span>
        }
      ></Button>
    </nav>
  );
};
