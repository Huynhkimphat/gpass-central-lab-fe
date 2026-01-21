import { Step1Detail } from '@/features/application-detail/_components/steps-detail/step1-detail';
import { Step2Detail } from '@/features/application-detail/_components/steps-detail/step2-detail';
import { Step34Detail } from '@/features/application-detail/_components/steps-detail/step3-4-detail';
import { ApplicationContent } from '@/types/application';

export const WizardViewContent = ({
  application,
}: {
  application: ApplicationContent;
}) => {
  return (
    <div className='flex flex-col gap-4'>
      <Step1Detail data={application.step1LabTestInformation} />
      <Step2Detail data={application.step2Sample} />
      <Step34Detail
        step3Data={application.step3Option}
        step4Data={application.step4SummaryAndSubmit}
      />
    </div>
  );
};
