# Form Lab

A Next.js form management application with internationalization support.

## Tech Stack

- **Next.js 16.0.7** with App Router & Standalone output
- **React 19.2.1** with Server Components
- **TypeScript 5**
- **Tailwind CSS v4** with tw-animate-css
- **shadcn/ui** component library
- **TanStack Form 1.27.1** for form management
- **Framer Motion 12.23.25** for animations
- **Biome 2.3.8** for linting and formatting
- **Custom i18n** (Thai/English)

## Quick Start

```bash
# Install dependencies (using pnpm)
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Format and fix all issues
pnpm fix

# Validate code (type-check + lint)
pnpm validate
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles with CSS variables
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/                # shadcn/ui components
│   │   └── button.tsx     # Button component
│   ├── Header.tsx         # Header component
│   └── LanguageSwitcher.tsx # Language switcher
├── lib/                   # Utility functions
│   ├── i18n.ts            # i18n utilities and types
│   ├── server-i18n.ts     # Server-side translations
│   └── utils.ts           # Helper functions
├── messages/              # Translation files
│   ├── en.json            # English translations
│   └── th.json            # Thai translations
├── providers/             # React context providers
│   ├── locale-context.tsx # Locale context
│   └── locale-wrapper.tsx # Locale wrapper
├── types/                 # TypeScript type definitions
└── public/                # Static assets
```

## Key Features

- **TanStack Form** integration for advanced form handling
- **Cookie-based i18n** with type-safe translations
- **Customizable color system** via CSS variables
- **Image optimization** (AVIF/WebP)
- **Security headers** configured
- **Docker support** with multi-stage builds
- **Biome** for fast linting and formatting
- **Pre-commit hooks** for code quality

## Development Commands

See [SCRIPTS.md](SCRIPTS.md) for detailed command reference.

### Most Used
```bash
pnpm fix          # Format + lint + organize imports (auto-fix)
pnpm validate     # Type-check + lint (before push)
pnpm check        # Biome check with safe auto-fixes
```

### Development
```bash
pnpm dev          # Start dev server
pnpm build        # Build production
pnpm start        # Start production server
pnpm clean        # Clean cache and build artifacts
```

### Code Quality
```bash
pnpm format       # Format code
pnpm type-check   # TypeScript check
pnpm ci           # CI mode (strict)
```

## Docker Deployment

```bash
# Build production image
docker build -t form-lab:latest .

# Run with docker-compose
docker-compose up -d

# Development with hot reload
docker-compose --profile dev up dev
```

## Documentation

- [SCRIPTS.md](SCRIPTS.md) - Development commands and workflows
- [TRANSLATION_GUIDE.md](TRANSLATION_GUIDE.md) - i18n usage patterns
- [PAGE_TEMPLATE.md](PAGE_TEMPLATE.md) - Page templates

## Usage Examples

### Client Components

```tsx
"use client";
import { useI18n } from "@/providers/locale-context";

export default function Component() {
  const { t } = useI18n();
  return <h1>{t("home.form.title")}</h1>;
}
```

### Server Components

```tsx
import { serverTranslation } from "@/lib/server-i18n";

export default async function Page() {
  const { t } = await getScopedDict();
  return <h1>{t("home.form.title")}</h1>;
}
```

## Configuration

- **Next.js**: Standalone output for Docker deployment
- **i18n**: Cookie-based locale detection (`NEXT_LOCALE` cookie)
- **Biome**: Configured for formatting and linting
- **Pre-commit**: Auto-format and lint staged files

## License

MIT
