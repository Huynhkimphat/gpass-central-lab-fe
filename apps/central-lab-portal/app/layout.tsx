import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { Suspense } from 'react';

import { RedirectPage } from '@/components/redirect-page';
import { ThemeProvider } from '@/components/theme-provider';
import { preloadedDictionaries } from '@/lib/i18n-dictionaries';
import { AuthTransitionProvider } from '@/providers/auth-transition-context';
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
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange
        >
          <Suspense fallback={null}>
            <ConfigWrapper>
              <LocaleWrapper dictionaries={preloadedDictionaries}>
                <AuthTransitionProvider>{children}</AuthTransitionProvider>
              </LocaleWrapper>
            </ConfigWrapper>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}
