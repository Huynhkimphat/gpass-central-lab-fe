# Central Lab Portal

A Next.js 16 dashboard application for a Central Lab Test Portal in Thailand. This serves as a portal for managing and tracking lab tests and results.

This project is part of a Turborepo microfrontends monorepo. For detailed information on the overall architecture, development commands, and coding patterns, please refer to the `CLAUDE.md` file in the root of the monorepo.

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm package manager

### Development

From the root of the monorepo:

```bash
# Install all dependencies
pnpm install

# Start all applications in development mode
pnpm dev
```

Navigate to the application directory (`apps/central-lab-portal`) for app-specific commands:

```bash
# Start the development server for this app
pnpm dev

# Build the application
pnpm build

# Lint the application
pnpm lint

# Type check the application
pnpm check-types
```

The application will be available at a port assigned by Turborepo, typically starting from `http://localhost:3000`.

## Project Structure

```
central-lab-portal/
├── app/                    # Next.js App Router (pages & layouts)
├── components/             # Reusable UI components
├── features/               # Feature-based modules
├── hooks/                  # Custom React hooks
├── lib/                    # Configuration & utilities
├── providers/              # React context providers
├── types/                  # TypeScript type definitions
├── utils/                  # Utility functions
├── messages/               # i18n translations (en.json, th.json)
├── public/                 # Static assets
├── styles/                 # Global styles
└── Configuration files
```

### App Router (`app/`)

Uses Next.js route groups for organization:

| Route Group | Purpose | Pages |
|-------------|---------|-------|
| `(auth)` | Authentication | `login/` |
| `(main)` | Protected routes | `application/`, `application/[id]/`, `profile/`, `settings/`, `dev-tools/` |
| `(public)` | Public routes | `application-submit/` |

### Features (`features/`)

Each feature is self-contained with components, hooks, actions, and types:

```
features/
├── application/              # Application list & dashboard
│   ├── _components/
│   │   └── charts/          # Data visualizations
│   ├── _hooks/              # Filter & table hooks
│   ├── actions/             # Server actions
│   ├── config.ts            # Cache tags, constants
│   └── type.ts              # TypeScript types
│
├── application-detail/       # Application detail view
│   ├── _components/
│   │   └── layout/          # Multiple view layouts
│   └── actions/
│
├── application-submit-form/  # Multi-step submission form
│   ├── steps/               # 4 form steps
│   │   ├── step-1/          # Lab Test Information
│   │   ├── step-2/          # Sample Information
│   │   ├── step-3/          # Options
│   │   └── step-4/          # Summary & Submit
│   ├── hooks/               # Form state hooks
│   ├── schema.ts            # Zod validation
│   └── context.tsx          # Form context
│
└── login/                    # Authentication
```

### Components (`components/`)

| Folder | Contents |
|--------|----------|
| `ui/` | 70+ shadcn/ui base components |
| `data-table/` | Data table with filtering |
| `form-controllers/` | Form control wrappers |
| Layout | `app-sidebar.tsx`, `path-breadcrumbs.tsx` |

### Hooks (`hooks/`)

- `use-mobile.ts` - Mobile detection
- `use-pagination.ts` - Pagination logic
- `use-export-excel.ts` - Excel export
- `use-format-date.ts` - Date formatting
- `use-navigation.ts` - Navigation utilities

### Library (`lib/`)

- `i18n.ts` - Internationalization setup
- `sidebar.config.ts` - Sidebar navigation
- `auth.ts` - Authentication utilities
- `config.ts` - App configuration
- `cookies.ts` - Cookie management

### Utilities (`utils/`)

- `fetch-api.ts` - Fetch wrapper with caching
- `api.server.ts` - Server-side API utilities
- `date.ts`, `number.ts`, `string.ts` - Formatters

## Architecture Overview

This application is built as a microfrontend within a Turborepo monorepo.

### Key Technologies

| Category | Technology |
|----------|-----------|
| Package Manager | pnpm with workspaces |
| Build System | Turborepo + Turbopack |
| Framework | Next.js 16.1.1 + React 19 |
| UI Framework | Material-UI v7 + shadcn/ui + Tailwind CSS v4 |
| State Management | Zustand (client) + TanStack Query v5 (server) |
| Forms | React Hook Form v7 + Zod v4 |
| Testing | Vitest + React Testing Library |
| TypeScript | 5.9.2 (strict mode) |
| i18n | Thai/English support |
| Authentication | Cookie-based JWT |
| Deployment | Docker (standalone output) |

For a complete overview of the monorepo structure and shared packages, please see `CLAUDE.md`.

### Key Features

- **Test Request Management**: Create, view, and manage lab test requests
- **Multi-Step Application Form**: 4-step wizard with validation and persistence
- **Sample Tracking**: Track samples from collection to analysis
- **Result Reporting**: View, manage, and export test results
- **Dashboard & Analytics**: Visualize key metrics with charts
- **User Management**: Manage user accounts and permissions
- **Profile Management**: User profile viewing and editing
- **Internationalization**: Thai and English language support

## Architecture Patterns

### Feature-Based Organization

Each feature contains its own components, hooks, actions, and types for better maintainability:

```
features/feature-name/
├── _components/     # Feature-specific components
├── _hooks/          # Feature-specific hooks
├── actions/         # Server actions
├── config.ts        # Constants & cache tags
├── type.ts          # TypeScript types
└── utils.ts         # Utility functions
```

### Multi-Step Form Pattern

The application-submit-form demonstrates a sophisticated multi-step architecture:

- 4 sequential steps with independent Zod schemas
- Step-specific components and validation
- Form data persistence to localStorage
- Context-based state management
- Summary views for each step before final submission

### Server Components & Caching

- Uses Next.js App Router with React Server Components
- Server actions with `"use cache"` directive for data fetching
- Cache tags for targeted cache invalidation
- Fetch API wrapper with automatic logging and error handling

## Next.js 16 & React 19 Patterns

This application leverages the latest features of Next.js 16 and React 19:

- **Server-First Approach**: Components are Server Components by default
- **Server Actions**: For mutations and form handling
- **React 19 Hooks**: `useActionState`, `useFormStatus`, `useOptimistic`, and `use`
- **Advanced Caching**: Utilizing `fetch` cache options and React's `cache()` for memoization
- **Route Groups**: Separate authentication, main, and public routes
- **Suspense Boundaries**: For streaming and loading states

For detailed explanations and code examples, please consult the **"Next.js Implementation Patterns"** section in `CLAUDE.md`.

## Configuration Files

| File | Purpose |
|------|---------|
| `next.config.js` | Base path `/central-lab`, standalone output |
| `tsconfig.json` | TypeScript strict mode, `@/*` path alias |
| `package.json` | Dependencies and scripts |
| `components.json` | shadcn/ui component configuration |

## Docker Deployment

The application is configured for containerized deployment:

- **Output**: `standalone` mode for optimized Docker images
- **Multi-stage builds**: Supported via Next.js standalone output
- **Environment**: Configurable via environment variables
