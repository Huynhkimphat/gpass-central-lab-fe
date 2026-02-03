import { ProfileResponse } from '@dt/auth';

export interface User extends ProfileResponse {
  name?: string;
  avatar?: string;
  roleLabel?: {
    en: string;
    th: string;
  };
}
