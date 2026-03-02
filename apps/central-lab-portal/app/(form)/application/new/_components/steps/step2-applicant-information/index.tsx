'use client';

import { StepContainer } from '@/components/central-lab-application-form/step-container';

import { ContactPersonSection } from './_components/ContactPersonSection';
import { TestReportSection } from './_components/TestReportSection';

export const Step2ApplicantInformation = () => {
  return (
    <StepContainer
      title='Applicant Information'
      description='Please provide applicant and contact person information'
    >
      <TestReportSection />
      <ContactPersonSection />
    </StepContainer>
  );
};
