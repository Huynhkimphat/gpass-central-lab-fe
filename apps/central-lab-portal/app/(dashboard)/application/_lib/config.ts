import { ApplicationStatus, ApplicationType } from './type';

/** Cache tag for application list data */
export const APPLICATION_LIST_CACHE_TAG = 'application-list';

export const AppTypeConfig = {
  [ApplicationType.LAB_TEST]: 'Lab Test',
  [ApplicationType.REVIEW_DOC]: 'Review Document',
} as const;

export const AppStatusConfig = {
  [ApplicationStatus.NEW]: 'New',
  [ApplicationStatus.WAITING]: 'Waiting',
  [ApplicationStatus.PROCESSING]: 'Processing',
  [ApplicationStatus.COMPLETED]: 'Completed',
  [ApplicationStatus.CANCELED]: 'Canceled',
} as const;

type BadgeVariant =
  | 'default'
  | 'secondary'
  | 'destructive'
  | 'outline'
  | 'ghost'
  | 'link'
  | 'success'
  | 'warning';

interface TypeConfig {
  label: string;
  variant: BadgeVariant;
}

export interface StatusConfig {
  label: string;
  variant: BadgeVariant;
}

export const typeConfigWithVariant: Record<ApplicationType, TypeConfig> = {
  [ApplicationType.LAB_TEST]: {
    label: 'Lab Test',
    variant: 'outline',
  },
  [ApplicationType.REVIEW_DOC]: {
    label: 'Review Document',
    variant: 'secondary',
  },
};

export const statusConfigWithVariant: Record<ApplicationStatus, StatusConfig> = {
  [ApplicationStatus.NEW]: {
    label: 'New',
    variant: 'secondary',
  },
  [ApplicationStatus.WAITING]: {
    label: 'Waiting',
    variant: 'outline',
  },
  [ApplicationStatus.PROCESSING]: {
    label: 'Processing',
    variant: 'warning',
  },
  [ApplicationStatus.COMPLETED]: {
    label: 'Completed',
    variant: 'success',
  },
  [ApplicationStatus.CANCELED]: {
    label: 'Canceled',
    variant: 'destructive',
  },
};

export function getTypeConfig(type: ApplicationType): TypeConfig {
  return typeConfigWithVariant[type] || typeConfigWithVariant[ApplicationType.LAB_TEST];
}

export function getStatusConfig(status: ApplicationStatus): StatusConfig {
  return (
    statusConfigWithVariant[status] || statusConfigWithVariant[ApplicationStatus.WAITING]
  );
}
