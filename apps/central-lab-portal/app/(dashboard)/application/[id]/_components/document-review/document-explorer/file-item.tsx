'use client';

import { FileText, Image, Table2 } from 'lucide-react';

// import { ApplicationStatus } from '@/app/(dashboard)/application/_lib/type';
// import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import type { DocumentFileType, ReviewDocument } from '../../../_lib/type';

interface FileItemProps {
  document: ReviewDocument;
  isActive: boolean;
  onClick: () => void;
}

function getFileIcon(fileType: DocumentFileType) {
  switch (fileType) {
    case 'pdf':
      return <FileText className='size-5 shrink-0 text-red-500' />;
    case 'image':
      return <Image className='size-5 shrink-0 text-blue-500' />;
    case 'csv':
      return <Table2 className='size-5 shrink-0 text-green-500' />;
    default:
      return <FileText className='size-5 shrink-0 text-gray-500' />;
  }
}

// function getStatusBadge(status: ApplicationStatus) {
//   switch (status) {
//     case 'waiting':
//       return <Badge variant='warning'>Pending</Badge>;
//     case 'completed':
//       return <Badge variant='success'>Completed</Badge>;
//     case 'rejected':
//       return <Badge variant='destructive'>Rejected</Badge>;
//     default:
//       return null;
//   }
// }

export function FileItem({ document, isActive, onClick }: FileItemProps) {
  return (
    <Button
      variant={'ghost'}
      onClick={onClick}
      size={'lg'}
      className={cn(
        isActive ? 'bg-background border-primary border-2 h-12' : '',
        'flex justify-start items-center w-full'
      )}
    >
      {getFileIcon(document.fileType)}
      <span className='truncate text-sm font-medium'>{document.fileName}</span>
      {/* {getStatusBadge(document.status)} */}
    </Button>
  );
}
