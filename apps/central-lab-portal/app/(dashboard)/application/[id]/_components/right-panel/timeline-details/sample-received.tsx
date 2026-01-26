import Image from 'next/image';

interface DetailListItem {
  label: string;
  value?: string | React.ReactNode;
}

function DetailList({ items }: { items: DetailListItem[] }) {
  return (
    <dl className='grid grid-cols-2 gap-x-4 gap-y-3'>
      {items.map((item) => (
        <div key={item.label}>
          <dt className='text-sm text-muted-foreground'>{item.label}</dt>
          <dd className='text-sm font-medium mt-0.5'>{item.value || '--'}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SampleReceived() {
  // Placeholder images - replace with actual sample images
  const sampleImages = [
    'https://directus-egap-asset.dt-dev.vnsilicon.cloud/1113ab7f-684b-45ce-8e99-8caf045a0482.webp',
    'https://directus-egap-asset.dt-dev.vnsilicon.cloud/bc3c41ec-c1b0-419d-8f92-0f0bb7a7da04.png',
    'https://directus-egap-asset.dt-dev.vnsilicon.cloud/3c0e2c62-6fad-4972-bbf4-8d51d4a768c5.png',
  ];

  return (
    <div className='ml-11 p-4 bg-muted/30 rounded-lg border-l-2 border-primary space-y-4'>
      <div>
        <h4 className='text-sm font-semibold mb-3'>Sample Information</h4>
        <DetailList
          items={[
            { label: 'Sample ID', value: 'SMP-2025-00123' },
            { label: 'Received Date', value: 'October 1, 2025' },
            { label: 'Received By', value: 'Lab Technician - Niran K.' },
            { label: 'Sample Condition', value: 'Good - No Damage' },
            { label: 'Temperature', value: '4°C (Refrigerated)' },
            { label: 'Quantity', value: '5 Units' },
          ]}
        />
      </div>

      <div>
        <h4 className='text-sm font-semibold mb-2'>Sample Images</h4>
        <div className='grid grid-cols-3 gap-2'>
          {sampleImages.map((src, index) => (
            <div
              key={index}
              className='relative aspect-video overflow-hidden rounded-md border'
            >
              <Image
                src={src}
                alt={`Sample image ${index + 1}`}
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
        <p className='text-sm text-muted-foreground'>
          Sample received in excellent condition. All packaging intact. Stored in
          refrigerated storage unit B-12. Ready for testing procedures.
        </p>
      </div>
    </div>
  );
}
