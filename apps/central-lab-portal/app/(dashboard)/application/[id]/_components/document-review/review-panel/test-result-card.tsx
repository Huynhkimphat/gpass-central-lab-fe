'use client';

import { FlaskConical } from 'lucide-react';

import type { TestResultItem } from '@/app/(dashboard)/application/_lib/type';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

interface TestResultCardProps {
  testResult: TestResultItem;
}

export function TestResultCard({ testResult }: TestResultCardProps) {
  return (
    <Card size='sm'>
      <CardHeader>
        <CardTitle className='flex items-center gap-2 text-sm'>
          <FlaskConical className='size-4 text-primary' />
          {testResult.testItem}
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-3'>
        {/* Result highlight */}
        <div className='flex items-baseline justify-between rounded-md bg-muted/50 px-3 py-2'>
          <span className='text-xs text-muted-foreground'>Result</span>
          <span className='text-base font-semibold'>
            {testResult.result || '-'}
            {testResult.unit && (
              <span className='ml-1 text-xs font-normal text-muted-foreground'>
                {testResult.unit}
              </span>
            )}
          </span>
        </div>

        {/* Method */}
        {testResult.method && (
          <div className='text-sm'>
            <span className='text-muted-foreground'>Method: </span>
            <span className='font-medium'>{testResult.method}</span>
          </div>
        )}

        {/* LOD & LOQ on one line */}
        {(testResult.lod || testResult.loq) && (
          <div className='flex items-center gap-1 text-xs text-muted-foreground'>
            {testResult.lod && (
              <>
                <Tooltip>
                  <TooltipTrigger className='cursor-help border-b border-dashed border-muted-foreground/50'>
                    LOD
                  </TooltipTrigger>
                  <TooltipContent>Limit of Detection</TooltipContent>
                </Tooltip>
                <span className='font-medium text-foreground'>{testResult.lod}</span>
              </>
            )}

            {testResult.lod && testResult.loq && <span className='mx-1'>·</span>}

            {testResult.loq && (
              <>
                <Tooltip>
                  <TooltipTrigger className='cursor-help border-b border-dashed border-muted-foreground/50'>
                    LOQ
                  </TooltipTrigger>
                  <TooltipContent>Limit of Quantification</TooltipContent>
                </Tooltip>
                <span className='font-medium text-foreground'>{testResult.loq}</span>
              </>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
