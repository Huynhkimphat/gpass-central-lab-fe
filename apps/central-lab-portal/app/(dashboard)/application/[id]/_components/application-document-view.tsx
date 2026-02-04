'use client';

import React, { useState } from 'react';

import { IconClipboardCheck, IconFiles } from '@tabler/icons-react';

import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { useConfig } from '@/providers/config-context';

import type { ApplicationData } from '../../_lib/type';
import { CSV_MIME_TYPES, IMAGE_MIME_TYPES, PDF_MIME_TYPES } from '../_lib/config';
import type { DocumentFileType, ReviewDocument } from '../_lib/type';
import { FileExplorer } from './document-review/document-explorer';
import { DocumentViewer } from './document-review/document-viewer';
import { ReviewPanel } from './document-review/review-panel';

interface ApplicationDocumentViewProps {
  application: ApplicationData;
  commentSection?: React.ReactNode;
}

/**
 * Detect file type from MIME type or filename
 */
function detectFileType(mimeOrName?: string): DocumentFileType {
  if (!mimeOrName) return 'unknown';
  const lower = mimeOrName.toLowerCase();

  if (PDF_MIME_TYPES.some((t) => lower.includes(t)) || lower.endsWith('.pdf')) {
    return 'pdf';
  }
  if (
    IMAGE_MIME_TYPES.some((t) => lower.includes(t)) ||
    lower.endsWith('.png') ||
    lower.endsWith('.jpg') ||
    lower.endsWith('.jpeg')
  ) {
    return 'image';
  }
  if (
    CSV_MIME_TYPES.some((t) => lower.includes(t)) ||
    lower.endsWith('.csv') ||
    lower.endsWith('.xls') ||
    lower.endsWith('.xlsx')
  ) {
    return 'csv';
  }

  return 'unknown';
}

/**
 * Transform application data to review documents
 */
function getReviewDocuments(
  application: ApplicationData,
  assetDomain: string
): ReviewDocument[] {
  const documents: ReviewDocument[] = [];

  // Add resultFile if exists
  if (application?.resultFile) {
    const file = application.resultFile;
    documents.push({
      id: file.id,
      fileName: file.filenameDownload,
      fileUrl: `${assetDomain}/${file.filenameDisk}`,
      fileType: detectFileType(file.type || file.filenameDownload),
      status: 'pending',
      uploadedBy: application.userCreated?.name,
      uploadedAt: application.createdAt,
      fileSize: file.filesize,
    });
  }

  // Add mock files for development
  if (process.env.NODE_ENV === 'development' && documents.length === 0) {
    documents.push(
      {
        id: 'mock-pdf',
        fileName: 'Draft_COA.pdf',
        fileUrl: '/mock/sample.pdf',
        fileType: 'pdf',
        status: 'pending',
        uploadedBy: 'Dr. Anniar Chaka',
        uploadedAt: new Date().toISOString(),
      },
      {
        id: 'mock-csv',
        fileName: 'Lab_Raw_Data.csv',
        fileUrl: '/mock/data.csv',
        fileType: 'csv',
        status: 'verified',
        uploadedBy: 'Lab Technician',
        uploadedAt: new Date().toISOString(),
      },
      {
        id: 'mock-img',
        fileName: 'Sample_Photo.jpg',
        fileUrl: '/mock/photo.jpg',
        fileType: 'image',
        status: 'pending',
        uploadedBy: 'Field Inspector',
        uploadedAt: new Date().toISOString(),
      }
    );
  }

  return documents;
}

export function ApplicationDocumentView({
  application,
  commentSection,
}: ApplicationDocumentViewProps) {
  const isMobile = useIsMobile();
  const [selectedDocumentId, setSelectedDocumentId] = useState<string | null>(null);
  const config = useConfig();

  // Transform application data to review documents
  const documents = getReviewDocuments(application, config.assetDomain);

  // Get selected document or default to first
  const selectedDocument =
    documents.find((d) => d.id === selectedDocumentId) || documents[0] || null;

  // Auto-select first document if none selected
  if (!selectedDocumentId && documents.length > 0) {
    setSelectedDocumentId(documents[0].id);
  }

  // Mobile: Sheet for files, Drawer for review actions
  if (isMobile) {
    return (
      <div className='flex h-screen flex-col'>
        {/* Mobile Toolbar */}
        <div className='flex items-center justify-between rounded-t-xl border-b bg-background p-3'>
          {/* Files - Right Sheet */}
          <Sheet>
            <SheetTrigger className='inline-flex h-8 items-center justify-center gap-2 rounded-md border border-input bg-background px-3 text-sm font-medium shadow-xs hover:bg-accent hover:text-accent-foreground'>
              <IconFiles className='size-4' />
              Files ({documents.length})
            </SheetTrigger>
            <SheetContent side='right' className='w-[85vw] p-0'>
              <div className='h-[calc(100%-60px)]'>
                <FileExplorer
                  documents={documents}
                  selectedId={selectedDocument?.id ?? null}
                  onSelect={setSelectedDocumentId}
                />
              </div>
            </SheetContent>
          </Sheet>

          {/* Current Document Name */}
          <span className='max-w-[40%] truncate px-2 text-sm font-medium'>
            {selectedDocument?.fileName ?? 'No document'}
          </span>

          {/* Review Actions - Bottom Drawer */}
          <Drawer>
            <DrawerTrigger className='inline-flex h-8 items-center justify-center gap-2 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground shadow-xs hover:bg-primary/90'>
              <IconClipboardCheck className='size-4' />
              Review
            </DrawerTrigger>
            <DrawerContent className='max-h-[85vh]'>
              <DrawerHeader className='border-b'>
                <DrawerTitle>Review & Approve</DrawerTitle>
              </DrawerHeader>
              <div className='flex-1 h-full bg-background overflow-y-auto'>
                <ReviewPanel applicationId={application.id} document={selectedDocument}>
                  {commentSection}
                </ReviewPanel>
              </div>
            </DrawerContent>
          </Drawer>
        </div>

        {/* Full-screen Document Viewer */}
        <div className='flex-1 overflow-hidden bg-background rounded-b-xl'>
          <DocumentViewer document={selectedDocument} />
        </div>
      </div>
    );
  }

  // Desktop: Resizable three-pane layout
  return (
    <ResizablePanelGroup direction='horizontal' className='h-screen gap-2'>
      {/* LEFT: File Explorer */}
      <ResizablePanel defaultSize={15} maxSize={25}>
        <div className='flex h-full flex-col border rounded-xl bg-background'>
          <FileExplorer
            documents={documents}
            selectedId={selectedDocument?.id ?? null}
            onSelect={setSelectedDocumentId}
          />
        </div>
      </ResizablePanel>

      <ResizableHandle withHandle />

      {/* CENTER: Document Viewer */}
      <ResizablePanel defaultSize={55}>
        <div className='h-full rounded-xl border bg-background'>
          <DocumentViewer document={selectedDocument} />
        </div>
      </ResizablePanel>

      <ResizableHandle withHandle />

      {/* RIGHT: Action & Comments */}
      <ResizablePanel defaultSize={20} maxSize={25}>
        <div className='h-full bg-background border rounded-xl'>
          <ReviewPanel applicationId={application.id} document={selectedDocument}>
            {commentSection}
          </ReviewPanel>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
