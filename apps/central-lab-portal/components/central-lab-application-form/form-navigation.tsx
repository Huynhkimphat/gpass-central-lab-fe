'use client';

import { useFormStep } from '@/app/(form)/application/new/_hooks/use-form-step';
import { FormSidebar } from '@/components/central-lab-application-form/form-sidebar';
import { MobileStepProgressBar } from '@/components/central-lab-application-form/mobile-step-progress-bar';

interface FormNavigationProps {
  currentStep?: number;
  totalSteps?: number;
  onStepClick?: (step: number) => void;
}

export const steps = [
  { id: 1, label: 'Select Service', description: 'Choose your testing services' },
  { id: 2, label: 'Your Information', description: 'Applicant and contact details' },
  { id: 3, label: 'Additional Information', description: 'Sample options and delivery' },
  { id: 4, label: 'Summary', description: 'Review and submit your application' },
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
    <>
      {/* Desktop sidebar */}
      <div className='hidden md:block sticky top-0 self-start h-screen'>
        <FormSidebar steps={steps} currentStep={currentStep} onStepClick={onStepClick} />
      </div>
      {/* Mobile progress bar */}
      <div className='block md:hidden sticky top-0 z-10 bg-background p-3'>
        <MobileStepProgressBar currentStep={currentStep} totalSteps={totalSteps} />
      </div>
    </>
  );
};
