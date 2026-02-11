'use client';

import { useFormStep } from '@/app/(form)/application/new/_hooks/use-form-step';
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
  const { currentStep: hookCurrentStep, goToStep } = useFormStep();

  const currentStep = propCurrentStep ?? hookCurrentStep;
  const onStepClick =
    propOnStepClick ?? ((step: number) => step < currentStep && goToStep(step));

  return (
    <div className='sticky top-0 z-50'>
      <Stepper steps={steps} currentStep={currentStep} onStepClick={onStepClick} />
    </div>
  );
};
