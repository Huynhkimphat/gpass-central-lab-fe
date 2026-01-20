import ScalableFormContainer from '@/components/application-detail/scalable-form-container';
import ApplicationDetail from '@/features/application-detail';
import { ApplicationContent } from '@/types/application';

export const PrintViewContent = ({
  application,
}: {
  application: ApplicationContent;
}) => {
  return (
    <div className='flex h-full min-h-[400px] items-center justify-center border-2 border-dashed rounded-lg'>
      <ScalableFormContainer baseWidth={1280}>
        <ApplicationDetail data={application} className='shadow-none border-none' />
      </ScalableFormContainer>
    </div>
  );
};
