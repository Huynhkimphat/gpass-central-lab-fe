import { Step1 } from '@/features/application-detail/_components/steps-detail/step1';
import { Step2 } from '@/features/application-detail/_components/steps-detail/step2';
import { Step3 } from '@/features/application-detail/_components/steps-detail/step3';
import { Step4 } from '@/features/application-detail/_components/steps-detail/step4';
import { ApplicationContent } from '@/types/application';

export const WizardViewContent = ({
  application,
}: {
  application: ApplicationContent;
}) => {
  return (
    <div className='flex flex-col gap-4'>
      <Step1 data={application.step1LabTestInformation} />
      <Step2 data={application.step2Sample} />
      <Step3 data={application.step3Option} />
      <Step4 data={application.step4SummaryAndSubmit} />
    </div>
  );
};
