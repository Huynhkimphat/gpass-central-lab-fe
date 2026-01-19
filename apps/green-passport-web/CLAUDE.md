# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a Turborepo microfrontends monorepo. It consists of multiple applications and shared UI packages. For general agent guidance and specific skill configurations, refer to `AGENTS.md`.

## Development Commands

### Root Level Commands

- `pnpm dev` - Start all applications in development mode (uses Turborepo)
- `pnpm build` - Build all applications and packages
- `pnpm lint` - Lint all applications and packages (max 0 warnings)
- `pnpm check-types` - Type check all TypeScript code across the monorepo
- `pnpm format` - Format all TypeScript and markdown files with Prettier

### Application-Specific Commands

Navigate to the specific app directory and use:

- `pnpm dev` - Start development server (port auto-assigned via Turborepo)
- `pnpm build` - Build the application
- `pnpm lint` - Lint with max 0 warnings
- `pnpm check-types` - Type check without emitting files

### Package-Specific Commands (UI Libraries)

Navigate to a package directory (e.g., `packages/mui-ui`):

- `pnpm generate:component` - Generate a new React component using Turborepo generators

## Architecture Highlights

- **Monorepo Structure**: Contains `apps/web` (Next.js), `apps/docs` (Next.js), `apps/admin` (Vite + React), and shared `packages/`.
- **Microfrontends**: Configured in `apps/web/microfrontends.json` for independent deployment and routing.
- **Technology Stack**: pnpm, Turborepo, Next.js 16 (React 19), Vite 7 (React 19), Material-UI v7, TypeScript 5.9.2, Node >=18.

## Development Workflow

1. Run `pnpm install` to install all dependencies.
2. Run `pnpm dev` from root to start all applications.
3. Shared packages are linked via workspace protocol.

## Important Notes

- ESLint enforces `--max-warnings 0`.
- TypeScript strict checking is enabled.
- Next.js apps use `next lint`, Vite app uses standalone ESLint.

For detailed information on React Server Components (RSC), React 19 features, caching, data fetching patterns, and other advanced Next.js implementation details, please refer to the official Next.js documentation and relevant project-specific documents if available.
