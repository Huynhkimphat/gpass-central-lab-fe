'use client';

// import { useFormContext } from 'react-hook-form';
import { StepContainer } from '@/components/central-lab-application-form/step-container';

// import { CentralLabApplicationData } from '../../../_lib/schema';
import { ServiceSelectionNew } from './_components/ServiewNew';

export const Step1ServiceSelection = () => {
  // const { watch } = useFormContext<CentralLabApplicationData>();
  // const selectedCentralLab = watch('step1ServiceSelection.centralLabBranch');
  return (
    <StepContainer>
      <ServiceSelectionNew
        onCentralLabChange={(labId) => {
          console.log('Central lab changed to:', labId);
        }}
      />
    </StepContainer>
  );
};
