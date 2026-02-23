import { LabService } from '@/types/green-passport-form';

import { AccountStatus, AccountType } from './type';

/** Cache tag for account list data */
export const ACCOUNT_LIST_CACHE_TAG = 'account-list';

/** Statuses that indicate the account has been reviewed */
export const REVIEWED_STATUSES: AccountStatus[] = [
  AccountStatus.COMPLETED,
  AccountStatus.CANCELED,
  AccountStatus.ACCEPTED,
  AccountStatus.REJECTED,
];

/** Statuses that allow review actions */
export const REVIEWABLE_STATUSES: AccountStatus[] = [
  AccountStatus.NEW,
  AccountStatus.WAITING,
  AccountStatus.PROCESSING,
];

export const AccountTypeConfig = {
  [AccountType.LAB_TEST]: 'Lab Test',
  [AccountType.REVIEW_DOC]: 'Review Document',
} as const;

export const AccountStatusConfig = {
  [AccountStatus.NEW]: 'New',
  [AccountStatus.WAITING]: 'Waiting for payment',
  [AccountStatus.PROCESSING]: 'Processing',
  [AccountStatus.COMPLETED]: 'Completed',
  [AccountStatus.CANCELED]: 'Canceled',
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

export const typeConfigWithVariant: Record<AccountType, TypeConfig> = {
  [AccountType.LAB_TEST]: {
    label: 'Lab Test',
    variant: 'outline',
  },
  [AccountType.REVIEW_DOC]: {
    label: 'Review Document',
    variant: 'secondary',
  },
};

interface ServiceConfig {
  label: string;
  variant: BadgeVariant;
}

export const serviceConfigWithVariant: Record<LabService, ServiceConfig> = {
  [LabService.EXPORT_TO_CHINA]: {
    label: 'Export to China',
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

export const statusConfigWithVariant: Record<AccountStatus, StatusConfig> = {
  [AccountStatus.NEW]: {
    label: 'New',
    variant: 'secondary',
  },
  [AccountStatus.WAITING]: {
    label: 'Waiting for payment',
    variant: 'outline',
  },
  [AccountStatus.PROCESSING]: {
    label: 'Processing',
    variant: 'warning',
  },
  [AccountStatus.COMPLETED]: {
    label: 'Completed',
    variant: 'success',
  },
  [AccountStatus.CANCELED]: {
    label: 'Canceled',
    variant: 'destructive',
  },
  [AccountStatus.ACCEPTED]: {
    label: 'Accepted',
    variant: 'success',
  },
  [AccountStatus.REJECTED]: {
    label: 'Rejected',
    variant: 'destructive',
  },
};

export function getTypeConfig(type: AccountType): TypeConfig {
  return typeConfigWithVariant[type] || typeConfigWithVariant[AccountType.LAB_TEST];
}

export function getStatusConfig(status: AccountStatus): StatusConfig {
  return (
    statusConfigWithVariant[status] || statusConfigWithVariant[AccountStatus.WAITING]
  );
}

export function getServiceConfig(service: LabService): ServiceConfig {
  return (
    serviceConfigWithVariant[service] ||
    serviceConfigWithVariant[LabService.EXPORT_TO_CHINA]
  );
}
