'use client';

import Image from 'next/image';

import { ApplicationData } from '@/app/(dashboard)/application/_lib/type';
import { useConfig } from '@/providers/config-context';

import { DetailList } from './detail-list';

export function Completed({ application }: { application: ApplicationData }) {
  // Placeholder images - replace with actual report/completion images
  const config = useConfig();
  const firstDocument = application.documents?.[0];
  const resultMedias = firstDocument
    ? [
        {
          thumbnail:
            'https://directus-egap-asset.dt-dev.vnsilicon.cloud/7fe8ffcb-8c8a-4bd9-b0e0-3c001ba11bae.png',
          url: `${config.assetDomain}/${firstDocument.filenameDisk}`,
        },
      ]
    : [];

  return (
    <div className='ml-11 p-4 bg-muted/30 rounded-lg border-l-2 border-primary space-y-4'>
      <div>
        <h4 className='text-sm font-semibold mb-3'>Completion Information</h4>
        <DetailList
          items={[
            { label: 'Result ID', value: 'RES-2025-00456' },
            { label: 'Submitted Date', value: 'October 15, 2025' },
            { label: 'Submitted By', value: 'Dr. Sarah Wilson' },
            { label: 'Test Result', value: 'Not Detected' },
          ]}
        />
      </div>

      <div>
        <h4 className='text-sm font-semibold mb-2'>Report Documents</h4>
        <div className='grid grid-cols-3 gap-2'>
          {resultMedias.map((media, index) => (
            <div
              key={index}
              onClick={() => {
                window.open(media.url, '_blank');
              }}
              className='relative aspect-square overflow-hidden rounded-md border hover:cursor-pointer hover:opacity-80'
            >
              <Image
                src={media.thumbnail}
                alt={`Report image ${index + 1}`}
                fill
                className='object-cover'
                sizes='(max-width: 768px) 100vw, 33vw'
              />
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className='text-sm font-semibold mb-2'>Notes</h4>
        <p className='text-sm text-muted-foreground'>Final conclusion: Not detected.</p>
      </div>
    </div>
  );
}
