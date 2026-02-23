import type { Metadata } from 'next';
import { Public_Sans } from 'next/font/google';
import { Suspense } from 'react';

import { ThemeProvider } from '@/components/theme-provider';
import LocaleWrapper from '@/providers/locale-wrapper';

import './globals.css';

const publicSans = Public_Sans({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-public-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.GPASS_GREEN_PASSPORT_ADMIN_PUBLIC_DOMAIN || 'http://localhost:3000'
  ),
  title: 'Central Lab Portal',
  description: 'Central Laboratory Portal for Quality Control',
};

interface LayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: Readonly<LayoutProps>) {
  return (
    <html
      lang='en'
      translate='no'
      suppressHydrationWarning
      className={publicSans.variable}
    >
      <body className='antialiased'>
        <Suspense fallback={null}>
          <ThemeProvider
            attribute='class'
            defaultTheme='system'
            enableSystem
            disableTransitionOnChange
          >
            <LocaleWrapper>{children}</LocaleWrapper>
          </ThemeProvider>
        </Suspense>
      </body>
    </html>
  );
}
