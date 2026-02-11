'use client';

import { StepContainer } from '@/components/central-lab-application-form/step-container';

import { ServiceSelectionNew } from './_components/ServiewNew';

interface Step1ServiceSelectionProps {
  onContinue?: () => void;
}

export const Step1ServiceSelection = ({ onContinue }: Step1ServiceSelectionProps) => {
  return (
    <StepContainer>
      <ServiceSelectionNew
        onCentralLabChange={(labId) => {
          console.log('Central lab changed to:', labId);
        }}
        onContinue={onContinue}
      />
    </StepContainer>
  );
};
