import { ApplicationContent } from '@/app/(form)/application/new/_lib/type';

import { Step1 } from './step1';
import { Step2 } from './step2';
import { Step3 } from './step3';
import { Step4 } from './step4';

export const WizardViewContent = ({
  application,
}: {
  application: ApplicationContent;
}) => {
  return (
    <div className='flex flex-col gap-4'>
      <Step1 data={application.step1ServiceSelection} />
      <Step2 data={application.step2ApplicantInformation} />
      <Step3 data={application.step3Sample} />
      <Step4 data={application.step4SummaryAndSubmit} />
    </div>
  );
};
