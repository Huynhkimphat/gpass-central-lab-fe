'use client';

import { useState } from 'react';

import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map,
  Pin,
} from '@vis.gl/react-google-maps';

import { useConfig } from '@/providers/config-context';
import { CentralLabBranch } from '@/types/central-lab-form';

// Thailand center coordinates
const THAILAND_CENTER = { lat: 13.7563, lng: 100.9925 };
const DEFAULT_ZOOM = 6;

export interface BranchLocationWithData {
  branch: CentralLabBranch;
  lat: number;
  lng: number;
  address: string;
  addressTh?: string;
  samples?: number;
  label: string;
}

interface BranchGoogleMapProps {
  locations: BranchLocationWithData[];
}

export function BranchGoogleMap({ locations }: BranchGoogleMapProps) {
  const { googleMapsApiKey } = useConfig();
  const [selectedLocation, setSelectedLocation] = useState<BranchLocationWithData | null>(
    null
  );

  if (!googleMapsApiKey) {
    return (
      <div className='h-full w-full flex items-center justify-center bg-muted text-muted-foreground text-sm'>
        Google Maps API key not configured
      </div>
    );
  }

  return (
    <APIProvider apiKey={googleMapsApiKey}>
      <Map
        defaultCenter={THAILAND_CENTER}
        defaultZoom={DEFAULT_ZOOM}
        gestureHandling='cooperative'
        disableDefaultUI
        mapId='branch-locations-map'
        className='h-full w-full'
      >
        {locations.map((location) => (
          <AdvancedMarker
            key={location.branch}
            position={{ lat: location.lat, lng: location.lng }}
            onClick={() => setSelectedLocation(location)}
          >
            <Pin background='#3b82f6' borderColor='#1d4ed8' glyphColor='#ffffff' />
          </AdvancedMarker>
        ))}

        {selectedLocation && (
          <InfoWindow
            position={{ lat: selectedLocation.lat, lng: selectedLocation.lng }}
            onCloseClick={() => setSelectedLocation(null)}
          >
            <div className='text-sm p-1'>
              <p className='font-semibold'>{selectedLocation.label}</p>
              <p className='text-muted-foreground text-xs'>{selectedLocation.address}</p>
              {selectedLocation.samples !== undefined && (
                <p className='mt-1 text-xs'>
                  Samples:{' '}
                  <span className='font-medium'>
                    {selectedLocation.samples.toLocaleString()}
                  </span>
                </p>
              )}
            </div>
          </InfoWindow>
        )}
      </Map>
    </APIProvider>
  );
}
