'use client';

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

import { changeBranch } from '../../actions';
import type { BranchOverviewData, BranchStats } from '../../type';

interface BranchTableProps {
  data: BranchOverviewData;
}

export function BranchTable({ data }: BranchTableProps) {
  const handleViewBranch = async (branch: BranchStats) => {
    await changeBranch(branch.branch);
  };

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
                  <form action={() => handleViewBranch(branch)}>
                    <Button type='submit' variant='ghost' size='sm'>
                      View
                      <IconArrowRight className='size-4 ml-1' />
                    </Button>
                  </form>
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
