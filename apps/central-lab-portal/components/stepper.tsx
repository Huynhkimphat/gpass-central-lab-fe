import { Check } from 'lucide-react';

import { cn } from '@/lib/utils';

import { Button } from './ui/button';

export interface Step {
  id: number;
  label: string;
}

export interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepId: number) => void;
  className?: string;
}

export const Stepper = ({ steps, currentStep, onStepClick, className }: StepperProps) => {
  return (
    <nav aria-label='Progress' className={cn('bg-background rounded-xl mt-2', className)}>
      <ol className='flex items-center p-2'>
        {steps.map((step, index) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;

          return (
            <li key={step.id} className={cn('flex items-center', index > 0 && 'flex-1')}>
              {/* Connector line */}
              {index > 0 && (
                <span
                  aria-hidden='true'
                  className={cn(
                    'h-px flex-1 mx-1.5',
                    isCompleted || isCurrent ? 'bg-primary' : 'bg-border'
                  )}
                />
              )}

              {/* Step pill */}
              <Button
                onClick={() => isCompleted && onStepClick?.(step.id)}
                disabled={!isCompleted}
                aria-current={isCurrent ? 'step' : undefined}
                className={cn(
                  isCurrent && 'bg-primary text-primary-foreground',
                  isCompleted && 'bg-primary/10 text-primary hover:bg-primary/20',
                  !isCurrent && !isCompleted && 'bg-muted text-muted-foreground'
                )}
              >
                {isCompleted ? <Check className='size-3.5' /> : step.id}
                <span className='hidden sm:inline'>{step.label}</span>
              </Button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
