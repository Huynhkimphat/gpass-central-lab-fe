import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { Suspense } from 'react';

import { Footer } from 'react-day-picker';

import { ThemeProvider } from '@/components/theme-provider';
import { Header } from '@/components/ui/header';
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
  title: 'Central Lab Portal',
  description: 'Central Laboratory Portal for Quality Control',
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<LayoutProps>) {
  return (
    <html lang='en' translate='no' suppressHydrationWarning className={poppins.variable}>
      <body className='antialiased'>
        <Suspense fallback={<>Loading...</>}>
          <ConfigWrapper>
            <LocaleWrapper>
              <ThemeProvider
                attribute='class'
                defaultTheme='system'
                enableSystem
                disableTransitionOnChange
              >
                <div className='flex min-h-screen flex-col'>
                  <Header />
                  <main className='flex-1 bg-gray-50'>{children}</main>
                  <Footer />
                </div>
              </ThemeProvider>
            </LocaleWrapper>
          </ConfigWrapper>
        </Suspense>
      </body>
    </html>
  );
}
