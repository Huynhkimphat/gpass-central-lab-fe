import { appConfigs } from '@/lib/configs/app-config';

export default function GTMScript() {
  const gtmId = appConfigs.gtmId;

  if (!gtmId) {
    return null;
  }

  return (
    <>
      <noscript>
        {
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height='0'
            width='0'
            style={{ display: 'none', visibility: 'hidden' }}
          />
        }
      </noscript>
    </>
  );
}
