import { Footer } from './footer';
import { Header } from './header';
import LayoutWrapperClient from './layout-wrapper-client';

interface LayoutWrapperProps {
  children: React.ReactNode;
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <LayoutWrapperClient header={<Header />} footer={<Footer />}>
      {children}
    </LayoutWrapperClient>
  );
}
