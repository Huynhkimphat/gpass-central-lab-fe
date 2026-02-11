'use client';

import { useFormStep } from '@/app/(form)/application/new/_hooks/use-form-step';
import { MobileStepProgressBar } from '@/components/central-lab-application-form/mobile-step-progress-bar';
import { Stepper } from '@/components/stepper';

interface FormNavigationProps {
  currentStep?: number;
  totalSteps?: number;
  onStepClick?: (step: number) => void;
}

const steps = [
  { id: 1, label: 'Service Selection' },
  { id: 2, label: 'Customer Information' },
  { id: 3, label: 'Additional Information' },
  { id: 4, label: 'Summary' },
];

export const FormNavigation = ({
  currentStep: propCurrentStep,
  onStepClick: propOnStepClick,
}: FormNavigationProps) => {
  const { currentStep: hookCurrentStep, totalSteps, goToStep } = useFormStep();

  const currentStep = propCurrentStep ?? hookCurrentStep;
  const onStepClick =
    propOnStepClick ?? ((step: number) => step < currentStep && goToStep(step));

  return (
    <div className='sticky top-0 z-50'>
      {/* Desktop stepper */}
      <div className='hidden sm:block'>
        <Stepper steps={steps} currentStep={currentStep} onStepClick={onStepClick} />
      </div>
      {/* Mobile progress bar */}
      <div className='block sm:hidden bg-background p-3'>
        <MobileStepProgressBar currentStep={currentStep} totalSteps={totalSteps} />
      </div>
    </div>
  );
};
