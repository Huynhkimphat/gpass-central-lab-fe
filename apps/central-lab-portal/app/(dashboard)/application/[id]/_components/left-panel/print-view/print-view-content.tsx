import ApplicationDetail from '@/app/(dashboard)/application/[id]';
import { ApplicationContent } from '@/app/(form)/application/new/_lib/type';
import ScalableFormContainer from '@/components/application-detail/scalable-form-container';

export const PrintViewContent = ({
  application,
}: {
  application: ApplicationContent;
}) => {
  return (
    <div className='flex h-full min-h-[400px] items-center justify-center border-2 border-dashed rounded-lg'>
      <ScalableFormContainer>
        <ApplicationDetail data={application} className='shadow-none border-none' />
      </ScalableFormContainer>
    </div>
  );
};
