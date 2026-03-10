import { NotFound } from '@/app/(homepage)/home/_components/not-found';

import { Footer } from './_components/layout/footer';
import { Header } from './_components/layout/header';

export default async function Page() {
  return (
    <main className='min-h-screen w-full flex flex-col overflow-hidden'>
      <Header />
      <div className='h-(--header-height-mobile) md:h-(--header-height-pc) bg-transparent' />
      <NotFound />
      <Footer />
    </main>
  );
}
