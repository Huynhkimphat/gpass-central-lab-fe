export default function CardStatText({
  title,
  description,
  value,
}: {
  title: string;
  value?: string | number;
  description?: string;
}) {
  return (
    <div>
      <p className='text-sm font-medium text-muted-foreground'>{title}</p>
      {value && <p className='text-2xl font-bold mt-2'>{value}</p>}
      {description && <p className='text-xs text-muted-foreground mt-1'>{description}</p>}
    </div>
  );
}
