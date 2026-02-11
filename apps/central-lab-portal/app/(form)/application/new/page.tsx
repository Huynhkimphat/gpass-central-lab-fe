import { FormNavigation } from '@/components/central-lab-application-form/form-navigation';
import ConfigWrapper from '@/providers/config-wrapper';

import FormMain from './_components/form-main';

export default function NewApplicationPage() {
  return (
    <ConfigWrapper>
      <main className='min-h-screen'>
        <FormNavigation />
        <div className='bg-background py-0 px-4 border max-w-4xl mx-auto rounded-xl'>
          <FormMain />
        </div>
      </main>
    </ConfigWrapper>
  );
}
