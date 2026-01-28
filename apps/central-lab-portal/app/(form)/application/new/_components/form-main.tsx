'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

import { FormProvider } from '@/app/(form)/application/new/_components/context';
import { CentralLabForm } from '@/components/central-lab-application-form/form';
import { FormNavigation } from '@/components/central-lab-application-form/form-navigation';

import { stripAutoFilled, useFormSubmit } from '../_hooks/use-form-submit';
import { Step1LabTestInformation } from './steps/step1-lab-test-information';
import { Step2Sample } from './steps/step2-sample';
import { Step3Option } from './steps/step3-option';
import { Step4SummaryAndSubmit } from './steps/step4-summary-and-submit';

const PaymentDialog = dynamic(() =>
  import('./payment-dialog').then((mod) => mod.PaymentDialog)
);
const TrackingInfoDialog = dynamic(() =>
  import('./tracking-info-dialog').then((mod) => mod.TrackingInfoDialog)
);

export default function FormMain() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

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
    isPaymentDialogOpen,
    setIsPaymentDialogOpen,
    isTrackingInfoDialogOpen,
    setIsTrackingInfoDialogOpen,
    trackingId,
    handlePaymentSuccess,
    pendingData,
  } = useFormSubmit();

  if (!isMounted) {
    return null;
  }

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

      <PaymentDialog
        open={isPaymentDialogOpen}
        onOpenChange={setIsPaymentDialogOpen}
        onPaymentSuccess={handlePaymentSuccess}
        payerName={stripAutoFilled(pendingData?.step4SummaryAndSubmit?.sendBy)}
      />

      <TrackingInfoDialog
        open={isTrackingInfoDialogOpen}
        onOpenChange={setIsTrackingInfoDialogOpen}
        trackingId={trackingId}
      />
    </FormProvider>
  );
}
