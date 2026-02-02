'use client';

import { IconMapPin, IconMapPinOff } from '@tabler/icons-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useConfig } from '@/providers/config-context';

interface FarmLocationMapProps {
  farmLocation?: {
    lat: number;
    lng: number;
  };
  farmName?: string;
  className?: string;
}

export function FarmLocationMap({
  farmLocation,
  farmName = 'Farm',
  className,
}: FarmLocationMapProps) {
  const { googleMapsApiKey } = useConfig();

  if (!farmLocation) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <IconMapPin className='h-5 w-5' />
            Farm Location
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='flex flex-col items-center justify-center py-12 text-center text-muted-foreground'>
            <IconMapPinOff className='h-12 w-12 mb-4 opacity-20' />
            <p className='text-sm'>No location data available</p>
            <p className='text-xs mt-1'>Farm coordinates have not been recorded</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const { lat, lng } = farmLocation;

  // Generate Google Maps embed URL
  const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${googleMapsApiKey || 'YOUR_API_KEY'}&q=${lat},${lng}&zoom=10&maptype=roadmap`;

  // Generate Google Maps link for opening in new tab
  const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <Card className={className}>
      <CardHeader>
        <div className='flex items-center justify-between'>
          <CardTitle className='flex items-center gap-2'>
            <IconMapPin className='h-5 w-5' />
            Farm Location
          </CardTitle>
          <a
            href={mapLinkUrl}
            target='_blank'
            rel='noopener noreferrer'
            className='text-xs text-primary hover:underline'
          >
            Open in Google Maps
          </a>
        </div>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {/* Coordinates display */}
          <div className='flex items-center justify-between text-sm bg-muted/50 rounded-md p-3'>
            <span className='text-muted-foreground'>Coordinates</span>
            <span className='font-mono font-medium'>
              {lat.toFixed(6)}, {lng.toFixed(6)}
            </span>
          </div>

          {/* Map embed */}
          <div className='relative w-full h-[300px] rounded-lg overflow-hidden border bg-muted'>
            {googleMapsApiKey ? (
              <iframe
                title={`Map location for ${farmName}`}
                src={mapEmbedUrl}
                width='100%'
                height='100%'
                style={{ border: 0 }}
                allowFullScreen
                loading='lazy'
                referrerPolicy='no-referrer-when-downgrade'
              />
            ) : (
              <div className='flex items-center justify-center h-full'>
                <div className='text-center text-muted-foreground px-4'>
                  <IconMapPinOff className='h-12 w-12 mx-auto mb-4 opacity-20' />
                  <p className='text-sm'>Map preview unavailable</p>
                  <p className='text-xs mt-1'>Google Maps API key not configured</p>
                  <a
                    href={mapLinkUrl}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-xs text-primary hover:underline mt-2 inline-block'
                  >
                    View location in Google Maps
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
