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

export interface PageProps<TPath extends string = string> {
  params: Promise<Record<string, string>>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  path?: TPath;
}

export type TransLabel = {
  en: string;
  th: string;
};
