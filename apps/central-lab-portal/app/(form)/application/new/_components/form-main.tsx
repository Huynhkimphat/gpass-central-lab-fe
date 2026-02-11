'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

import { FormProvider } from '@/app/(form)/application/new/_components/context';
import { CentralLabForm } from '@/components/central-lab-application-form/form';

import { stripAutoFilled, useFormSubmit } from '../_hooks/use-form-submit';
import { Step1ServiceSelection } from './steps/step1-service-selection';
import { Step2ApplicantInformation } from './steps/step2-applicant-information';
import { Step3Sample } from './steps/step3-sample';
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
        className='bg-background rounded-lg shadow-sm p-4 md:p-5'
      >
        <CentralLabForm.Content>
          {currentStep === 1 && <Step1ServiceSelection onContinue={handleNext} />}
          {currentStep === 2 && <Step2ApplicantInformation />}
          {currentStep === 3 && <Step3Sample />}
          {currentStep === 4 && <Step4SummaryAndSubmit onEditStep={goToStep} />}
        </CentralLabForm.Content>
        {!isFirstStep && <CentralLabForm.Actions />}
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
