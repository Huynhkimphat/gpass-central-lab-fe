'use client';

import { FormProvider } from '@/app/(form)/application/new/_components/context';
import { CentralLabForm } from '@/components/central-lab-application-form/form';
import { FormNavigation } from '@/components/central-lab-application-form/form-navigation';

import { useFormSubmit } from '../_hooks/use-form-submit';
import { Step1LabTestInformation } from './steps/step1-lab-test-information';
import { Step2Sample } from './steps/step2-sample';
import { Step3Option } from './steps/step3-option';
import { Step4SummaryAndSubmit } from './steps/step4-summary-and-submit';

export default function FormMain() {
  const {
    methods,
    currentStep,
    totalSteps,
    isFirstStep,
    isLastStep,
    handleNext,
    prevStep,
    goToStep,
    handleFormChange,
    onSubmit,
    isSubmitting,
  } = useFormSubmit();
  return (
    <FormProvider methods={methods}>
      <div className='bg-white rounded-lg shadow-sm p-5 md:p-6 mb-6'>
        <FormNavigation
          currentStep={currentStep}
          totalSteps={totalSteps}
          onStepClick={(step) => step < currentStep && goToStep(step)}
        />
      </div>

      <CentralLabForm
        onSubmit={
          isLastStep
            ? onSubmit
            : (e) => {
                e.preventDefault();
                handleNext();
              }
        }
        onChange={handleFormChange}
        currentStep={currentStep}
        totalSteps={totalSteps}
        isFirstStep={isFirstStep}
        isLastStep={isLastStep}
        onPrevious={prevStep}
        onNext={handleNext}
        isSubmitting={isSubmitting}
        className='bg-white rounded-lg shadow-sm p-5 md:p-6'
      >
        <CentralLabForm.Content>
          {currentStep === 1 && <Step1LabTestInformation />}
          {currentStep === 2 && <Step2Sample />}
          {currentStep === 3 && <Step3Option />}
          {currentStep === 4 && <Step4SummaryAndSubmit onEditStep={goToStep} />}
        </CentralLabForm.Content>
        <CentralLabForm.Actions />
      </CentralLabForm>
    </FormProvider>
  );
}
