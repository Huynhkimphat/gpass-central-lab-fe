'use client';

import { FileX } from 'lucide-react';

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { ScrollArea } from '@/components/ui/scroll-area';

import type { ReviewDocument } from '../../../_lib/type';
import { FileItem } from './file-item';

interface FileExplorerProps {
  documents: ReviewDocument[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function FileExplorer({ documents, selectedId, onSelect }: FileExplorerProps) {
  if (documents.length === 0) {
    return (
      <div className='flex h-full items-center justify-center p-4'>
        <Empty>
          <EmptyMedia>
            <FileX className='size-12' />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>No Documents</EmptyTitle>
            <EmptyDescription>
              No documents have been uploaded for this application yet.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </div>
    );
  }

  return (
    <div className='flex h-full flex-col border rounded-xl bg-background'>
      <div className='p-4 border-b'>
        <h3 className='font-semibold'>Application Files</h3>
        <p className='text-sm text-muted-foreground'>{documents.length} document(s)</p>
      </div>
      <ScrollArea className='flex-1 overflow-y-auto'>
        <div className='space-y-4 p-4'>
          {documents.map((doc) => (
            <FileItem
              key={doc.id}
              document={doc}
              isActive={selectedId === doc.id}
              onClick={() => onSelect(doc.id)}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
