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
    <h4 className='text-lg font-medium text-foreground mb-2'>{title}</h4>
    <div>{children}</div>
  </div>
);
