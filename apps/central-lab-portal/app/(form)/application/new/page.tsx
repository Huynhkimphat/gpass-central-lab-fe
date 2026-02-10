import { FormNavigation } from '@/components/central-lab-application-form/form-navigation';
import ConfigWrapper from '@/providers/config-wrapper';

import FormMain from './_components/form-main';

export default function NewApplicationPage() {
  return (
    <ConfigWrapper>
      <main className='min-h-screen bg-sidebar-accent'>
        <FormNavigation />
        <div className='py-4 px-4 md:py-8 md:px-6 mx-auto bg-sidebar-accent'>
          <div className='grid grid-cols-1 gap-8 max-w-7xl mx-auto'>
            {/* <aside className='md:col-span-4'>
            <div className='md:sticky top-28'>
              <FormHeader />
            </div>
          </aside> */}
            <div className='border rounded-lg '>
              <FormMain />
            </div>
          </div>
        </div>
      </main>
    </ConfigWrapper>
  );
}
