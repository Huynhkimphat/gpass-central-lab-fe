import { SummaryField } from '@/features/application-submit-form/steps/step4-summary-and-submit/summary-field';
import { SummaryStep1 } from '@/features/application-submit-form/steps/step4-summary-and-submit/summary-step-1';
import { SummaryStep2 } from '@/features/application-submit-form/steps/step4-summary-and-submit/summary-step-2';
import { SummaryStep3 } from '@/features/application-submit-form/steps/step4-summary-and-submit/summary-step-3';
import { ApplicationContent } from '@/types/application';

export const WizardViewContent = ({
  application,
}: {
  application: ApplicationContent;
}) => {
  return (
    <div className='flex flex-col gap-4 h-full min-h-[400px] border-2 border-dashed rounded-lg'>
      <SummaryStep1 step1LabTestInformation={application.step1LabTestInformation} />

      <SummaryStep2 step2Sample={application.step2Sample} />

      <SummaryStep3 step3Option={application.step3Option} />

      <div className='border border-gray-200 rounded-lg p-8 w-full'>
        <SummaryField
          label='Submitted by'
          value={application.step4SummaryAndSubmit.sendBy}
        />
      </div>
    </div>
  );
};
