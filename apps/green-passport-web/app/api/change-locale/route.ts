import { NextRequest, NextResponse } from 'next/server';

import { serialize } from 'cookie';

import { Locale, defaultLocale, locales } from '@/lib/i18n';

export async function PUT(req: NextRequest) {
  const { locale } = await req.json();

  if (typeof locale !== 'string' || !locales.includes(locale as Locale)) {
    return NextResponse.json(
      { message: 'Invalid locale. Allowed: th, en' },
      { status: 400 }
    );
  }

  const cookie = serialize('NEXT_LOCALE', locale || defaultLocale, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 365, // 1 year
  });

  const response = NextResponse.json({ message: `Locale set to ${locale}` });
  response.headers.set('Set-Cookie', cookie);
  return response;
}
