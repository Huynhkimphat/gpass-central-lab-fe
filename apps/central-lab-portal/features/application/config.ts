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

type BadgeVariant =
  | 'default'
  | 'secondary'
  | 'destructive'
  | 'outline'
  | 'ghost'
  | 'link';

interface StatusConfig {
  label: string;
  variant: BadgeVariant;
}

export const statusConfigWithVariant: Record<ApplicationStatus, StatusConfig> = {
  [ApplicationStatus.NEW]: {
    label: 'New',
    variant: 'outline',
  },
  [ApplicationStatus.WAITING]: {
    label: 'Pending',
    variant: 'outline',
  },
  [ApplicationStatus.PROCESSING]: {
    label: 'Processing',
    variant: 'secondary',
  },
  [ApplicationStatus.COMPLETED]: {
    label: 'Completed',
    variant: 'default',
  },
  [ApplicationStatus.CANCELLED]: {
    label: 'Cancelled',
    variant: 'destructive',
  },
};

export function getStatusConfig(status: ApplicationStatus): StatusConfig {
  return (
    statusConfigWithVariant[status] || statusConfigWithVariant[ApplicationStatus.WAITING]
  );
}
