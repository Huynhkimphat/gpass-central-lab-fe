import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { Suspense } from 'react';

import { ThemeProvider } from '@/components/theme-provider';
import ConfigWrapper from '@/providers/config-wrapper';
import LocaleWrapper from '@/providers/locale-wrapper';

import './globals.css';

const poppins = Poppins({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: 'Green Passport Shared Post',
  description: 'Green Passport Shared Post',
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<LayoutProps>) {
  return (
    <html lang='en' translate='no' suppressHydrationWarning className={poppins.variable}>
      <body className='antialiased'>
        <Suspense fallback={null}>
          <ThemeProvider>
            <ConfigWrapper>
              <LocaleWrapper>{children}</LocaleWrapper>
            </ConfigWrapper>
          </ThemeProvider>
        </Suspense>
      </body>
    </html>
  );
}
