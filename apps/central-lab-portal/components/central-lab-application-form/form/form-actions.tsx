'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useFormStatus } from 'react-dom';

import { useCentralLabFormContext } from '@/components/central-lab-application-form/form/central-lab-form';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface FormActionsProps {
  children?: React.ReactNode;
}

/**
 * FormActions - Navigation buttons for Previous/Next/Submit
 * Uses context to determine which buttons to show
 * Uses sticky bottom positioning to stay visible within the content area
 */
export const FormActions = ({ children }: FormActionsProps) => {
  const { pending } = useFormStatus();
  const {
    isFirstStep,
    isLastStep,
    onPrevious,
    isSubmitting: contextSubmitting,
  } = useCentralLabFormContext();

  const isSubmitting = contextSubmitting || pending;

  return (
    <div
      className={cn(
        'sticky bottom-0 z-10 mt-auto py-4',
        'bg-background/95 backdrop-blur-sm'
      )}
    >
      {children ? (
        <div className='flex items-center justify-between'>{children}</div>
      ) : (
        <div className='flex items-center justify-between text-sm gap-3 md:gap-4'>
          <Button variant={'ghost'} className={'w-32'} size={'lg'} onClick={onPrevious}>
            <ArrowLeft className='size-4' />
            Go Back
          </Button>

          {!isLastStep ? (
            <Button type='submit' className={'w-32'} size={'lg'}>
              Next Step
              <ArrowRight className='size-4' />
            </Button>
          ) : (
            <Button type='submit' className={'w-32'} size={'lg'} disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
