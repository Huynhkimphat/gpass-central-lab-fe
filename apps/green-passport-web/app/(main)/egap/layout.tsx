import type { Metadata, Viewport } from 'next';
import { Kanit, Poppins } from 'next/font/google';

import { keywords } from '@/lib/configs/keywords';
import { defaultLocale } from '@/lib/i18n';
import { getConsentSettings, getLocaleCookie } from '@/lib/utils/cookie';
import AppWrapper from '@/providers/app-wrapper';

import './globals.css';
import GTMScript from './gtm';

const kanit = Kanit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-kanit',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_DEPLOYMENT_ENV === 'development'
      ? 'http://localhost:5000'
      : 'https://gpass.bks.com'
  ),
  title: 'G-PASS - ระบบ Digital GAP ใช้งานง่าย สะดวก ด้วยเทคโนโลยี',
  description:
    'G-PASS ทำให้การรับรอง GAP เป็นเรื่องง่าย ใช้งานสะดวก บันทึกข้อมูลสวนด้วย AI พร้อมยืนยันคุณภาพที่ตรวจสอบได้และเชื่อถือได้ในตลาด',
  alternates: {
    canonical: 'https://gpass.bks.com',
  },
  keywords: keywords,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const localePromise = getLocaleCookie();
  const consentPromise = getConsentSettings();

  return (
    <html lang={defaultLocale}>
      <body className={`${kanit.variable} ${poppins.variable} antialiased gpass`}>
        {/* Google Tag Manager (noscript) */}
        <GTMScript />
        {/* End Google Tag Manager (noscript) */}

        <AppWrapper localePromise={localePromise} consentPromise={consentPromise}>
          {children}
        </AppWrapper>
      </body>
    </html>
  );
}
