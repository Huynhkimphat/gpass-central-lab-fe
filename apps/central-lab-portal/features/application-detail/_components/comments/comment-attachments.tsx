'use client';

import Image from 'next/image';

import { X } from 'lucide-react';

import { Button } from '@/components/ui/button';

import type { PendingAttachment } from '../../types/comment';

interface CommentAttachmentsProps {
  attachments: PendingAttachment[];
  onRemove: (id: string) => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function CommentAttachments({ attachments, onRemove }: CommentAttachmentsProps) {
  if (attachments.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 p-2 border-b">
      {attachments.map((attachment) => (
        <div
          key={attachment.id}
          className="relative group rounded-lg overflow-hidden border bg-muted/30"
        >
          {attachment.preview ? (
            <div className="relative w-20 h-20">
              <Image
                src={attachment.preview}
                alt={attachment.file.name}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="px-3 py-2 text-xs max-w-[150px]">
              <span className="font-medium truncate block">{attachment.file.name}</span>
              <span className="text-muted-foreground">
                {formatFileSize(attachment.file.size)}
              </span>
            </div>
          )}
          <Button
            type="button"
            variant="destructive"
            size="icon-xs"
            className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={() => onRemove(attachment.id)}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      ))}
    </div>
  );
}
