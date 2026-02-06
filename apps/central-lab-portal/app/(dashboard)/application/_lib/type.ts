import { ApplicationContent } from '@/app/(form)/application/new/_lib/type';
import { LabService } from '@/types/central-lab-form';
import { AppImage, PaginationData, SearchParamsAsString, Sort } from '@/types/common';
import { User } from '@/types/user';

import type { ApplicationDocument } from '../[id]/_lib/type';

export enum ApplicationType {
  LAB_TEST = 'lab_test',
  REVIEW_DOC = 'review_doc',
}

export enum ApplicationStatus {
  WAITING = 'waiting',
  NEW = 'new',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  CANCELED = 'canceled',
  ACCEPTED = 'accepted',
}

export interface ApplicationSearchParams {
  q: string;
  fromDate: string;
  toDate: string;
  page: number;
  size: number;
  type: ApplicationType;
  status: ApplicationStatus;
  sort: Sort;
}

export interface ApplicationData {
  id: string;
  content: ApplicationContent;
  number: string;
  type: ApplicationType;
  service: LabService;
  status: ApplicationStatus;
  labBranch: string;
  result: string;
  resultFile: AppImage;
  documents: ApplicationDocument[];
  userCreated: User;
  assignee: User;
  createdAt: string;
  paymentId: string;
}

export interface ApplicationTableResponse {
  message: string;
  pagination: PaginationData;
  data: ApplicationData[];
}

/**
 * Maps to backend API query parameters
 */
export interface ApplicationApiRequestParam {
  page: number;
  page_size: number;
  keyword: string;
  status: ApplicationStatus;
  type: ApplicationType;
  sort_by: Sort['field'];
  sort_dir: Sort['direction'];
  from_date: number;
  to_date: number;
}

export interface ApplicationPageProps extends PageProps<'/application'> {
  searchParams: Promise<Partial<SearchParamsAsString<ApplicationSearchParams>>>;
}
