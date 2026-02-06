'use client';

import { IconCalendar, IconFileText, IconFlask, IconUser } from '@tabler/icons-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import type { CustomerApplication } from '../_lib/type';
import {
  formatApplicationId,
  formatCompletionPercentage,
  formatDate,
  getApplicationStatusLabel,
  getApplicationStatusVariant,
  getApplicationTypeLabel,
  getResultLabel,
  getResultVariant,
} from '../_lib/utils';

interface ApplicationSheetProps {
  application: CustomerApplication;
  children?: React.ReactNode;
}

/**
 * Application Quick-View Sheet Component
 * Displays application details in a side panel without navigating away
 * Following the Master-Detail-Slide pattern from CONTEXT.md
 */
export function ApplicationSheet({ application, children }: ApplicationSheetProps) {
  return (
    <Sheet>
      <SheetTrigger>
        {children || (
          <Button variant='link' className='text-blue-600 p-0 h-auto font-mono'>
            {formatApplicationId(application.applicationId)}
          </Button>
        )}
      </SheetTrigger>
      <SheetContent className='md:min-w-lg p-3 overflow-y-auto'>
        <SheetHeader className='p-0 py-2 pb-6'>
          <SheetTitle className='text-xl font-semibold'>
            Application Quick-View
          </SheetTitle>
          <SheetDescription className='text-base'>
            Application ID:{' '}
            <span className='font-mono font-semibold text-foreground'>
              {formatApplicationId(application.applicationId)}
            </span>
          </SheetDescription>
        </SheetHeader>

        <div className='space-y-6'>
          {/* Status and Type Badges */}
          <div className='flex flex-wrap items-center gap-2'>
            <Badge
              variant={getApplicationStatusVariant(application.status)}
              className='text-sm px-3 py-1'
            >
              {getApplicationStatusLabel(application.status)}
            </Badge>
            <Badge variant='outline' className='text-sm px-3 py-1'>
              {getApplicationTypeLabel(application.type)}
            </Badge>
            {application.result && (
              <Badge
                variant={getResultVariant(application.result)}
                className='text-sm px-3 py-1'
              >
                {getResultLabel(application.result)}
              </Badge>
            )}
          </div>

          {/* Completion Progress */}
          {application.completionPercentage !== undefined &&
            application.status === 'in_progress' && (
              <>
                <Separator />
                <div className='space-y-3 p-4 bg-muted/50 rounded-lg'>
                  <div className='flex items-center justify-between'>
                    <span className='text-sm font-medium text-foreground'>Progress</span>
                    <span className='text-sm font-semibold text-primary'>
                      {formatCompletionPercentage(application.completionPercentage)}
                    </span>
                  </div>
                  <Progress value={application.completionPercentage} className='h-2' />
                </div>
              </>
            )}

          <Separator />

          {/* Application Information */}
          <div className='space-y-5'>
            <h3 className='text-lg font-semibold text-foreground'>Application Details</h3>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
              {/* Application ID */}
              <div className='space-y-2 p-4 bg-muted/30 rounded-lg border border-border/50'>
                <div className='flex items-center gap-2 text-sm font-medium text-muted-foreground'>
                  <IconFileText className='h-4 w-4' />
                  <span>Application ID</span>
                </div>
                <div className='font-mono text-base font-semibold text-foreground'>
                  {formatApplicationId(application.applicationId)}
                </div>
              </div>

              {/* Submitted Date */}
              <div className='space-y-2 p-4 bg-muted/30 rounded-lg border border-border/50'>
                <div className='flex items-center gap-2 text-sm font-medium text-muted-foreground'>
                  <IconCalendar className='h-4 w-4' />
                  <span>Submitted Date</span>
                </div>
                <div className='text-base font-semibold text-foreground'>
                  {formatDate(application.submittedDate)}
                </div>
              </div>
              {/* Result Date */}
              {application.resultDate && (
                <div className='space-y-2 p-4 bg-muted/30 rounded-lg border border-border/50'>
                  <div className='flex items-center gap-2 text-sm font-medium text-muted-foreground'>
                    <IconCalendar className='h-4 w-4' />
                    <span>Result Date</span>
                  </div>
                  <div className='text-base font-semibold text-foreground'>
                    {formatDate(application.resultDate)}
                  </div>
                </div>
              )}
            </div>

            {/* Assigned Scientist */}
            {application.assignedScientist && (
              <div className='space-y-2 p-4 bg-muted/30 rounded-lg border border-border/50'>
                <div className='flex items-center gap-2 text-sm font-medium text-muted-foreground'>
                  <IconUser className='h-4 w-4' />
                  <span>Assigned Scientist</span>
                </div>
                <div className='text-base font-semibold text-foreground'>
                  {application.assignedScientist.name}
                </div>
              </div>
            )}
          </div>

          {/* Samples Table */}
          {application.samples && application.samples.length > 0 && (
            <>
              <Separator />
              <div className='space-y-4'>
                <div className='flex items-center gap-2'>
                  <IconFlask className='h-5 w-5 text-muted-foreground' />
                  <h3 className='text-lg font-semibold text-foreground'>
                    Sample Details
                  </h3>
                </div>
                <div className='overflow-hidden rounded-lg border border-border/50'>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className='text-left font-semibold'>
                          Sample Code
                        </TableHead>
                        <TableHead className='text-right font-semibold'>Normal</TableHead>
                        <TableHead className='text-right font-semibold'>Defect</TableHead>
                        <TableHead className='text-right font-semibold'>
                          Price (฿)
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {application.samples.map((sample, index) => (
                        <TableRow
                          key={sample.sampleCode}
                          className={index % 2 === 0 ? 'bg-background' : 'bg-muted/20'}
                        >
                          <TableCell className='font-mono font-medium'>
                            {sample.sampleCode}
                          </TableCell>
                          <TableCell className='text-right font-medium'>
                            {sample.normal.toLocaleString()}
                          </TableCell>
                          <TableCell className='text-right font-medium text-destructive'>
                            {sample.defect.toLocaleString()}
                          </TableCell>
                          <TableCell className='text-right font-semibold'>
                            {sample.price.toLocaleString('en-US', {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                    {application.samples.length > 1 && (
                      <TableFooter>
                        <TableRow>
                          <TableCell className='font-semibold'>Total</TableCell>
                          <TableCell className='text-right font-semibold'>
                            {application.samples
                              .reduce((sum, s) => sum + s.normal, 0)
                              .toLocaleString()}
                          </TableCell>
                          <TableCell className='text-right font-semibold text-destructive'>
                            {application.samples
                              .reduce((sum, s) => sum + s.defect, 0)
                              .toLocaleString()}
                          </TableCell>
                          <TableCell className='text-right font-semibold'>
                            {application.samples
                              .reduce((sum, s) => sum + s.price, 0)
                              .toLocaleString('en-US', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                          </TableCell>
                        </TableRow>
                      </TableFooter>
                    )}
                  </Table>
                </div>
              </div>
            </>
          )}

          {/* Additional Info Section */}
          {application.status === 'completed' && application.result === 'fail' && (
            <>
              <Separator />
              <div className='p-4 bg-destructive/10 border border-destructive/30 rounded-lg'>
                <div className='flex items-start gap-3'>
                  <div className='shrink-0 w-5 h-5 rounded-full bg-destructive/20 flex items-center justify-center mt-0.5'>
                    <span className='text-destructive text-xs font-bold'>!</span>
                  </div>
                  <div className='space-y-1'>
                    <p className='text-sm font-semibold text-destructive'>
                      Test Failed - Review Recommended
                    </p>
                    <p className='text-sm text-muted-foreground leading-relaxed'>
                      This application did not meet the required standards. Please review
                      the full report for mitigation recommendations.
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}

          <Separator />

          {/* Action Buttons */}
          <div className='flex flex-col sm:flex-row gap-3 pb-4'>
            <Button variant='default' size='lg' disabled className='flex-1 font-medium'>
              View Full Details
            </Button>
            <Button variant='outline' size='lg' disabled className='flex-1 font-medium'>
              Download Report
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
