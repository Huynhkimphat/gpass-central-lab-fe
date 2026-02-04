'use client';

import { FileQuestion, FileX } from 'lucide-react';

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';

import type { ReviewDocument } from '../../../_lib/type';
import { CSVViewer } from './csv-viewer';
import { ImageViewer } from './image-viewer';
import { PDFViewerIframe } from './pdf-viewer_iframe';

interface DocumentViewerProps {
  document: ReviewDocument | null;
}

function UnsupportedFileType({ fileName }: { fileName: string }) {
  return (
    <div className='flex h-full items-center justify-center'>
      <Empty>
        <EmptyMedia>
          <FileQuestion className='size-12' />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>Unsupported File Type</EmptyTitle>
          <EmptyDescription>
            Cannot preview &quot;{fileName}&quot;. This file type is not supported for
            preview.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}

export function DocumentViewer({ document }: DocumentViewerProps) {
  if (!document) {
    return (
      <div className='flex h-full items-center justify-center'>
        <Empty>
          <EmptyMedia>
            <FileX className='size-12' />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>No Document Selected</EmptyTitle>
            <EmptyDescription>
              Select a document from the list to preview its contents.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    );
  }

  switch (document.fileType) {
    case 'pdf':
      return <PDFViewerIframe fileUrl={document.fileUrl} />;
    case 'image':
      return <ImageViewer fileUrl={document.fileUrl} fileName={document.fileName} />;
    case 'csv':
      return <CSVViewer fileUrl={document.fileUrl} />;
    default:
      return <UnsupportedFileType fileName={document.fileName} />;
  }
}
