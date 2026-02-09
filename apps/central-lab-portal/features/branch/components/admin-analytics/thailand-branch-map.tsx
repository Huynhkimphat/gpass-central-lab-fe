'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';

import { IconMapPin } from '@tabler/icons-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

import { BRANCH_LOCATIONS, getBranchLabel } from '../../config';
import { BranchLocation } from '../../type';

interface BranchSampleData {
  branch: string;
  samples: number;
}

export interface ThailandBranchMapProps {
  branchData?: BranchSampleData[];
  className?: string;
}

// Thailand center coordinates
const THAILAND_CENTER = {
  lat: 13.7563,
  lng: 100.9925,
};

// Dynamic import of Google Map to avoid SSR issues
const BranchGoogleMap = dynamic(
  () => import('./google-map').then((mod) => mod.BranchGoogleMap),
  {
    ssr: false,
    loading: () => (
      <div className='flex items-center justify-center h-full'>
        <Skeleton className='w-full h-full' />
      </div>
    ),
  }
);

export function ThailandBranchMap({ branchData, className }: ThailandBranchMapProps) {
  // Generate Google Maps link for opening in new tab (centered on Thailand)
  const mapLinkUrl = `https://www.google.com/maps/@${THAILAND_CENTER.lat},${THAILAND_CENTER.lng},6z`;

  const branchLocationsWithSamples = useMemo(() => {
    return BRANCH_LOCATIONS.map((loc) => ({
      ...loc,
      samples: branchData?.find((b) => b.branch === loc.branch)?.samples,
      label: getBranchLabel(loc.branch, 'en'),
    }));
  }, [branchData]);

  return (
    <Card className={className}>
      <CardHeader className='pb-2'>
        <div className='flex items-center justify-between'>
          <CardTitle className='flex items-center gap-2 text-base'>
            <IconMapPin className='h-5 w-5' />
            Branch Locations
          </CardTitle>
          <a
            href={mapLinkUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='text-xs text-primary hover:underline'
          >
            Open Map
          </a>
        </div>
      </CardHeader>
      <CardContent className='pt-0'>
        <div className='space-y-3'>
          {/* Map display */}
          <div className='relative w-full h-[220px] rounded-lg overflow-hidden border bg-muted'>
            <BranchGoogleMap locations={branchLocationsWithSamples} />
          </div>

          {/* Branch legend */}
          <div className='grid grid-cols-2 gap-2 text-xs'>
            {BRANCH_LOCATIONS.slice(0, 4).map((loc) => (
              <BranchMarkerItem
                key={loc.branch}
                location={loc}
                samples={branchData?.find((b) => b.branch === loc.branch)?.samples}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function BranchMarkerItem({
  location,
  samples,
}: {
  location: BranchLocation;
  samples?: number;
}) {
  const label = getBranchLabel(location.branch, 'en');

  return (
    <div className='flex items-center gap-1.5'>
      <div className='w-2 h-2 rounded-full bg-blue-500' />
      <span className='text-muted-foreground truncate'>{label}</span>
      {samples !== undefined && (
        <span className='ml-auto font-medium'>{samples.toLocaleString()}</span>
      )}
    </div>
  );
}
