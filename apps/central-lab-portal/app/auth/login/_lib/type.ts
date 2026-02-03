export type LoginState = {
  success?: boolean;
  error?: string;
  fieldErrors?: {
    email?: string[];
    password?: string[];
  };
  redirectTo?: string;
};

export type LoginResponse = {
  code: number;
  message: string;
  message_key: string;
  data: {
    session_id: string;
    session_token: string;
    refresh_token: string;
    identity_id: string;
  };
};
