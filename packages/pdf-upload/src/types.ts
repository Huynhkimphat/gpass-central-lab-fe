export interface PendingPdfFile {
  id: string;
  file: File;
  preview?: string;
}

export interface PdfFileUploaderProps {
  files: PendingPdfFile[];
  onFilesChange: (files: PendingPdfFile[]) => void;
  onError?: (message: string) => void;
  onWarning?: (message: string) => void;
  disabled?: boolean;
  maxFiles?: number;
  maxSize?: number;
  dropzoneText?: {
    title?: string;
    subtitle?: string;
    browse?: string;
  };
  className?: string;
}
