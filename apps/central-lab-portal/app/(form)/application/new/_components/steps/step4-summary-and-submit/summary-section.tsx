interface SummarySectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const SummarySection = ({
  title,
  children,
  className = '',
}: SummarySectionProps) => (
  <div className={className}>
    <h4 className='text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-1'>{title}</h4>
    <div>{children}</div>
  </div>
);
