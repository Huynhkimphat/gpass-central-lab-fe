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

export function SampleDelivery() {
  return (
    <div className='ml-11 p-4 bg-muted/30 rounded-lg border-l-2 border-primary'>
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
  );
}
