import { FormNavigation } from '@/components/central-lab-application-form/form-navigation';

import FormHeader from './_components/form-header';
import FormMain from './_components/form-main';

export default function NewApplicationPage() {
  return (
    <main className='min-h-screen bg-gray-50'>
      <FormNavigation />
      <div className='py-4 px-4 md:py-8 md:px-6 mx-auto max-w-[1440px]'>
        <div className='grid grid-cols-1 md:grid-cols-12 gap-8'>
          <aside className='md:col-span-4'>
            <div className='md:sticky top-28'>
              <FormHeader />
            </div>
          </aside>
          <div className='md:col-span-8 shadow-md'>
            <FormMain />
          </div>
        </div>
      </div>
    </main>
  );
}
