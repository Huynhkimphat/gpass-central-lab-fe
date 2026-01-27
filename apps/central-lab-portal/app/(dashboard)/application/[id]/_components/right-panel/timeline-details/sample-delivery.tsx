import Image from 'next/image';

import { DetailList } from './detail-list';

export function SampleDelivery() {
  const sampleImages = [
    'https://directus-egap-asset.dt-dev.vnsilicon.cloud/ec525092-f178-42a6-b64a-4f731dc6b84d.png',
  ];

  return (
    <div className='ml-11 p-4 bg-muted/30 rounded-lg border-l-2 border-primary space-y-4'>
      <div>
        <h4 className='text-sm font-semibold mb-3'>Delivery Information</h4>
        <DetailList
          items={[
            { label: 'Delivery Method', value: 'Express Courier' },
            { label: 'Tracking ID', value: 'TRK-2025-ABC123' },
            { label: 'Courier Name', value: 'Flash Express' },
            { label: 'Estimated Delivery', value: 'April 2, 2025' },
            { label: 'Delivery Address', value: 'Central Lab, Bangkok 10400' },
            { label: 'Contact Person', value: 'Dr. Somchai Prasert' },
          ]}
        />
      </div>

      <div>
        <h4 className='text-sm font-semibold mb-2'>Delivery Images</h4>
        <div className='grid grid-cols-3 gap-2'>
          {sampleImages.map((src, index) => (
            <div
              key={index}
              className='relative aspect-square overflow-hidden rounded-md border'
            >
              <Image
                src={src}
                alt={`Delivery image ${index + 1}`}
                fill
                className='object-cover'
                sizes='(max-width: 768px) 100vw, 33vw'
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
