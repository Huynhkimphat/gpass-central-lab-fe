/**
 * Simple Configuration Management
 *
 * Usage:
 * - Server: Use getConfig()
 * - Client: Use useConfig() hook which fetches from /api/config
 */
import { AppConfig } from '@/types/common';

/**
 * Parse boolean from string
 */
function toBool(value: string | undefined): boolean {
  return value === 'true' || value === '1';
}

/**
 * Get configuration - reads from environment variables (server-side only)
 */
export function getConfig(): AppConfig {
  return {
    basePath: '/green-passport',
    appEnv: process.env.GPASS_WEBSITE_DEPLOYMENT_ENV || 'development',
    assetDomain: process.env.GPASS_WEBSITE_ASSET_DOMAIN || '',
    publicDomain: process.env.GPASS_WEBSITE_PUBLIC_DOMAIN || '',
    cspAllowedDomain: process.env.GPASS_WEBSITE_CSP_ALLOWED_DOMAIN || '',
    apiUrl:
      `${process.env.GPASS_WEBSITE_API_DOMAIN}/green-passport` ||
      'http://localhost:3000/green-passport',
    featureFlags: {
      experimental: toBool(process.env.FEATURE_EXPERIMENTAL),
    },
    isLocalDev: toBool(process.env.GPASS_IS_LOCAL_DEV),
  };
}
