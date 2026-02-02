'use client';

import Link from 'next/link';

import { IconBuilding, IconMapPin } from '@tabler/icons-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import { BRANCH_LOCATIONS, getBranchLabel } from '../../config';
import { EnhancedBranchStats } from '../../type';

interface BranchMapViewProps {
  branches: EnhancedBranchStats[];
}

export function BranchMapView({ branches }: BranchMapViewProps) {
  // Create a map of branch stats by branch ID
  const branchStatsMap = new Map(branches.map((b) => [b.branch, b]));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Branch Locations</CardTitle>
        <CardDescription>Central Lab branches across Thailand</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {BRANCH_LOCATIONS.map((location) => {
            const stats = branchStatsMap.get(location.branch);
            const completionRate = stats
              ? ((stats.completedApplications / stats.totalApplications) * 100).toFixed(1)
              : '0';

            return (
              <div
                key={location.branch}
                className='group relative rounded-lg border bg-card p-4 transition-all hover:shadow-md'
              >
                <div className='mb-3 flex items-start justify-between'>
                  <div className='flex items-center gap-2'>
                    <div
                      className={`rounded-full p-2 ${
                        Number(completionRate) >= 70
                          ? 'bg-green-100 text-green-700'
                          : Number(completionRate) >= 50
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      <IconBuilding className='size-4' />
                    </div>
                    <div>
                      <h3 className='font-medium'>
                        {getBranchLabel(location.branch, 'en')}
                      </h3>
                      <p className='text-xs text-muted-foreground'>
                        {getBranchLabel(location.branch, 'th')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className='mb-3 flex items-start gap-2 text-sm text-muted-foreground'>
                  <IconMapPin className='mt-0.5 size-4 shrink-0' />
                  <p className='text-xs'>{location.address}</p>
                </div>

                {stats && (
                  <div className='mb-3 space-y-2'>
                    <div className='flex items-center justify-between text-sm'>
                      <span className='text-muted-foreground'>Total Applications</span>
                      <span className='font-medium'>
                        {stats.totalApplications.toLocaleString()}
                      </span>
                    </div>
                    <div className='flex items-center justify-between text-sm'>
                      <span className='text-muted-foreground'>Completion Rate</span>
                      <Badge
                        variant={
                          Number(completionRate) >= 70
                            ? 'success'
                            : Number(completionRate) >= 50
                              ? 'default'
                              : 'destructive'
                        }
                      >
                        {completionRate}%
                      </Badge>
                    </div>
                    <div className='flex items-center justify-between text-sm'>
                      <span className='text-muted-foreground'>Revenue</span>
                      <span className='font-medium'>
                        ฿{(stats.totalRevenue / 1000).toFixed(0)}K
                      </span>
                    </div>
                  </div>
                )}

                <Link href={`/branch-details/${location.branch}`}>
                  <Button variant='outline' size='sm' className='w-full'>
                    View Details
                  </Button>
                </Link>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
