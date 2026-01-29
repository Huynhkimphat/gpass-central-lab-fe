export const appConfigs = {
  getStartedDomain: process.env.NEXT_PUBLIC_GET_STARTED_DOMAIN || 'http://localhost:3000',
  environment: process.env.NEXT_PUBLIC_DEPLOYMENT_ENV || 'development',
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || '',
  gaId: process.env.NEXT_PUBLIC_GOOGLE_ID || '',
};
