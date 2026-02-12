import { FormNavigation } from '@/components/central-lab-application-form/form-navigation';
import ConfigWrapper from '@/providers/config-wrapper';

import FormMain from './_components/form-main';

export default function NewApplicationPage() {
  return (
    <ConfigWrapper>
      <main className='min-h-screen flex flex-col md:flex-row'>
        <FormNavigation />
        <div className='flex-1 bg-background'>
          <div className='max-w-4xl mx-auto px-4 py-6'>
            <FormMain />
          </div>
        </div>
      </main>
    </ConfigWrapper>
  );
}
