/**
 * Synchronous Configuration Helper
 *
 * This module provides synchronous access to configuration values
 * for use at module initialization time (where async/await cannot be used).
 *
 * For full configuration, use getConfig() from ./config.ts
 */

/**
 * Parse boolean from string
 */
function toBool(value: string | undefined): boolean {
  return value === 'true' || value === '1';
}

/**
 * Get configuration synchronously - for module-level initialization only
 * Only includes values that are needed at module scope
 */
export function getConfigSync() {
  return {
    appEnv: process.env.GPASS_CENTRAL_LAB_DEPLOYMENT_ENV || 'development',
    isLocalDev: toBool(process.env.GPASS_IS_LOCAL_DEV),
    apiUrl:
      `${process.env.GPASS_CENTRAL_LAB_API_DOMAIN}/central-lab` ||
      'http://localhost:3000/central-lab',
  };
}
