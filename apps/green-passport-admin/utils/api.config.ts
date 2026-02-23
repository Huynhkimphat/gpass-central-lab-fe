import { getConfig } from '@/lib/config';

// API Version Type for Type Safety
export type ApiVersion = 'v1' | 'v2';

/**
 * Create versioned API endpoint URL
 * @param path - The endpoint path (e.g., 'dashboard/chart/total-shipment')
 * @param version - The API version ('v1' or 'v2')
 * @returns Full API URL with version prefix
 */

export const apiGreenPassportAdmin = (path: string, version: ApiVersion): string => {
  const cleanPath = path.replace(/^\//, '');
  return `${process.env.GPASS_GREEN_PASSPORT_ADMIN_API_DOMAIN}/api/${version}/${cleanPath}`;
};

export const apiCommunityAdmin = (path: string, version: ApiVersion): string => {
  const cleanPath = path.replace(/^\//, '');
  return `${process.env.GPASS_GREEN_PASSPORT_ADMIN_API_DOMAIN}/community/api/${version}/${cleanPath}`;
};

export const apiCoreAdmin = (path: string, version: ApiVersion): string => {
  const cleanPath = path.replace(/^\//, '');
  return `${process.env.GPASS_GREEN_PASSPORT_ADMIN_API_DOMAIN}/core/api/${version}/${cleanPath}`;
};

// There are some api without base path or version
// Currently is used for handling files
export const api = (path: string): string => {
  const cleanPath = path.replace(/^\//, '');
  return `${process.env.GPASS_GREEN_PASSPORT_ADMIN_API_DOMAIN}/${cleanPath}`;
};
