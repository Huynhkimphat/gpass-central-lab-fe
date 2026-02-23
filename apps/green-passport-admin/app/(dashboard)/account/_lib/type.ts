import { LabService } from '@/types/green-passport-form';
import { PageProps, PaginationData, SearchParamsAsString, Sort, TransLabel } from '@/types/common';
import { User } from '@/types/user';

export enum AccountType {
  LAB_TEST = 'lab_test',
  REVIEW_DOC = 'review_doc',
}

export enum AccountStatus {
  WAITING = 'waiting',
  NEW = 'new',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  CANCELED = 'canceled',
  ACCEPTED = 'accepted',
  REJECTED = 'rejected',
}

export interface TestResultItem {
  testItem: string;
  result: string;
  unit: string;
  lod: string;
  loq: string;
  method: string;
}

export interface AccountContentData {
  createFrom: string;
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
}

export interface AccountSearchParams {
  keyword: string;
  createFrom: string;
  createTo: string;
  page: number;
  limit: number;
  sort: Sort;
}

export interface AccountData {
  id: string;
  content: AccountContentData;
  number: string;
  type: AccountType;
  service: LabService;
  status: AccountStatus;
  labBranch: string;
  documents: any[];
  userCreated: User;
  assignee: User;
  createdAt: string;
  updatedAt: string;
  resultId: string[];
  paymentId: string;
  note?: string;
  rejectReason?: string;
  fullname: string;
  nickname: string;
  role: string;
  phone: string;
  last_login: string;
  email: string;
  first_name: string;
  last_name: string;
}


export interface AccountTableResponse {
  message: string;
  pagination: PaginationData;
  data: AccountData[];
}

/**
 * Maps to backend API query parameters
 */
export interface AccountApiRequestParam {
  page: number;
  limit: number;
  keyword: string;
  sort_by: string;
  sort_dir: Sort['direction'];
  created_at_begin: number;
  created_at_end: number;
}

export interface AccountPageProps extends PageProps<'/account'> {
  searchParams: Promise<Partial<SearchParamsAsString<AccountSearchParams>>>;
}

export interface MediaData {
  id: string;
  sizeInBytes: number;
  name: string;
  mimeType: string;
  host: string;
  path: string;
}

export interface AccountIdentityData {
  id: string;
  nickname: string;
  thFullName: string;
  enFullName: string;
  title: string;
  username: string;
  phone: string;
  province: string;
  dateOfBirth: number;
  lastActiveAt: number;
  createdAt: number;
  avatar: MediaData;
  coverImage: MediaData;
  experience: string;
  status: number;
  followingCount: number;
  followerCount: number;
  isFollowing: boolean;
  isKol: boolean;
}

export interface AccountIdentityResponse {
  requestId: string;
  code: number;
  message: string;
  messageKey: string;
  data: AccountIdentityData;
}

export interface AccountDetailPageProps extends PageProps<'/account/[id]'> {
  params: Promise<{ id: string }>;
}

export enum EAccountRole {
  INFLUENCER = 'influencer',
  USER = 'user',
  ADMIN = 'admin',
}

export type GroupItemProps = {
  name: string;
  coverSrc: string;
};

export type PublishPostActivityProps = {
  postCount: number;
};

export type CommentActivityProps = {
  commentCount: number;
};

export type ShareActivityProps = {
  shareCount: number;
};

export type FollowingActivityProps = {
  followingCount: number;
};

export type GainedFollowerActivityProps = {
  followerCount: number;
};

export type ActivityGroupedByMonthProps = {
  time: string;
  posts?: PublishPostActivityProps;
  comments?: CommentActivityProps;
  shares?: ShareActivityProps;
  following?: FollowingActivityProps;
  followers?: GainedFollowerActivityProps;
};

export interface ProvinceData {
  provinceCode: string;
  regionCode: string;
  label: TransLabel;
};


export interface ProvinceResponse {
  data: ProvinceData[];
};
