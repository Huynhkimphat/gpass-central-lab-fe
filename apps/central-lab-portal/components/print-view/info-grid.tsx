export default function PrintViewInfoGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className='grid grid-cols-12 border-t border-l border-foreground'>
      {children}
    </div>
  );
}
