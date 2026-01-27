interface DetailListItem {
  label: string;
  value?: string | React.ReactNode;
}

export function DetailList({ items }: { items: DetailListItem[] }) {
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
