'use client';

import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';

import { CentralLabBranch } from '@/types/central-lab-form';

// Thailand center coordinates
const THAILAND_CENTER: [number, number] = [13.7563, 100.9925];
const DEFAULT_ZOOM = 5;

// Fix for default marker icon in Next.js
const markerIcon = new L.Icon({
  iconUrl: '/central-lab/marker-icon.png',
  iconRetinaUrl: '/central-lab/marker-icon-2x.png',
  shadowUrl: '/central-lab/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export interface BranchLocationWithData {
  branch: CentralLabBranch;
  lat: number;
  lng: number;
  address: string;
  addressTh?: string;
  samples?: number;
  label: string;
}

interface LeafletMapProps {
  locations: BranchLocationWithData[];
}

export function LeafletMap({ locations }: LeafletMapProps) {
  return (
    <MapContainer
      center={THAILAND_CENTER}
      zoom={DEFAULT_ZOOM}
      scrollWheelZoom={false}
      className='h-full w-full'
      attributionControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
      />
      {locations.map((location) => (
        <Marker
          key={location.branch}
          position={[location.lat, location.lng]}
          icon={markerIcon}
        >
          <Popup>
            <div className='text-sm'>
              <p className='font-semibold'>{location.label}</p>
              <p className='text-muted-foreground text-xs'>{location.address}</p>
              {location.samples !== undefined && (
                <p className='mt-1 text-xs'>
                  Samples:{' '}
                  <span className='font-medium'>{location.samples.toLocaleString()}</span>
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
