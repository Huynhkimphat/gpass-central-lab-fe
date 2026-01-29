import { NotFound } from '@/components/not-found';

export default async function Page() {
  return (
    <main className='min-h-screen w-full flex flex-col overflow-hidden'>
      <NotFound />
    </main>
  );
}
