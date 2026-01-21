import { ApplicationStatus, ApplicationType } from './type';

export const AppTypeConfig = {
  [ApplicationType.LAB_TEST]: 'Lab Test',
  [ApplicationType.REVIEW_DOC]: 'Review Document',
} as const;

export const AppStatusConfig = {
  [ApplicationStatus.NEW]: 'New',
  [ApplicationStatus.PENDING]: 'Pending',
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

interface TypeConfig {
  label: string;
  variant: BadgeVariant;
}

interface StatusConfig {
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
  [ApplicationStatus.PENDING]: {
    label: 'Pending',
    variant: 'outline',
  },
  [ApplicationStatus.PROCESSING]: {
    label: 'Processing',
    variant: 'default',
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

export function getTypeConfig(type: ApplicationType): TypeConfig {
  return typeConfigWithVariant[type] || typeConfigWithVariant[ApplicationType.LAB_TEST];
}

export function getStatusConfig(status: ApplicationStatus): StatusConfig {
  return (
    statusConfigWithVariant[status] || statusConfigWithVariant[ApplicationStatus.PENDING]
  );
}
