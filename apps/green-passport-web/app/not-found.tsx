import { NotFound } from '@/app/(main)/egap/_components/not-found';

export default async function Page() {
  return (
    <main className='min-h-screen w-full flex flex-col overflow-hidden'>
      <div className='h-(--header-height-mobile) md:h-(--header-height-pc) bg-transparent' />
      <NotFound />
    </main>
  );
}
