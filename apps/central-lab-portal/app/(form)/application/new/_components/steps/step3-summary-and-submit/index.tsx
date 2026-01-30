'use client';

import { useFormContext, useWatch } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { StepContainer } from '@/components/central-lab-application-form/step-container';
import { InputController } from '@/components/form-controllers';

import { Step1LabTestInformationData } from '../step1-lab-test-information/schema';
import { Step2SampleData } from '../step2-sample/schema';
import FormPreviewDialog from './form-preview-dialog';
import { ImportantNotice } from './important-notice';
import { SummaryStep1 } from './summary-step-1';
import { SummaryStep2 } from './summary-step-2';

interface Step3Props {
  onEditStep?: (step: number) => void;
}

export const Step3SummaryAndSubmit = ({ onEditStep }: Step3Props) => {
  const { control } = useFormContext<CentralLabApplicationData>();

  // Watch all form data for display
  const formData = useWatch({ control });

  const onHandleEdit = (step: number) => {
    if (onEditStep) {
      onEditStep(step);
    }
  };

  const { step1LabTestInformation, step2Sample } = formData;

  return (
    <StepContainer
      title='Summary and Submit'
      description='Please review your information before submitting'
    >
      <div className='space-y-7'>
        <ImportantNotice />

        <FormPreviewDialog />

        <SummaryStep1
          onHandleEdit={onHandleEdit}
          step1LabTestInformation={step1LabTestInformation as Step1LabTestInformationData}
        />

        <SummaryStep2
          onHandleEdit={onHandleEdit}
          step2Sample={step2Sample as Step2SampleData}
        />

        {/* Send By Field */}
        <InputController
          name='step3SummaryAndSubmit.sendBy'
          control={control}
          label='Send By'
          required
          placeholder='Enter your name (max 50 characters)'
          maxLength={50}
        />
      </div>
    </StepContainer>
  );
};
