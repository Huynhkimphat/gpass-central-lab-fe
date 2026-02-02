import * as React from 'react';

import clsx from 'clsx';
import { Check } from 'lucide-react';

export interface Step {
  id: number;
  label: string;
  description?: string;
}

export interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepId: number) => void;
  className?: string;
}

export const Stepper = ({ steps, currentStep, onStepClick, className }: StepperProps) => {
  const handleStepClick = (stepId: number) => {
    // Only allow clicking on completed steps
    if (stepId < currentStep && onStepClick) {
      onStepClick(stepId);
    }
  };

  return (
    <nav
      aria-label='Progress'
      className={clsx('w-full border border-border bg-white rounded-none', className)}
    >
      <ol className='flex items-stretch divide-x divide-border'>
        {steps.map((step) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;
          const isPending = step.id > currentStep;
          const isClickable = isCompleted;

          return (
            <li key={step.id} className='flex-1'>
              <button
                type='button'
                onClick={() => handleStepClick(step.id)}
                disabled={!isClickable}
                className={clsx(
                  'flex w-full h-full items-center gap-4 p-5 text-left transition-all duration-200 relative',
                  {
                    'bg-primary text-primary-foreground': isCurrent,
                    'bg-white text-muted-foreground': !isCurrent,
                    'cursor-pointer hover:bg-muted/50': isClickable && !isCurrent,
                    'cursor-not-allowed': !isClickable && !isCurrent,
                  }
                )}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <div
                  className={clsx(
                    'flex size-9 shrink-0 items-center justify-center border-2 text-sm font-bold transition-colors rounded-full',
                    {
                      'border-primary-foreground bg-primary-foreground text-primary':
                        isCurrent,
                      'border-primary bg-primary text-primary-foreground':
                        isCompleted && !isCurrent,
                      'border-border bg-white text-muted-foreground': isPending,
                    }
                  )}
                >
                  {isCompleted && !isCurrent ? (
                    <Check className='size-5' aria-hidden='true' />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>
                <div className='flex flex-col min-w-0'>
                  <span
                    className={clsx(
                      'text-sm font-bold uppercase tracking-wider truncate',
                      {
                        'text-primary-foreground': isCurrent,
                        'text-foreground': isCompleted && !isCurrent,
                        'text-muted-foreground': isPending,
                      }
                    )}
                  >
                    {step.label}
                  </span>
                  {step.description && (
                    <span
                      className={clsx('mt-1 text-xs line-clamp-1 opacity-80', {
                        'text-primary-foreground': isCurrent,
                        'text-muted-foreground': !isCurrent,
                      })}
                    >
                      {step.description}
                    </span>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
