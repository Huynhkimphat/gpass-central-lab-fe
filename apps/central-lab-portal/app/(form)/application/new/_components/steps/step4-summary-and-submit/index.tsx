'use client';

import { useFormContext, useWatch } from 'react-hook-form';

import type { CentralLabApplicationData } from '@/app/(form)/application/new/_lib/schema';
import { StepContainer } from '@/components/central-lab-application-form/step-container';
import { InputController } from '@/components/form-controllers';

import { Step1ServiceSelectionData } from '../step1-service-selection/schema';
import { Step2ApplicantInformationData } from '../step2-applicant-information/schema';
import { Step3SampleData } from '../step3-sample/schema';
import FormPreviewDialog from './form-preview-dialog';
import { ImportantNotice } from './important-notice';
import { SummaryStep1 } from './summary-step-1';
import { SummaryStep2 } from './summary-step-2';
import { SummaryStep3 } from './summary-step-3';

interface Step4Props {
  onEditStep?: (step: number) => void;
}

export const Step4SummaryAndSubmit = ({ onEditStep }: Step4Props) => {
  const { control } = useFormContext<CentralLabApplicationData>();

  // Watch all form data for display
  const formData = useWatch({ control });

  const onHandleEdit = (step: number) => {
    if (onEditStep) {
      onEditStep(step);
    }
  };

  const { step1ServiceSelection, step2ApplicantInformation, step3Sample } = formData;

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
          step1ServiceSelection={step1ServiceSelection as Step1ServiceSelectionData}
        />

        <SummaryStep2
          onHandleEdit={onHandleEdit}
          step2ApplicantInformation={
            step2ApplicantInformation as Step2ApplicantInformationData
          }
        />

        <SummaryStep3
          onHandleEdit={onHandleEdit}
          step3Sample={step3Sample as Step3SampleData}
        />

        {/* Send By Field */}
        <InputController
          name='step4SummaryAndSubmit.sendBy'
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
