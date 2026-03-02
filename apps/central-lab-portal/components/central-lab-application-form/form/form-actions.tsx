'use client';

import { useCallback, useRef } from 'react';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useFormStatus } from 'react-dom';

import { useCentralLabFormContext } from '@/components/central-lab-application-form/form/central-lab-form';
import { cn } from '@/lib/utils';

interface FormActionsProps {
  children?: React.ReactNode;
}

/**
 * FormActions - Navigation buttons for Previous/Next/Submit
 * Uses context to determine which buttons to show
 * Includes sticky behavior when not scrolled to the bottom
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
  const containerRef = useRef<HTMLDivElement>(null);

  const renderButtons = useCallback(
    (isStickyMode = false) => {
      if (children) {
        return (
          <div
            className={cn('flex items-center justify-between', !isStickyMode && 'pt-6 ')}
          >
            {children}
          </div>
        );
      }

      return (
        <div
          className={cn(
            'flex items-center justify-between text-lg gap-6 md:gap-8',
            !isStickyMode && 'pt-6 '
          )}
        >
          <button
            type='button'
            onClick={onPrevious}
            className={cn(
              'flex items-center justify-center gap-2 px-3 py-2 w-[30%] text-muted-foreground bg-background border-2 rounded-lg hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors',
              isFirstStep && 'invisible'
            )}
          >
            <ArrowLeft className='size-5' />
            Previous
          </button>

          {!isLastStep ? (
            <button
              type='submit'
              className='flex items-center justify-center gap-2 px-3 py-2 w-[30%] border-2 border-primary bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-semibold shadow-sm'
            >
              Next
              <ArrowRight className='size-5' />
            </button>
          ) : (
            <button
              type='submit'
              disabled={isSubmitting}
              className='p-3 bg-primary border border-primary justify-center text-primary-foreground w-[30%] rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm'
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>
          )}
        </div>
      );
    },
    [children, isFirstStep, isLastStep, onPrevious, isSubmitting]
  );

  return (
    <>
      {/* Static buttons displayed at the bottom of the form */}
      <div ref={containerRef} className='mt-auto'>
        <div className={cn('transition-all duration-300', 'opacity-100 visible')}>
          {renderButtons(false)}
        </div>
      </div>
    </>
  );
};
