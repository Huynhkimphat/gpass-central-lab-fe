/**
 * Simple Configuration Management
 *
 * Usage:
 * - Server: Use getConfig()
 * - Client: Use useConfig() hook which fetches from /api/config
 */

function toBool(value: string | undefined): boolean {
  return value === 'true' || value === '1';
}

/**
 * Get configuration - reads from environment variables (server-side only)
 * Synchronous since it only reads env vars - no async operations needed
 */
export async function getConfig() {
  return {
    basePath: '/central-lab',
    appEnv: process.env.GPASS_CENTRAL_LAB_DEPLOYMENT_ENV || 'development',
    assetDomain: process.env.GPASS_CENTRAL_LAB_ASSET_DOMAIN || '',
    publicDomain: process.env.GPASS_CENTRAL_LAB_PUBLIC_DOMAIN || '',
    authUrl:
      `${process.env.GPASS_CENTRAL_LAB_API_DOMAIN}/api` || 'http://localhost:3000/',
    apiUrl:
      `${process.env.GPASS_CENTRAL_LAB_API_DOMAIN}/central-lab/api` ||
      'http://localhost:3000/central-lab/api',
    featureFlags: {
      experimental: toBool(process.env.FEATURE_EXPERIMENTAL),
    },
    fileUploadUrl: process.env.GPASS_CENTRAL_LAB_PUBLIC_DOMAIN
      ? `${process.env.GPASS_CENTRAL_LAB_PUBLIC_DOMAIN.replace('central-lab', 'files')}`
      : '',
    uploadFileUrl: process.env.GPASS_CENTRAL_LAB_API_DOMAIN || '',
    googleMapsApiKey: String(process.env.GOOGLE_MAPS_API_KEY || ''),
    isLocalDev: toBool(process.env.GPASS_IS_LOCAL_DEV),
    wsUrl: process.env.GPASS_CENTRAL_LAB_API_DOMAIN
      ? `${process.env.GPASS_CENTRAL_LAB_API_DOMAIN.replace(/^http/, 'ws')}/central-lab/api/v1/ws/signaling`
      : 'ws://localhost:3000/api/v1/ws/signaling',
    token: String(process.env.DUMMY_ACCESS_TOKEN),
  };
}

export type AppConfig = Awaited<ReturnType<typeof getConfig>>;
