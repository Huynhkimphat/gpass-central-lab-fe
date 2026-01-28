'use client';

import { StepContainer } from '@/components/central-lab-application-form/step-container';

import { CentralLabSection } from './_components/CentralLabSection';
import { ContactPersonSection } from './_components/ContactPersonSection';
import { ServiceSection } from './_components/ServiceSection';
import { TestReportSection } from './_components/TestReportSection';

export const Step1LabTestInformation = () => {
  return (
    <StepContainer
      title='Lab Test Information'
      description='Please provide your laboratory test information'
    >
      <ServiceSection />

      <CentralLabSection />

      <TestReportSection />

      <ContactPersonSection />
    </StepContainer>
  );
};
