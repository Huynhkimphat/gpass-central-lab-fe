---
name: Multi-Step Form Implementation
overview: Implement a 4-step Central Lab Application Form with URL-based navigation, LocalStorage persistence, responsive stepper/progress UI, and per-step validation using base-ui components.
todos:
  - id: base-ui-components
    content: Create stepper, progress-bar, collapsible-section, and textarea base-ui components
    status: completed
  - id: schema-updates
    content: Update schemas with conditional validation using Zod refine for all TODO items
    status: completed
  - id: form-hooks
    content: Create useFormStep (URL state) and useFormStorage (LocalStorage) hooks
    status: completed
  - id: form-context
    content: Create FormContext provider for shared state across steps
    status: completed
  - id: form-navigation
    content: Create responsive FormNavigation component (stepper on desktop, progress on mobile)
    status: completed
  - id: step1-component
    content: Implement Step 1 UI with collapsible sections for field grouping
    status: completed
  - id: step2-component
    content: Implement Step 2 UI with dynamic sample list add/remove functionality
    status: completed
  - id: step3-component
    content: Implement Step 3 UI with test method, remark, and payment fields
    status: completed
  - id: step4-component
    content: Implement Step 4 summary view with edit links and submit button
    status: completed
  - id: main-form-container
    content: Update main form container with step routing and server action integration
    status: completed
  - id: testing-polish
    content: Test all flows, responsive design, and edge cases
    status: completed
---

# Multi-Step Central Lab Application Form

## Architecture Overview

```mermaid
flowchart TB
    subgraph FormContainer[Form Container]
        URLState[URL State Management]
        LocalStorage[LocalStorage Persistence]
        FormContext[Form Context Provider]
    end
    
    subgraph Navigation[Navigation UI]
        Stepper[Desktop/Tablet Stepper]
        ProgressBar[Mobile Progress Bar]
    end
    
    subgraph Steps[Form Steps]
        Step1[Step 1: Lab Test Information]
        Step2[Step 2: Sample]
        Step3[Step 3: Option]
        Step4[Step 4: Summary and Submit]
    end
    
    FormContainer --> Navigation
    FormContainer --> Steps
    Step1 --> Step2 --> Step3 --> Step4
```

## File Structure

```
components/
├── base-ui-form/
│   ├── stepper.tsx              # NEW: Desktop/Tablet stepper
│   ├── progress-bar.tsx         # NEW: Mobile progress indicator
│   ├── collapsible-section.tsx  # NEW: Expandable sections
│   ├── textarea.tsx             # NEW: Textarea component
│   └── ... (existing)
├── central-lab-application-form/
│   ├── index.tsx                # Main form container
│   ├── action.ts                # Server action (update)
│   ├── schema.ts                # Combined schema (update)
│   ├── utils.ts                 # Form utilities (update)
│   ├── context.tsx              # NEW: Form context provider
│   ├── hooks/
│   │   ├── use-form-step.ts     # NEW: URL state + navigation
│   │   └── use-form-storage.ts  # NEW: LocalStorage persistence
│   ├── components/
│   │   ├── form-navigation.tsx  # NEW: Stepper/Progress wrapper
│   │   ├── step-container.tsx   # NEW: Step layout wrapper
│   │   └── sample-list-item.tsx # NEW: Dynamic sample list item
│   └── steps/
│       ├── step1-lab-test-information/
│       │   ├── schema.ts        # Update with conditional validation
│       │   └── index.tsx        # NEW: Step 1 form UI
│       ├── step2-sample/
│       │   ├── schema.ts        # Update with min 1 sample validation
│       │   └── index.tsx        # NEW: Step 2 form UI
│       ├── step3-option/
│       │   ├── schema.ts        # (already complete)
│       │   └── index.tsx        # NEW: Step 3 form UI
│       └── step4-summary-and-submit/
│           ├── schema.ts        # (already complete)
│           └── index.tsx        # NEW: Step 4 summary + submit UI
```

## Implementation Details

### 1. Schema Updates with Conditional Validation

**Step 1 Schema** ([`step1-lab-test-information/schema.ts`](components/central-lab-application-form/steps/step1-lab-test-information/schema.ts)):

- Add `.refine()` to make `contactPersonFax` required when `trInform === "fax"`
- Add `.refine()` to make `contactPersonLineId` required when `trInform === "line"`
- Add `.refine()` to make `contactPersonEmail` required when `trInform === "email"`
- Add `.refine()` to make `byPostAddress` required when `byPost === "other"`

