import { LabService } from '@/types/central-lab-form';

import { ApplicationStatus, ApplicationType } from './type';

/** Cache tag for application list data */
export const APPLICATION_LIST_CACHE_TAG = 'application-list';

/** Statuses that indicate the application has been reviewed */
export const REVIEWED_STATUSES: ApplicationStatus[] = [
  ApplicationStatus.COMPLETED,
  ApplicationStatus.CANCELED,
  ApplicationStatus.ACCEPTED,
  ApplicationStatus.REJECTED,
];

/** Statuses that allow review actions */
export const REVIEWABLE_STATUSES: ApplicationStatus[] = [
  ApplicationStatus.NEW,
  ApplicationStatus.WAITING,
  ApplicationStatus.PROCESSING,
];

export const AppTypeConfig = {
  [ApplicationType.LAB_TEST]: 'Lab Test',
  [ApplicationType.REVIEW_DOC]: 'Review Document',
} as const;

export const AppStatusConfig = {
  [ApplicationStatus.NEW]: 'New',
  [ApplicationStatus.WAITING_FOR_PAYMENT]: 'Waiting for payment',
  [ApplicationStatus.WAITING_FOR_SAMPLE]: 'Waiting for sample',
  [ApplicationStatus.SAMPLE_RECEIVED]: 'Sample received',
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
  | 'warning'
  | 'purple'
  | 'blue';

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

interface ServiceConfig {
  label: string;
  variant: BadgeVariant;
}

export const serviceConfigWithVariant: Record<LabService, ServiceConfig> = {
  [LabService.DURIAN_CHECK]: {
    label: 'Durian check',
    variant: 'success',
  },
  [LabService.CADMIUM]: {
    label: 'Cadmium',
    variant: 'purple',
  },
  [LabService.GENERAL_FRUITS]: {
    label: 'General Fruits',
    variant: 'blue',
  },
};

export const statusConfigWithVariant: Record<ApplicationStatus, StatusConfig> = {
  [ApplicationStatus.NEW]: {
    label: 'New',
    variant: 'secondary',
  },
  [ApplicationStatus.WAITING]: {
    label: 'Waiting',
    variant: 'warning',
  },
  [ApplicationStatus.WAITING_FOR_PAYMENT]: {
    label: 'Waiting for payment',
    variant: 'outline',
  },
  [ApplicationStatus.WAITING_FOR_SAMPLE]: {
    label: 'Waiting for sample',
    variant: 'outline',
  },
  [ApplicationStatus.SAMPLE_RECEIVED]: {
    label: 'Sample received',
    variant: 'blue',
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
  [ApplicationStatus.ACCEPTED]: {
    label: 'Accepted',
    variant: 'success',
  },
  [ApplicationStatus.REJECTED]: {
    label: 'Rejected',
    variant: 'destructive',
  },
};

export function getTypeConfig(type: ApplicationType): TypeConfig {
  return typeConfigWithVariant[type] || typeConfigWithVariant[ApplicationType.LAB_TEST];
}

export function getStatusConfig(status: ApplicationStatus): StatusConfig {
  return (
    statusConfigWithVariant[status] ||
    statusConfigWithVariant[ApplicationStatus.WAITING_FOR_PAYMENT]
  );
}

export function getServiceConfig(service: LabService): ServiceConfig {
  return (
    serviceConfigWithVariant[service] || serviceConfigWithVariant[LabService.DURIAN_CHECK]
  );
}
