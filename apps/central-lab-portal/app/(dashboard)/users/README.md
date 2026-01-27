# User Management Feature

A comprehensive user management system for the Central Lab Portal following LIMS (Laboratory Information Management System) domain requirements and Next.js 16 server component patterns.

## Overview

This feature enables administrators to manage users across different roles:
- **Farmers (External)** - Sample submission and tracking
- **CLT Admins** - Queue management and report approval
- **Lab Scientists** - Test result entry and technical operations
- **Administrators** - Full system access
- **Viewers** - Read-only access

## Architecture

### Server-Side Architecture (Next.js 16 RSC)

Following the project's established patterns from the Application feature:

```
app/(dashboard)/users/
├── _lib/
│   ├── type.ts           # TypeScript types and interfaces
│   └── utils.ts          # Helper functions and formatters
├── _components/
│   ├── user-table.tsx            # Client: User list table with pagination
│   ├── user-filters.tsx          # Client: Search and filter controls
│   ├── user-stats.tsx            # Server: Statistics cards
│   ├── invite-member-dialog.tsx  # Client: Invite form with server action
│   ├── user-detail-actions.tsx   # Client: Status update actions
│   └── user-activity-log.tsx     # Server: Activity timeline
├── [id]/
│   └── page.tsx          # Server: User detail page
└── page.tsx              # Server: User list page with SSR

app/actions/
└── users.ts              # Server actions with "use cache"
```

### Key Patterns Used

#### 1. Server Actions with Caching (`"use cache"`)

Following the container feature pattern:

```typescript
// Public function
export const getUserList = cache(async (params) => {
  return getUserListCached(params);
});

// Cached function with "use cache" directive
async function getUserListCached(params) {
  'use cache';
  cacheLife('minutes');

  const response = await fetchApi(url, {
    cacheTags: [USER_LIST_CACHE_TAG],
  });

  return response;
}
```

#### 2. Server Component Data Fetching

```typescript
// app/(dashboard)/users/page.tsx
export default async function UsersPage({ searchParams }) {
  const params = await searchParams;
  const query = parseSearchParams(params);
  const data = await getUserList(query);

  return <UserTable data={data.data} />;
}
```

#### 3. Form Submission with Server Actions

```typescript
// Client Component
const [state, formAction, isPending] = useActionState(inviteUser, null);

<form action={formAction}>
  <Input name="email" required />
  <Button type="submit" disabled={isPending}>
    {isPending ? 'Sending...' : 'Send Invitation'}
  </Button>
</form>
```

## API Integration

### Endpoints

All endpoints use the `apiCentralLab` utility and `fetchApi` wrapper:

- `GET /v1/users` - List users with filters
- `GET /v1/users/:id` - Get user detail
- `GET /v1/users/stats` - Get user statistics
- `POST /v1/users/invite` - Invite new user
- `PATCH /v1/users/:id/status` - Update user status

### Request/Response Types

Defined in [`_lib/type.ts`](_lib/type.ts):

- `UserListParams` - Filter and pagination parameters
- `UserListResponse` - Paginated user list
- `UserDetailResponse` - Single user detail
- `InviteUserPayload` - Invitation request body
- `UserStats` - Dashboard statistics

## Components

### Server Components (RSC)

#### UsersPage ([`page.tsx`](page.tsx))
- Fetches user list with filters
- Renders statistics cards
- Passes data to client components
- Implements Suspense boundaries

#### UserStats ([`_components/user-stats.tsx`](_components/user-stats.tsx))
- Displays total, active, pending counts
- Shows distribution by role
- Server-rendered statistics cards

#### UserDetailPage ([`[id]/page.tsx`]([id]/page.tsx))
- Fetches single user data
- Displays comprehensive profile
- Shows activity log
- Handles not found cases

### Client Components

#### UserTable ([`_components/user-table.tsx`](_components/user-table.tsx))
- Interactive table with sorting
- Pagination controls
- Row actions dropdown
- Avatar display with initials

#### UserFilters ([`_components/user-filters.tsx`](_components/user-filters.tsx))
- Search input with debouncing
- Role and status dropdowns
- Clear filters button
- URL-based state management

#### InviteMemberDialog ([`_components/invite-member-dialog.tsx`](_components/invite-member-dialog.tsx))
- Form validation with required fields
- Server action integration
- Toast notifications
- Loading states

## Features

### User List Page

1. **Statistics Dashboard**
   - Total users count
   - Active users percentage
   - Pending invitations
   - Distribution by role

2. **Advanced Filtering**
   - Search by name or email
   - Filter by role (Admin, Scientist, CLT Admin, Farmer, Viewer)
   - Filter by status (Active, Inactive, Pending, Suspended)
   - URL-based filter persistence

