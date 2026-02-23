import { GroupPrivacy, GroupStatus } from './type';

/** Cache tag for group data */
export const GROUP_LIST_CACHE_TAG = 'group-list';

/** Default pagination values */
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;

/** Status options for filtering */
export const GROUP_STATUS_OPTIONS = [
  { label: 'Active', value: GroupStatus.ACTIVE },
  { label: 'Deleted', value: GroupStatus.DELETED },
];

/** Privacy options for filtering */
export const GROUP_PRIVACY_OPTIONS = [
  { label: 'Public', value: GroupPrivacy.PUBLIC },
  { label: 'Private', value: GroupPrivacy.PRIVATE },
];
