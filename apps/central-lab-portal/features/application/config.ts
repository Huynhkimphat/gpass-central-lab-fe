import { ApplicationStatus, ApplicationType } from './type';

export const PORTAL_CACHE_TAG = 'portal-applications';

export const AppTypeConfig = {
  [ApplicationType.LAB_TEST]: 'Lab Test',
  [ApplicationType.REVIEW_DOC]: 'Review Document',
} as const;

export const AppStatusConfig = {
  [ApplicationStatus.NEW]: 'New',
  [ApplicationStatus.WAITING]: 'Pending',
  [ApplicationStatus.PROCESSING]: 'Processing',
  [ApplicationStatus.COMPLETED]: 'Completed',
  [ApplicationStatus.CANCELLED]: 'Cancelled',
} as const;