3. **User Table**
   - Avatar with initials fallback
   - Name and position
   - Email address
   - Role badge (color-coded)
   - Status badge (color-coded)
   - Department and branch
   - Last login timestamp
   - Actions dropdown

4. **Pagination**
   - Configurable page size (default: 20)
   - First/Previous/Next/Last navigation
   - Current page indicator
   - Total count display

### User Detail Page

1. **Profile Information**
   - Large avatar display
   - Full name and email
   - Contact details (phone)
   - Position and department
   - Lab branch location

2. **Role & Permissions**
   - Current role badge
   - Granted permissions list
   - Access level indicator

3. **Account Status**
   - User ID (for support)
   - Member since date
   - Last login timestamp
   - Status badge

4. **Activity Log**
   - Recent login events
   - Application submissions
   - Result verifications
   - Setting changes
   - Timeline visualization

5. **Quick Actions**
   - Send email
   - Reset password
   - View applications
   - Status change (activate/deactivate/suspend)
   - Delete user

### Invite Member

1. **Form Fields**
   - First name (required)
   - Last name (required)
   - Email address (required)
   - Role selection (required)
   - Department (optional)
   - Lab branch (optional)
   - Phone number (optional)

2. **Form Behavior**
   - Client-side validation
   - Server action submission
   - Loading state during submission
   - Success/error toast notifications
   - Automatic cache revalidation

## LIMS-Specific Features

### Role-Based Access Control

Following the LIMS domain from [`docs/LIMS.md`](../../../docs/LIMS.md):

1. **Farmer (External)**
   - Submit samples via mobile
   - Track application status
   - Download test reports

2. **CLT Admin**
   - Manage sample queue
   - Assign tests to scientists
   - Approve final reports
   - Verify payments

3. **Lab Scientist**
   - Enter test results
   - Upload supporting documents
   - Mark pass/fail status
   - Tag equipment used

4. **Administrator**
   - Full user management
   - System configuration
   - Audit log access

### Status Management

- **Active** - Full system access
- **Inactive** - Temporarily disabled
- **Pending** - Awaiting email verification
- **Suspended** - Admin-blocked access

## Cache Strategy

### Cache Tags

- `user-list` - User list data
- `user-detail` - Individual user data
- `user-detail-{id}` - Specific user data
- `user-stats` - Statistics data

### Revalidation

```typescript
// Revalidate all user-related caches
await revalidateUserList();

// Revalidate specific user
await revalidateUserDetail(userId);
```

### Cache Lifetime

- User list: `cacheLife('minutes')` - 5-minute cache
- User detail: `cacheLife('minutes')` - 5-minute cache
- User stats: `cacheLife('minutes')` - 5-minute cache

## Type Safety

All types are defined in [`_lib/type.ts`](_lib/type.ts):

```typescript
interface UserData extends User {
  status?: UserStatus;
  phoneNumber?: string;
  department?: string;
  position?: string;
  labBranch?: string;
  permissions?: string[];
  createdAt?: string;
  updatedAt?: string;
  lastLogin?: string;
}
```

## Styling

Uses shadcn/ui components with Tailwind CSS:
- Card, CardContent, CardHeader
- Table, TableBody, TableCell, TableHead, TableRow
- Button, Badge, Avatar
- Dialog, DropdownMenu
- Input, Select, Label

## Testing

To test the feature:

1. **Development Mode**
   ```bash
   cd apps/central-lab-portal
   pnpm dev
   ```

2. **Navigate to Users**
   - Visit `http://localhost:3000/users`
   - Test filtering and pagination
   - Click "Invite Member" to test form
   - Click a user row to view details

3. **Mock Data**
   - Uses dummy user data in development
   - Update `getDummyUser()` in `utils/api.server.ts`

## TODO / Future Enhancements

- [ ] Bulk user actions (activate/deactivate multiple)
- [ ] Export user list to CSV/Excel
- [ ] Advanced search with multiple fields
- [ ] User import from CSV
- [ ] Email verification flow
- [ ] Password reset functionality
- [ ] Audit log export
- [ ] User profile editing
- [ ] Profile picture upload
- [ ] Two-factor authentication settings
- [ ] Session management (view active sessions)
- [ ] Permission matrix editor
- [ ] Real-time activity feed with WebSocket

## Related Features

- **Application Management** - [`app/(dashboard)/application`](../application)
- **Profile Page** - [`app/(dashboard)/profile`](../profile)
- **Settings** - [`app/(dashboard)/settings`](../settings)

## Dependencies

- Next.js 16 (App Router, Server Components)
- React 19 (useActionState, Suspense)
- shadcn/ui components
- Tailwind CSS
- lucide-react icons
- sonner (toast notifications)

## API Mock Endpoints

For development testing without a backend:

```typescript
// Mock user list response
GET /api/users/mock
{
  "data": [...],
  "pagination": { "page": 1, "total": 50 }
}
```

See the Application feature for reference API patterns.