**Step 2 Schema** ([`step2-sample/schema.ts`](components/central-lab-application-form/steps/step2-sample/schema.ts)):

- Add `.refine()` to require `standardLimitation` when `moreInformation === "show-standard-limitation"`
- Add `.refine()` to require `sampleDeliveryMeansOther` when `sampleDeliveryMeans === "other"`
- Add `.min(1)` to `sampleList` array for at least one sample validation
- Add `sampleCondition` field with enum `["normal", "special"]` (from image)
- Add `customerCode` field for customer reference

### 2. Base UI Components

**Stepper Component** - For desktop/tablet (768px+):

- Horizontal numbered steps with labels
- Visual indication of current, completed, and pending steps
- Clickable navigation to completed steps only

**Progress Bar Component** - For mobile (<768px):

- Compact progress indicator showing "Step X of Y"
- Visual progress bar with percentage

**Collapsible Section Component** - Using base-ui `Collapsible`:

- Expandable/collapsible sections for Step 1 field grouping
- Animated open/close with chevron indicator

### 3. Form Context and Hooks

**useFormStep Hook**:

- Read/write step from URL query parameter (`?step=1`)
- Functions: `goToStep()`, `nextStep()`, `prevStep()`
- Validate current step before allowing navigation forward

**useFormStorage Hook**:

- Persist form data to LocalStorage under key `central-lab-application-draft`
- Auto-save on field changes with debouncing
- Load saved data on mount
- Clear storage on successful submission

**Form Context Provider**:

- Share form state across all step components
- Expose validation errors, loading state, and handlers

### 4. Step Components

**Step 1 - Lab Test Information** (split into collapsible sections):

1. Central Lab Selection (radio buttons)
2. Company Information for Test Report (EN/TH names, addresses)
3. Tax Invoice Information (company, address, tax ID, branch)
4. Test Report Delivery (checkboxes, radio buttons)
5. Contact Person (name, position, tel, fax, mobile, line, email)

**Step 2 - Sample** (dynamic list UI):

- Objective selection (radio + conditional text input for "Other")
- More Information (optional radio + conditional text)
- Container and Temperature settings
- Sample Delivery Means (radio + conditional text for "Other")
- Sample List with add/remove functionality per the attached image design

**Step 3 - Option**:

- Test Method (radio)
- Remark (textarea with 1000 char limit)
- Payment (radio)

**Step 4 - Summary and Submit**:

- Read-only summary of all entered data
- Edit links to jump back to specific steps
- Send By field
- Submit button with loading state

### 5. Responsive Layout Strategy

```css
/* Mobile First Approach */
.form-container {
  max-width: 100%;
  min-height: 100dvh;  /* Safe for LIFF */
  padding: 16px;
}

@media (min-width: 768px) {  /* Tablet */
  .form-container {
    max-width: 720px;
    padding: 24px;
  }
}

@media (min-width: 1024px) {  /* Desktop */
  .form-container {
    max-width: 960px;
    padding: 32px;
  }
}
```

### 6. Validation Flow

```mermaid
flowchart LR
    UserClicksNext[User clicks Next]
    ValidateStep[Validate current step schema]
    ShowErrors{Errors?}
    DisplayErrors[Display field errors]
    SaveToStorage[Save to LocalStorage]
    NavigateNext[Navigate to next step]
    
    UserClicksNext --> ValidateStep
    ValidateStep --> ShowErrors
    ShowErrors -->|Yes| DisplayErrors
    ShowErrors -->|No| SaveToStorage
    SaveToStorage --> NavigateNext
```

### 7. Sample List UI Design (Step 2)

Per the attached image, each sample item will include:

- Sample Name (text input)
- Customer Code (text input)
- Qty/Container (number input)
- Container Unit (text input)
- Total (number input)
- Condition dropdown (Normal/Special)
- Test Items (text input)
- Remove button (red "Remove" link)

Add Sample button at the top with green styling.

## Key Dependencies

- `@base-ui-components/react` - UI components (already installed)
- `zod` v4 - Schema validation (already installed)
- `framer-motion` - Animations for collapsible (already installed)
- `lucide-react` - Icons (already installed)

## Edge Cases to Handle

1. Browser back/forward navigation between steps
2. Form data recovery after accidental page close
3. Validation errors display with scroll-to-first-error
4. Empty sampleList preventing submission
5. Conditional field visibility and validation sync
6. Mobile keyboard avoiding form inputs in LIFF