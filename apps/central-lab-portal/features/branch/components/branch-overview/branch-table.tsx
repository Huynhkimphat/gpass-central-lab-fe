'use client';

import { type Route } from 'next';
import Link from 'next/link';

import { IconArrowRight } from '@tabler/icons-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import type { BranchOverviewData } from '../../type';

interface BranchTableProps {
  data: BranchOverviewData;
}

export function BranchTable({ data }: BranchTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Branch Details</CardTitle>
        <CardDescription>Detailed statistics for each branch</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Branch</TableHead>
              <TableHead className='text-right'>Total</TableHead>
              <TableHead className='text-right'>Completed</TableHead>
              <TableHead className='text-right'>Pending</TableHead>
              <TableHead className='text-right'>This Month</TableHead>
              <TableHead className='text-right'>Last Month</TableHead>
              <TableHead className='text-right'>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.branches.map((branch) => (
              <TableRow key={branch.branch}>
                <TableCell className='font-medium'>{branch.branchLabel}</TableCell>
                <TableCell className='text-right'>
                  {branch.totalApplications.toLocaleString()}
                </TableCell>
                <TableCell className='text-right'>
                  <Badge variant='secondary' className='bg-green-100 text-green-800'>
                    {branch.completedApplications.toLocaleString()}
                  </Badge>
                </TableCell>
                <TableCell className='text-right'>
                  <Badge variant='secondary' className='bg-amber-100 text-amber-800'>
                    {branch.pendingApplications.toLocaleString()}
                  </Badge>
                </TableCell>
                <TableCell className='text-right'>
                  {branch.thisMonthApplications.toLocaleString()}
                </TableCell>
                <TableCell className='text-right'>
                  {branch.lastMonthApplications.toLocaleString()}
                </TableCell>
                <TableCell className='text-right'>
                  <Button
                    variant='ghost'
                    size='sm'
                    render={<Link href={`/branch-details/${branch.branch}` as Route} />}
                  >
                    View Details
                    <IconArrowRight className='size-4 ml-1' />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export function BranchTableSkeleton() {
  return (
    <Card>
      <CardHeader>
        <Skeleton className='h-6 w-32' />
        <Skeleton className='h-4 w-48' />
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className='h-12 w-full' />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
