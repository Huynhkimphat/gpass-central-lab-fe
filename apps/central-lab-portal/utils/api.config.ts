import { getConfig } from '@/lib/config';

// API Version Type for Type Safety
export type ApiVersion = 'v1' | 'v2';

/**
 * Create versioned API endpoint URL
 * @param path - The endpoint path (e.g., 'dashboard/chart/total-shipment')
 * @param version - The API version ('v1' or 'v2')
 * @returns Full API URL with version prefix
 */

export const apiCentralLab = (path: string, version: ApiVersion): string => {
  const cleanPath = path.replace(/^\//, '');
  return `${process.env.GPASS_CENTRAL_LAB_API_DOMAIN}/central-lab/api/${version}/${cleanPath}`;
};

export const apiOryAuth = (path: string, version: ApiVersion): string => {
  const cleanPath = path.replace(/^\//, '');
  return `${process.env.GPASS_CENTRAL_LAB_API_DOMAIN}/api/${version}/${cleanPath}`;
};
