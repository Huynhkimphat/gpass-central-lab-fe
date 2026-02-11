import { FormNavigation } from '@/components/central-lab-application-form/form-navigation';
import ConfigWrapper from '@/providers/config-wrapper';

import FormMain from './_components/form-main';

export default function NewApplicationPage() {
  return (
    <ConfigWrapper>
      <main className='min-h-screen'>
        <FormNavigation />
        <div className='py-4 px-4 md:py-6 md:px-6 mx-auto bg-sidebar-accent'>
          <div className='max-w-4xl mx-auto'>
            <FormMain />
          </div>
        </div>
      </main>
    </ConfigWrapper>
  );
}
