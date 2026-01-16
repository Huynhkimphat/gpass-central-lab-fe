export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email?: string;
  name?: string;
  avatar?: string;
  role: string;
  roleLabel?: {
    en: string;
    th: string;
  };
  profile: {
    nickname?: string;
  };
}
