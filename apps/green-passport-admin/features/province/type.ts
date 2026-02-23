import { TransLabel } from '@/types/common';

export type Province = {
  provinceCode: string;
  regionCode: string;
  countryCode: string;
  label: TransLabel;
};

export type ProvinceListResponse = {
  message: string;
  data: Province[];
};

export type ProvinceApiRequestParam = Record<string, unknown>;
