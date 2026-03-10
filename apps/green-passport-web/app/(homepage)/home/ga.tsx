import { GoogleAnalytics } from '@next/third-parties/google';

import { appConfigs } from '@/lib/configs/app-config';

export default function GA() {
  const gaId = appConfigs.gaId;

  if (!gaId) return null;

  return <GoogleAnalytics gaId={gaId} />;
}
