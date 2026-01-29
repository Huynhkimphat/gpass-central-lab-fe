# @dt/base-ui

Shared UI component library built on Base UI primitives for the Digital Transformation monorepo.

## Overview

This package provides a comprehensive set of 63 reusable UI components built on top of [@base-ui/react](https://base-ui.com/) primitives. Components are designed to be accessible, customizable, and consistent across all applications in the monorepo.

## Features

- ✅ **63 Production-Ready Components** - Buttons, forms, dialogs, tables, and more
- ✅ **Base UI Primitives** - Built on headless, accessible UI components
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
    "@dt/base-ui": "workspace:*"
  }
}
```

## Usage

### Importing Components

```typescript
// Import individual components
import { Button } from '@dt/base-ui/components/button';
import { Card } from '@dt/base-ui/components/card';
import { Dialog } from '@dt/base-ui/components/dialog';

// Import utilities
import { cn } from '@dt/base-ui/lib/utils/tw';
```

### Example

```tsx
import { Button } from '@dt/base-ui/components/button';
import { Card, CardHeader, CardTitle, CardContent } from '@dt/base-ui/components/card';

export function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is a card component from @dt/base-ui</p>
        <Button variant="default" size="lg">
          Click Me
        </Button>
      </CardContent>
    </Card>
  );
}
```

## Available Components

### Layout & Structure
- Accordion, Card, Collapsible, Separator, Tabs

### Forms & Inputs
- Button, Checkbox, Input, Select, Textarea, Radio Group, Switch, Slider
- Date Picker, Calendar, Combobox, Masked Input, Number Field, Input OTP

### Navigation
- Breadcrumb, Navigation Menu, Menubar, Pagination, Sidebar

### Feedback & Overlays
- Alert, Alert Dialog, Dialog, Drawer, Sheet, Toast, Toaster, Sonner
- Hover Card, Popover, Tooltip, Progress, Spinner, Skeleton

### Data Display
- Avatar, Badge, Table, Empty, Item, Kbd

### Utilities
- Aspect Ratio, Button Group, Chart, Carousel, Command, Context Menu
- Dropdown Menu, Field, Input Group, Resizable, Scroll Area, Toggle, Toggle Group

### Hooks
- use-mobile, use-toast, use-data-table-filters

## Component Philosophy

All components follow these principles:

1. **Headless UI** - Built on Base UI primitives for maximum flexibility
2. **Composition** - Components are composable and work well together
3. **Accessibility** - ARIA attributes and keyboard navigation built-in
4. **Styling** - Tailwind CSS with CVA for variant management
5. **Type Safety** - Full TypeScript support with proper prop types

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
- `@base-ui/react` - Headless UI primitives
- `class-variance-authority` - Variant management
- `clsx` + `tailwind-merge` - Utility class merging

### Icons
- `@tabler/icons-react` - Icon library

## Migration Notes

This package consolidates UI components from:
- `apps/central-lab-portal/components/ui/` (primary source)
- `apps/green-passport-web/components/ui/` (selected overrides for better accessibility)

### Key Improvements
- ✅ Standardized import paths (`@/lib/utils/tw`)
- ✅ Better accessibility (e.g., `role='button'` on Button component)
- ✅ Consistent styling patterns
- ✅ Unified dependency stack

## License

Private - Internal use only within the Digital Transformation monorepo.

