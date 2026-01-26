'use client';

import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { ApplicationTestResults, TestStatus } from '../../../_lib/test-results-type';

interface TestResultsTableProps {
  testResults: ApplicationTestResults[];
}

export function TestResultsTable({ testResults }: TestResultsTableProps) {
  if (!testResults || testResults.length === 0) {
    return (
      <div className='text-center py-8 text-muted-foreground'>
        No test results available
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      {testResults.map((applicationResult) => (
        <div key={applicationResult.applicationId} className='space-y-3'>
          {/* Application Header */}
          <div className='border-b pb-2'>
            <div className='flex items-center justify-between'>
              <div>
                <h4 className='font-semibold text-sm'>
                  {applicationResult.applicationNumber}
                </h4>
                <p className='text-xs text-muted-foreground'>
                  {applicationResult.clientName} (ID: {applicationResult.clientId})
                </p>
              </div>
              <div className='text-right text-xs text-muted-foreground'>
                <p>{applicationResult.sampleType}</p>
                <p>{applicationResult.collectionDate}</p>
              </div>
            </div>
          </div>

          {/* Test Results Table */}
          <div className='border rounded-md overflow-hidden'>
            <Table>
              <TableHeader>
                <TableRow className='bg-muted/50'>
                  <TableHead className='text-xs'>Parameter</TableHead>
                  <TableHead className='text-xs'>Method</TableHead>
                  <TableHead className='text-xs'>Unit</TableHead>
                  <TableHead className='text-xs text-right'>Result</TableHead>
                  <TableHead className='text-xs text-right'>Limit (MRL)</TableHead>
                  <TableHead className='text-xs text-center'>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applicationResult.testResults.map((test, index) => (
                  <TableRow key={`${applicationResult.applicationId}-${index}`}>
                    <TableCell className='text-xs font-medium'>
                      {test.parameter}
                    </TableCell>
                    <TableCell className='text-xs'>{test.method}</TableCell>
                    <TableCell className='text-xs'>{test.unit}</TableCell>
                    <TableCell className='text-xs text-right'>
                      {test.result.toFixed(2)}
                    </TableCell>
                    <TableCell className='text-xs text-right'>
                      {test.limit.toFixed(2)}
                    </TableCell>
                    <TableCell className='text-center'>
                      <Badge
                        variant={
                          test.status === TestStatus.PASS ? 'success' : 'destructive'
                        }
                        className='text-xs'
                      >
                        {test.status === TestStatus.PASS ? 'PASS' : 'FAIL'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      ))}
    </div>
  );
}
