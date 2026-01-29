# @dt/egap

Shared components, utilities, and content for the eGAP (Green Passport) application.

## Structure

- `src/components/` - Reusable React components
- `src/lib/` - Utilities, configurations, constants, and content
  - `animations/` - Animation HOCs and utilities
  - `configs/` - Application configuration
  - `constants/` - Constants and enums
  - `contents/` - Static content and data
- `src/services/` - Service layer functions
- `src/hooks/` - Custom React hooks

## Usage

```tsx
import { HeroSection } from '@dt/egap/components/home/hero-section';
import { GA_EVENT } from '@dt/egap/constants/ga-event';
```

## Exports

This package uses path-based exports. You can import from:

- `@dt/egap/components/*` - Individual components
- `@dt/egap/lib/*` - Utilities and helpers
- `@dt/egap/services/*` - Service functions
- `@dt/egap/hooks/*` - Custom hooks
- `@dt/egap/animations/*` - Animation utilities
- `@dt/egap/configs/*` - Configuration files
- `@dt/egap/constants/*` - Constants
- `@dt/egap/contents/*` - Static content
