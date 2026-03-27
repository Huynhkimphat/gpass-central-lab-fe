import { ApplicationContent } from '@/app/(form)/application/new/_lib/type';
import ScalableFormContainer from '@/components/application-detail/scalable-form-container';
import ViewPdfButton from '@/components/application-detail/view-pdf-button';
import FormPrintViewContent from '@/components/form-print-view-content';
import { Card } from '@/components/ui/card';

import { getPublicApplicationById } from './_lib/queries';
import ApplicationNotFound from './not-found';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PublicApplicationDetailPage({ params }: PageProps) {
  const { id } = await params;

  const response = await getPublicApplicationById(id);

  if (!response?.data) {
    return <ApplicationNotFound />;
  }

  const application = response.data;

  return (
    <div className='min-h-screen w-full bg-[#f8fafc] bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] bg-size-[20px_20px] py-8 px-4 md:py-12'>
      <div className='max-w-[1320px] mx-auto space-y-6'>
        {/* Header/Banner Section */}
        <div className='text-center space-y-2 mb-8'>
          <h1 className='text-3xl font-bold text-slate-900'>Application Detail</h1>
          <p className='text-slate-500'>
            Reference Number:{' '}
            <span className='font-semibold text-primary'>{application.number}</span>
          </p>
          <ViewPdfButton />
        </div>

        {/* Main Content Card */}
        <Card className='overflow-hidden border-none shadow-xl bg-white/80 backdrop-blur-sm'>
          <div className='p-4 md:p-8 flex flex-col items-center justify-center min-h-[600px]'>
            <ScalableFormContainer baseWidth={1280}>
              <div id='printable-form' className='w-fit mx-auto'>
                <FormPrintViewContent
                  application={application.content as unknown as ApplicationContent}
                />
              </div>
            </ScalableFormContainer>
          </div>
        </Card>

        {/* Footer Info */}
        <div className='text-center text-slate-400 text-sm py-4'>
          <p>© {new Date().getFullYear()} Central Laboratory (Thailand) Co., Ltd.</p>
          <p>This is a public view of your application details.</p>
        </div>
      </div>
    </div>
  );
}
