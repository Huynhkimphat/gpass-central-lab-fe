export type AcceptFileTypes = 'application/pdf' | 'image/png' | 'image/jpeg';

export type SearchParamsAsString<T> = {
  [K in keyof T]: string;
};

export type QueryParamsFilter = Record<string, unknown>;

export interface Sort {
  field: string;
  direction: 'asc' | 'desc' | null;
}

export interface AppImage {
  id: string;
  filenameDisk: string;
  filenameDownload: string;
  filesize?: number;
  type?: AcceptFileTypes;
}

export interface PaginationData {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface AppConfig {
  // Base Path
  basePath: string;

  // App Env
  appEnv: string;

  // Asset Domain
  assetDomain: string;

  // Public Domain
  publicDomain: string;

  // CSP Allowed Domain
  cspAllowedDomain: string;

  // Auth configuration
  authUrl: string;

  // API Configuration
  apiUrl: string;

  // Feature Flags
  featureFlags: {
    [key: string]: boolean;
  };

  // Is Local Dev
  isLocalDev: boolean;

  token: string;

  googleMapsApiKey: string;
}
