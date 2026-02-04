'use client';

interface PDFViewerProps {
  fileUrl: string;
}

export function PDFViewerIframe({ fileUrl }: PDFViewerProps) {
  return (
    <iframe
      src={fileUrl}
      className='h-full w-full border-0 rounded-xl bg-background'
      title='PDF Viewer'
    />
  );
}
