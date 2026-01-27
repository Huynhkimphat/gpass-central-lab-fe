import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { NotFound } from '@/components/not-found';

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
