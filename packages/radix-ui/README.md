# @dt/radix-ui

Shared UI component library built on Radix UI primitives for the Digital Transformation monorepo.

## Overview

This package provides UI components built on top of [Radix UI](https://www.radix-ui.com/) primitives. Radix UI components are used when Base UI doesn't provide the needed primitive or when Radix offers better browser compatibility or features.

## Features

- ✅ **Radix UI Primitives** - Built on unstyled, accessible UI components
- ✅ **Tailwind CSS** - Utility-first styling with `class-variance-authority`
- ✅ **TypeScript** - Full type safety and IntelliSense support
- ✅ **Accessible** - WCAG 2.1 compliant components
- ✅ **Customizable** - Flexible styling with CVA variants

## Installation

This package is part of the monorepo workspace and is automatically available to all applications.

```bash
# In your app's package.json
{
  "dependencies": {
    "@dt/radix-ui": "workspace:*"
  }
}
```

## Usage

### Importing Components

```typescript
// Import individual components
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@dt/radix-ui/components/accordion';
import { Toast, ToastProvider, ToastViewport } from '@dt/radix-ui/components/toast';

// Import utilities
import { cn } from '@dt/radix-ui/lib/utils/tw';
```

### Example

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@dt/radix-ui/components/accordion';

export function MyComponent() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>
          Yes. It adheres to the WAI-ARIA design pattern.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
```

## Available Components

### Feedback & Overlays
- **Toast** - Toast notifications with Radix UI primitives

### Layout & Structure
- **Accordion** - Collapsible content sections with Radix UI primitives

## Component Philosophy

All components follow these principles:

1. **Radix UI Primitives** - Built on Radix's unstyled, accessible components
2. **Composition** - Components are composable and work well together
3. **Accessibility** - ARIA attributes and keyboard navigation built-in
4. **Styling** - Tailwind CSS with CVA for variant management
5. **Type Safety** - Full TypeScript support with proper prop types

## When to Use @dt/radix-ui vs @dt/base-ui

### Use @dt/radix-ui when:
- The component requires Radix-specific features
- Better browser compatibility is needed
- The component is already built with Radix in the codebase

### Use @dt/base-ui when:
- Base UI provides the primitive you need
- You want lighter bundle size
- The component doesn't require Radix-specific features

## Development

### Type Checking

```bash
pnpm check-types
```

### Linting

```bash
pnpm lint
```

## Dependencies

### Core
- `@radix-ui/react-accordion` - Accordion primitive
- `@radix-ui/react-toast` - Toast notification primitive
- `class-variance-authority` - Variant management
- `clsx` + `tailwind-merge` - Utility class merging

### Icons
- `lucide-react` - Icon library

## Migration Notes

This package consolidates Radix UI components from:
- `apps/green-passport-web/components/ui/` (accordion, toast)
- `apps/central-lab-portal/components/ui/` (toast)

Components that use `@radix-ui/*` imports have been separated from `@dt/base-ui` to maintain clear dependency boundaries and allow applications to choose between Base UI and Radix UI implementations.

## License

Private - Internal use only within the Digital Transformation monorepo.

