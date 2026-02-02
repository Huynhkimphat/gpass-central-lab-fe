import { SharedHeader } from '@/components/shared-header';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: Readonly<MainLayoutProps>) {
  return (
    <div className='flex min-h-screen flex-col'>
      <SharedHeader />
      <main className='flex-1 bg-gray-100'>{children}</main>
    </div>
  );
}
