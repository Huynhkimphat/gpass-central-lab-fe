'use client';

import { StepContainer } from '@/components/central-lab-application-form/step-container';

import { CentralLabSection } from './_components/CentralLabSection';
import { ServiceSection } from './_components/ServiceSection';

export const Step1ServiceSelection = () => {
  return (
    <StepContainer
      title='Service Selection'
      description='Please select your service and central lab branch'
    >
      <CentralLabSection />
      <ServiceSection />
    </StepContainer>
  );
};
