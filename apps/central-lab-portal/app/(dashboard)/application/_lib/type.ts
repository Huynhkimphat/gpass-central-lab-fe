import {
  Step1ServiceSelection,
  Step2ApplicantInformation,
  Step3Sample,
  Step4SummaryAndSubmit,
} from '@/app/(form)/application/new/_lib/type';
import { LabService } from '@/types/central-lab-form';
import { PaginationData, SearchParamsAsString, Sort } from '@/types/common';
import { User } from '@/types/user';

import type { ApplicationDocument } from '../[id]/_lib/type';

export enum ApplicationType {
  LAB_TEST = 'lab_test',
  REVIEW_DOC = 'review_doc',
}

export enum ApplicationStatus {
  WAITING_FOR_PAYMENT = 'waiting_for_payment',
  PAYMENT_SUBMITTED = 'payment_submitted',
  PAYMENT_REJECTED = 'payment_rejected',
  NEW = 'new',
  WAITING_FOR_SAMPLE = 'waiting_for_sample',
  SAMPLE_RECEIVED = 'sample_received',
  COMPLETED = 'completed',
  CANCELED = 'canceled',
}

export interface TestResultItem {
  testItem: string;
  result: string;
  unit: string;
  lod: string;
  loq: string;
  method: string;
}

export interface ApplicationContentData {
  createdFrom: string;
  issueDateUnix: number;
  pageNumber: string;
  reportId: string;
  reportIssueDate: string;
  reportIssueDateFormatted: string;
  reportPeriod: string;
  reportTitle: string;
  reportType: string;
  sampleCode: string;
  source: string;
  testDate: string;
  testResults: TestResultItem[];

  step1ServiceSelection: Step1ServiceSelection;
  step2ApplicantInformation: Step2ApplicantInformation;
  step3Sample: Step3Sample;
  step4SummaryAndSubmit: Step4SummaryAndSubmit;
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
  content: ApplicationContentData;
  number: string;
  type: ApplicationType;
  service: LabService;
  status: ApplicationStatus;
  labBranch: string;
  documents: ApplicationDocument[];
  userCreated: User;
  assignee: User;
  createdAt: string;
  updatedAt: string;
  resultId: string[];
  paymentId: string;
  note?: string;
  rejectReason?: string;
  invoice: {
    id: string;
    sizeInBytes: number;
    host: string;
    path: string;
  };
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
  with_content?: boolean;
}

export interface ApplicationPageProps extends PageProps<'/application'> {
  searchParams: Promise<Partial<SearchParamsAsString<ApplicationSearchParams>>>;
}
