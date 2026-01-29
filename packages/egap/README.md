# @dt/egap

Shared components, utilities, and providers for the eGAP (Green Passport) application.

## Structure

- `src/components/` - Reusable React components
- `src/lib/` - Utilities, configurations, constants, and content
  - `animations/` - Animation HOCs and utilities
  - `configs/` - Application configuration
  - `constants/` - Constants and enums
  - `contents/` - Static content and data
- `src/providers/` - React context providers

## Usage

```tsx
import { HeroSection } from '@dt/egap/components/home/hero-section';
import { GA_EVENT } from '@dt/egap/constants/ga-event';
import { AppWrapper } from '@dt/egap/providers/app-wrapper';
```

## Exports

This package uses path-based exports. You can import from:

- `@dt/egap/components/*` - Individual components
- `@dt/egap/lib/*` - Utilities and helpers
- `@dt/egap/providers/*` - Context providers
- `@dt/egap/animations/*` - Animation utilities
- `@dt/egap/configs/*` - Configuration files
- `@dt/egap/constants/*` - Constants
- `@dt/egap/contents/*` - Static content

