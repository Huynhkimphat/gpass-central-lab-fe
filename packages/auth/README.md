# @dt/auth

Reusable authentication package for Ory integration across web applications.

## Installation

Add to your app's `package.json`:

```json
{
  "dependencies": {
    "@dt/auth": "workspace:*"
  }
}
```

Then run `pnpm install` from the root.

## Quick Start

### 1. Create Auth Actions

```ts
// app/actions/auth.ts
import {
  createEmailLoginAction,
  createPinLoginAction,
  createLogoutAction,
} from '@dt/auth';

const authConfig = {
  authUrl: process.env.AUTH_API_URL!, // e.g., 'https://api.example.com/api'
  loginRedirectUrl: '/dashboard',
  logoutRedirectUrl: '/login',
};

export const loginAction = createEmailLoginAction(authConfig);
export const pinLoginAction = createPinLoginAction(authConfig);
export const logoutAction = createLogoutAction(authConfig);
```

### 2. Use in Login Form

```tsx
// app/login/page.tsx
'use client';

import { useActionState } from 'react';
import { loginAction } from '@/app/actions/auth';

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <form action={formAction}>
      <input name="email" type="email" placeholder="Email" />
      {state?.fieldErrors?.email && <span>{state.fieldErrors.email[0]}</span>}

      <input name="password" type="password" placeholder="Password" />
      {state?.fieldErrors?.password && <span>{state.fieldErrors.password[0]}</span>}

      <button type="submit" disabled={isPending}>
        {isPending ? 'Signing in...' : 'Sign In'}
      </button>

      {state?.error && <p>{state.error}</p>}
    </form>
  );
}
```

### 3. Check Authentication (Server-Side)

```ts
// app/dashboard/page.tsx
import { getAuthToken, isAuthenticated } from '@dt/auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const authenticated = await isAuthenticated();

  if (!authenticated) {
    redirect('/login');
  }

  const token = await getAuthToken();
  // Use token for API calls...
}
```

### 4. Fetch User Profile

```ts
// app/profile/page.tsx
import { fetchProfile, getAuthToken } from '@dt/auth';

const authConfig = { authUrl: process.env.AUTH_API_URL! };

export default async function ProfilePage() {
  const token = await getAuthToken();

  if (!token) {
    redirect('/login');
  }

  const { data: profile } = await fetchProfile(token, authConfig);

  return (
    <div>
      <h1>Welcome, {profile.displayName}</h1>
      <p>Email: {profile.email}</p>
    </div>
  );
}
```

## Package Structure

```
packages/auth/
├── src/
│   ├── index.ts           # Main exports
│   ├── types.ts           # TypeScript types
│   ├── constants.ts       # Auth constants
│   ├── schemas.ts         # Zod validation schemas
│   ├── api.ts             # Ory API functions
│   └── actions/
│       ├── login-email.ts # Email/password login
│       ├── login-pin.ts   # Phone/PIN login
│       └── logout.ts      # Logout & utilities
├── package.json
├── tsconfig.json
└── eslint.config.mjs
```

## API Reference

### Configuration

```ts
type AuthConfig = {
  authUrl: string;                    // Ory API base URL (required)
  tokenCookieName?: string;           // Default: 'credentials'
  accessTokenCookieName?: string;     // Default: 'accessToken'
  cookieMaxAge?: number;              // Default: 604800 (1 week)
  loginRedirectUrl?: string;          // Default: '/auth/callback?action=login'
  logoutRedirectUrl?: string;         // Default: '/auth/callback?action=logout'
};
```

### Server Actions

| Function | Description |
|----------|-------------|
| `createEmailLoginAction(config)` | Email/password login |
| `createPinLoginAction(config)` | Phone/PIN login |
| `createLogoutAction(config)` | Logout with redirect |

### Utilities

| Function | Description |
|----------|-------------|
| `getAuthToken(config?)` | Get session token from cookie |
| `getAccessToken(config?)` | Get access token for API calls |
| `isAuthenticated(config?)` | Check if user is authenticated |
| `clearAuthCookies(config?)` | Clear auth cookies without redirect |

### Validation Schemas

```ts
import { emailLoginSchema, pinLoginSchema } from '@dt/auth/schemas';

// Email login validation
const result = emailLoginSchema.safeParse({ email, password });

// Phone/PIN login validation
const result = pinLoginSchema.safeParse({ phone, pin });
```

### API Functions

| Function | Description |
|----------|-------------|
| `loginWithEmail(credentials, config)` | Login with email/password |
| `loginWithPin(credentials, config)` | Login with phone/PIN |
| `fetchProfile(token, config)` | Fetch current user profile |
| `refreshSession(refreshToken, config)` | Refresh session token |

## Supported Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| Email/Password | `/v1/login/email` | Login with email and password |
| Phone/PIN | `/v1/login/pin` | Login with phone and PIN |
| Profile | `/v1/profiles/me` | Get current user profile |
