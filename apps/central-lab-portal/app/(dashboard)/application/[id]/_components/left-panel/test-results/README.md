# Test Results Feature

This feature displays a table of test results collected from all applications submitted by the same user.

## Components

### TestResultsTable (Client Component)
- **Location**: `test-results-table.tsx`
- **Purpose**: Renders the test results in a table format with:
  - Parameter name
  - Testing method
  - Unit of measurement
  - Result value
  - Limit (MRL)
  - Status (PASS/FAIL)

## Data Flow

1. **Page Level (Server)**: `page.tsx` fetches test results via `getUserTestResults` server action
2. **Props Pass Down**: Test results are passed to `ApplicationDetailContent` as props
3. **Client Rendering**: `TestResultsTable` renders the data in a table format
4. Each application shows:
   - Application number
   - Client information
   - Sample type and collection date
   - Individual test results

This architecture prevents infinite render loops by keeping data fetching at the server component level (page) and passing data down to client components as props.

## Types

All types are defined in `_lib/test-results-type.ts`:

- `TestStatus`: Enum for PASS/FAIL
- `TestResult`: Individual test result data
- `ApplicationTestResults`: Complete application test data
- `UserTestResultsResponse`: API response format

## Server Actions

Located in `_actions/test-results.ts`:

- `getUserTestResults(userId: string)`: Fetches all test results for a user
- Currently returns mock data until API endpoint is available
- Will integrate with actual API at: `${apiUrl}/v1/test-results/user/${userId}`

## Integration

The test results section is integrated into the application detail page:

```tsx
<Card size='sm' className='mt-4'>
  <CardHeader>
    <CardTitle className='text-lg'>Test Results</CardTitle>
  </CardHeader>
  <CardContent>
    <Suspense fallback={<div>Loading test results...</div>}>
      <TestResultsSection userId={application?.userCreated?.id || ''} />
    </Suspense>
  </CardContent>
</Card>
```

## TODO: API Integration

When the backend API is ready:

1. Update the endpoint URL in `_actions/test-results.ts`
2. Remove the mock data generator function
3. Update the response type if needed to match actual API response
4. Add proper error handling and loading states
5. Add cache tags for revalidation if needed

## Mock Data

For development, the feature uses mock data showing:
- 2 sample applications
- Various test parameters (Chlorpyrifos, Carbendazim, Lead, etc.)
- Mixed PASS/FAIL statuses
- Different sample types (Processed Fruit, Fresh Fruit)
