import { ApplicationContent } from '@/app/(form)/application/new/_lib/type';
import ScalableFormContainer from '@/components/application-detail/scalable-form-container';
import FormPrintViewContent from '@/components/form-print-view-content';

export const PrintViewContent = ({
  application,
}: {
  application: ApplicationContent;
}) => {
  return (
    <div className='flex h-full min-h-[400px] items-center justify-center border-2 border-dashed rounded-lg bg-background'>
      <ScalableFormContainer>
        <div id='printable-form' className='w-fit mx-auto'>
          <FormPrintViewContent application={application} />
        </div>
      </ScalableFormContainer>
    </div>
  );
};
