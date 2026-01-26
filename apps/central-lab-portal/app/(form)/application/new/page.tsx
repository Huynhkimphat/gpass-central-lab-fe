import FormHeader from './_components/form-header';
import FormMain from './_components/form-main';

export default function NewApplicationPage() {
  return (
    <main className='min-h-screen'>
      <div className='min-h-screen bg-gray-50 py-4 px-4 md:py-8 md:px-6'>
        <div className='mx-auto max-w-4xl'>
          <FormHeader />
          <FormMain />
        </div>
      </div>
    </main>
  );
}
