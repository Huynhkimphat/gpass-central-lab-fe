import { headers } from 'next/headers';

/**
 * Server-side mobile detection using User-Agent header
 * This runs on the server during SSR, eliminating client-side detection delays
 *
 * @returns true if the request is from a mobile device
 */
export async function isMobileDevice(): Promise<boolean> {
  const headersList = await headers();
  const userAgent = headersList.get('user-agent') || '';

  // Mobile device patterns
  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

  return mobileRegex.test(userAgent);
}

